// Component integration checks; no network calls or server submissions.
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),Module=require('module'),Vue=require('vue');
Vue.config.silent=true;
const root=path.resolve(__dirname,'..'),original=Module._extensions['.js'];
function compile(m,file,s){
 const names=[...s.matchAll(/export const (\w+)/g)].map(x=>x[1]);
 s=s.replace(/import\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"];?/g,(_,names,src)=>`const {${names}}=require('${src}');`)
 .replace(/import\s+(\w+)\s+from\s+['"]([^'"]+)['"];?/g,(_,name,src)=>`const ${name}=require('${src}').default;`)
 .replace(/export default /g,'module.exports.default = ').replace(/export const /g,'const ');
 m._compile(s+'\n'+names.map(n=>`exports.${n}=${n};`).join('\n'),file);
}
Module._extensions['.js']=(m,f)=>f.startsWith(path.join(root,'src'))?compile(m,f,fs.readFileSync(f,'utf8')):original(m,f);
Module._extensions['.vue']=(m,f)=>compile(m,f,fs.readFileSync(f,'utf8').match(/<script>([\s\S]*?)<\/script>/)[1]);
global.document={hidden:false,visibilityState:'visible',addEventListener(){},removeEventListener(){},createElement(){return {getContext:()=>({drawImage(){},fillRect(){},strokeRect(){},beginPath(){},arc(){},fill(){}}),toDataURL:()=> 'data:image/png;base64,test'}}};
const tick=()=>Vue.nextTick();
async function run(id){
 for(const k of Object.keys(require.cache))if(k.startsWith(path.join(root,'src')))delete require.cache[k];
 global.window={location:{search:`?version=${id}&preview=1`},crypto:require('crypto').webcrypto,scrollTo(){}};
 const timing=require('../src/timing').default,content=require('../src/content').content,rows=[];
 let screens=0;
 const magpie={addTrialData:r=>rows.push(r),addExpData(){},nextScreen(){screens++}};
 async function make(file){const opts=require('../src/'+file).default;const vm=new Vue({...opts,mixins:[timing],beforeCreate(){this.$magpie=magpie},render(h){return h('div')}});vm.$mount();await tick();return vm}
 const introFile=fs.existsSync(path.join(root,'src/Instructions.vue'))?'Instructions.vue':'InstructionsWithBack.vue';
 const intro=await make(introFile);
 assert.equal(intro.pages.length,content.instructions.length);
 if(introFile==='InstructionsWithBack.vue'){intro.selectedInstructor=intro.instructors[0];intro.confirmInstructor();await tick()}
 for(let i=1;i<intro.pages.length;i++){intro.page=i;await tick()}
 intro.finishInstructions();intro.$destroy();
 const practice=await make('ForcedChoice.vue');
 for(let i=0;i<content.practice.length;i++){
  assert.equal(practice.imagesReady,false);practice.selectOption('A');assert.equal(practice.selection,null);
  practice.markImageLoaded('A');practice.markImageLoaded('B');await tick();assert.equal(practice.imagesReady,true);
  practice.selectOption(i%2?'A':'B');await tick();practice.nextTrial();await tick();
 }
 practice.$destroy();
 const examples=await make('FinalExamples.vue');
 for(let i=0;i<2;i++){
  const e=examples.example;
  if(id==='3' && i===0){
    Vue.set(e,'image','examples/test.png');await tick();
    examples.choose(e.start[0],e.start[1]);assert.equal(examples.path.length,0);
    examples.imageLoaded=true;examples.imageError=true;assert.equal(examples.imageReady,false);
    examples.imageError=false;examples.$refs.exampleImage={};await tick();assert(examples.imageReady);
  }
  examples.choose(e.start[0],e.start[1]);examples.reset();await tick();
  const route=[e.start.slice()];let [r,c]=e.start;
  while(r!==e.end[0]){r+=Math.sign(e.end[0]-r);route.push([r,c])}
  while(c!==e.end[1]){c+=Math.sign(e.end[1]-c);route.push([r,c])}
  for(const [rr,cc]of route)examples.choose(rr,cc);
  assert(examples.complete);examples.stage='explanation';await tick();
  examples.save();assert.equal(rows.filter(r=>r.row_type==='example_response').length,i);
  examples.explanation='I chose this path.\nIt follows my understanding of the rules.';
  examples.returnToPath();await tick();assert(examples.explanation.length>0);
  examples.stage='explanation';await tick();examples.save();await tick();
 }
 examples.$destroy();
 const confidence=await make('Confidence.vue');confidence.confidence=73;
 confidence.submit();confidence.submit();await tick();confidence.$destroy();
 const q=await make('Questionnaire.vue');
 const config=require('../src/content/ruleQuestionnaire');
 assert.equal(config.combinationQuestions.length,6);
 assert.equal(new Set(config.combinationQuestions.map(p=>p.id)).size,6);
 assert.equal(Object.keys(q.answers).length,15);
 assert.equal(q.conditionPrompt,config.conditionPrompts[id]);
 q.advance(2);assert.equal(q.step,1); // Empty summary blocks progress.
 q.strategyExplanation='• Start at green.\n• Finish at yellow.';
 q.advance(2);await tick();assert.equal(q.step,2);
 q.advance(1);assert.equal(q.step,2); // No return to pre-cue response.
 q.advance(3);assert.equal(q.step,2); // Unanswered dropdowns block progress.
 Object.keys(q.answers).forEach(key=>{q.answers[key]='dont_know'});
 assert(q.dropdownsComplete);
 q.answers.start_color='green';q.answers.end_color='yellow';
 q.answers.forbidden_moves='diagonal';q.answers.visit_limit='1';
 q.answers.extra_cell_cost='0';q.answers.single_orange='2';
 q.answers.single_blue='no_effect';q.answers.single_purple='-4';
 q.answers.pair_blue_orange='no_effect';
 assert(q.dropdownsComplete); // Zero, negative and categorical answers are valid.
 q.answers.single_yellow='999';assert(!q.dropdownsComplete);
 q.answers.single_yellow='dont_know';
 q.advance(3);await tick();assert.equal(q.step,3);
 q.advance(4);assert.equal(q.step,3);
 q.conditionReflection='I had not considered combinations.\nI was unsure; I wrote "zero".';
 assert(q.canSubmit);q.submitQuestionnaire();q.submitQuestionnaire();await tick();q.$destroy();
 const summary=rows.find(r=>r.row_type==='questionnaire_summary');
 assert.equal(summary.rule_extra_cell_cost,'0');
 assert.equal(summary.rule_single_blue,'no_effect');
 assert.equal(summary.rule_single_yellow,'dont_know');
 assert.equal(summary.rule_single_purple,'-4');
 assert.equal(summary.combination_meaning, 'total');
 assert.equal(summary.condition_probe,config.conditionPrompts[id]);
 assert.equal(summary.condition_probe_after_dropdowns,true);
 assert.equal(rows.filter(r=>r.row_type==='questionnaire_page').length,2);
 assert.equal(rows.find(r=>r.questionnaire_page===1).strategy_explanation,'• Start at green. | • Finish at yellow.');
 assert.equal(JSON.parse(summary.strategy_explanation_original_json),'• Start at green.\n• Finish at yellow.');
 assert.equal(JSON.parse(summary.condition_reflection_original_json),'I had not considered combinations.\nI was unsure; I wrote "zero".');
 assert(!Object.prototype.hasOwnProperty.call(summary,'age'));
 assert(!Object.prototype.hasOwnProperty.call(summary,'experiment_feedback'));
 assert(rows.every(row=>Object.values(row).every(v=>typeof v!=='string'||!/[\r\n\t\u2028\u2029]/.test(v))));
 assert(!rows.some(r=>r.phase==='questionnaire_4'||r.phase==='questionnaire_5'));
 assert.equal(screens,5);
 assert.equal(rows.filter(r=>r.trial_type==='maze_practice_trial').length,content.practice.length);
 assert.equal(rows.filter(r=>r.row_type==='example_response').length,2);
 assert.equal(rows.filter(r=>r.row_type==='confidence').length,1);
 if(id==='3')assert.equal(rows.find(r=>r.row_type==='example_response').example_image,'examples/test.png');
 assert.equal(rows.filter(r=>r.trial_type==='questionnaire').length,1);
 assert.equal(rows.filter(r=>r.event==='path_reset').length,2);
 assert(rows.every(r=>r.experiment_version===id&&r.study_id==='maze_instruction_representations'));
 assert(rows.filter(r=>r.row_type==='example_response').every(r=>r.path_png.startsWith('data:image/png')&&!r.score_feedback_shown));
 assert(rows.find(r=>r.row_type==='confidence').confidence_rt_ms>=0);
 assert.equal(rows.filter(r=>r.row_type==='phase_timing'&&r.phase==='awareness_slider').length,1);
 assert(rows.filter(r=>r.row_type==='phase_timing').every(r=>r.duration_ms>=0&&r.visible_duration_ms<=r.duration_ms+1));
 console.log(`PASS ${id}: practice, two examples, resets, single slider, questionnaire, metadata and timing (${rows.length} rows).`);
}
(async()=>{
 for(const id of ['1a','1b','2a','2b','3'])await run(id);
 const app=fs.readFileSync(path.join(root,'src/App.vue'),'utf8');assert(!app.includes('GridTrial'));assert.equal((app.match(/<Confidence\s*\/>/g)||[]).length,1);
 const a=require('../src/content/1a/practice').default,b=require('../src/content/1b/practice').default;assert.equal(a,b);
 assert.equal(require('../src/content/1a/examples').default,require('../src/content/1b/examples').default);
 assert.notEqual(require('../src/content/ruleQuestionnaire').conditionPrompts['1a'],require('../src/content/ruleQuestionnaire').conditionPrompts['1b']);
 const {prepareTextForStorage}=require('../src/textStorage');
 const text='• Green, then yellow; "quoted".\r\n• Second\tline.\rThird\nFourth\u2028Fifth\u2029Sixth';
 const normalized=prepareTextForStorage({answer:text,zero:0,plain:'unchanged'});
 assert.equal(JSON.parse(normalized.answer_original_json),text);
 assert(!/[\r\n\t\u2028\u2029]/.test(normalized.answer));
 assert(!/[\r\n\t\u2028\u2029]/.test(normalized.answer_original_json));
 assert.equal(normalized.zero,0);assert.equal(normalized.plain,'unchanged');
 assert.throws(()=>prepareTextForStorage({answer:'a\nb',answer_original_json:'collision'}));
 console.log('PASS three-page ending, no demographics/feedback, multiline/quote/tab preservation and shared 1a/1b materials.');
})().catch(e=>{console.error(e);process.exit(1)});
