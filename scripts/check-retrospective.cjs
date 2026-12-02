// Local component/data checks. No network requests or real submissions.
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),Module=require('module'),Vue=require('vue'),compiler=require('vue-template-compiler');
Vue.config.silent=true;
const root=path.resolve(__dirname,'..'),src=path.join(root,'src'),originalJS=Module._extensions['.js'];
function compile(m,file,s){
 const names=[...s.matchAll(/export const (\w+)/g)].map(x=>x[1]);
 s=s.replace(/import\s+\*\s+as\s+(\w+)\s+from\s+['"]([^'"]+)['"];?/g,(_,name,from)=>`const ${name}=require('${from}');`)
 .replace(/import\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"];?/g,(_,names,from)=>`const {${names}}=require('${from}');`)
 .replace(/import\s+(\w+)\s+from\s+['"]([^'"]+)['"];?/g,(_,name,from)=>`const ${name}=require('${from}').default;`)
 .replace(/export default /g,'module.exports.default = ').replace(/export const /g,'const ');
 m._compile(s+'\n'+names.map(n=>`exports.${n}=${n};`).join('\n'),file);
}
Module._extensions['.js']=(m,f)=>f.startsWith(src+path.sep)?compile(m,f,fs.readFileSync(f,'utf8')):originalJS(m,f);
Module._extensions['.vue']=(m,f)=>{const s=compiler.parseComponent(fs.readFileSync(f,'utf8'));const t=compiler.compile(s.template.content);assert.deepEqual(t.errors,[],path.basename(f)+' template errors');compile(m,f,s.script.content)};
global.document={hidden:false,visibilityState:'visible',addEventListener(){},removeEventListener(){}};
async function run(id,instructor){
 for(const k of Object.keys(require.cache))if(k.startsWith(src+path.sep))delete require.cache[k];
 global.window={location:{search:`?version=${id}&instructor=${instructor}&preview=1`},crypto:require('crypto').webcrypto,scrollTo(){}};
 const timing=require('../src/timing').default,rows=[];let screens=0;
 const magpie={addTrialData:r=>rows.push(r),addExpData(){},nextScreen(){screens++},getAllData:()=>rows};
 async function make(file,propsData){const opts=require('../src/'+file).default;const vm=new Vue({...opts,propsData,mixins:[timing],beforeCreate(){this.$magpie=magpie},render(h){return h('div')}});vm.$mount();await Vue.nextTick();return vm}
 const content=require('../src/content').content;
 assert.equal(content.examples.length,2);
 const intro=await make('InstructorIntro.vue');assert.equal(intro.instructor.id,instructor);intro.next();assert(!intro.finished);intro.imageReady=true;await Vue.nextTick();intro.next();intro.next();intro.$destroy();
 const instruction=await make('Instructions.vue');instruction.finishInstructions();instruction.finishInstructions();instruction.$destroy();
 assert.equal(rows.filter(r=>r.trial_type==='instructions_completed').length,1);
 for(const occasion of ['after_practice','after_examples']){const c=await make('Confidence.vue',{occasion});c.confidence=occasion==='after_practice'?0:100;c.submit();c.submit();c.$destroy()}
 assert.equal(rows.filter(r=>r.trial_type==='confidence_response').length,2);
 assert.deepEqual(rows.filter(r=>r.trial_type==='confidence_response').map(r=>r.confidence_occasion),['after_practice','after_examples']);
 const q=await make('Questionnaire.vue');const config=q.config;
 assert.equal(q.isNovelColour,id==='2c');q.advance();assert.equal(q.step,1);
 q.summaryBefore='First rule.\nSecond, "quoted" rule.';q.advance();await Vue.nextTick();assert.equal(q.step,2);
 q.advance();assert.equal(q.step,2);
 config.movementItems.forEach(item=>{q.movement[item.id]='dont_know'});q.movement.extra_cell_cost='0';q.advance();await Vue.nextTick();assert.equal(q.step,3);
 q.colourAnswers.orange={consideration:'effect',detail:'2',other:''};
 q.colourAnswers.blue={consideration:'no_effect',detail:'',other:''};
 q.colourAnswers.yellow={consideration:'unsure_whether',detail:'',other:''};
 q.colourAnswers.purple={consideration:'not_considered',detail:'',other:''};
 if(id==='2c'){assert(!q.canContinue);q.purpleBefore='no'}
 assert(q.canContinue);q.colourAnswers.orange.detail='999';assert(!q.canContinue);q.colourAnswers.orange.detail='2';
 q.advance();await Vue.nextTick();assert.equal(q.step,4);
 q.interaction={consideration:'effect',detail:'other',other:''};assert(!q.canContinue);q.interaction.other='An unknown combination.\nMaybe orange and blue.';
 q.advance();await Vue.nextTick();assert.equal(q.step,5);
 q.parity={consideration:'cannot_remember',detail:'',other:''};q.advance();await Vue.nextTick();assert.equal(q.step,6);
 q.completenessAfterPractice = 'complete';
 q.completenessAfterSummary = 'unsure';
 q.completenessChangeExplanation = 'The examples made me less certain that all rules had been explained.';q.advance();await Vue.nextTick();assert.equal(q.step,7);
 q.advance();assert(!q.finished);q.summaryAfter='Revised rules.\nStill uncertain.';q.advance();q.advance();q.$destroy();
 const final=rows.find(r=>r.trial_type==='questionnaire');assert(final);
 assert.equal(rows.filter(r=>r.trial_type==='questionnaire').length,1);assert.equal(rows.filter(r=>r.trial_type==='questionnaire_page').length,6);
 assert.equal(JSON.parse(final.rule_summary_before_original_json),'First rule.\nSecond, "quoted" rule.');
 assert.equal(JSON.parse(final.rule_summary_after_original_json),'Revised rules.\nStill uncertain.');
 assert.equal(final.colour_blue_detail,'not_asked');assert(final.colour_blue_implied_zero);
 assert.equal(final.colour_purple_detail,'not_asked');assert(!final.colour_purple_implied_zero);
 assert.equal(final.colour_yellow_consideration,'unsure_whether');assert.equal(final.parity_detail,'not_asked');
 assert.equal(final.purple_before_example_considered,id==='2c'?'no':'not_applicable');
 assert.equal(final.novel_colour_questions_shown,id==='2c');
 assert.equal(final.colour_purple_prompt,id==='2c'?config.purpleAfterPrompt:config.colourItems.find(x=>x.id==='purple').prompt);
 const item=await make('RecallItem.vue',{id:'test',value:{consideration:'effect',detail:'2',other:'stale'},considerationOptions:config.considerationOptions,detailOptions:config.valueOptions});
 let emitted;item.$on('input',v=>emitted=v);item.changeConsideration('not_considered');assert.equal(emitted.detail,'');assert.equal(emitted.other,'');item.$destroy();
 rows.push({undefined_field:undefined});const exported=magpie.getAllData();assert(exported.every(r=>Object.keys(r).length===Object.keys(exported[0]).length));assert.equal(exported[0].undefined_field,'NA');
 assert(rows.filter(r=>r.row_type==='phase_timing').every(r=>r.duration_ms>=0&&r.visible_duration_ms<=r.duration_ms+1));
 assert.equal(screens,5);
 if(id==='2c'){
  assert(!content.instructions.some(p=>/purple/i.test(p.text)));
  assert(!content.examples[0].maze.flat().includes('purple'));assert(content.examples[1].maze.flat().includes('purple'));
  for(const e of content.examples){assert.equal(e.maze[e.start[0]][e.start[1]],'red');assert.equal(e.maze[e.end[0]][e.end[1]],'green');assert.equal(e.min_cells,Math.abs(e.start[0]-e.end[0])+Math.abs(e.start[1]-e.end[1])+1)}
 }
 console.log('PASS '+id+' / '+instructor+': branching, separate confidence measures, summaries, metadata, timing and export.');
}
(async()=>{
 for(const id of ['1a','1b','2a','2b','2c','3'])for(const instructor of ['marie','alice'])await run(id,instructor);
 for(const name of ['App.vue','ExamplesBriefing.vue','Confidence.vue','InstructorIntro.vue','RecallItem.vue','Questionnaire.vue'])require('../src/'+name);
 const practice=require('../src/content/2c/practice').default;
 for(const trial of practice)for(const image of [trial.correctImage,trial.incorrectImage])assert(fs.existsSync(path.join(root,'public',image)));
 console.log('PASS templates and current practice assets.');
})().catch(error=>{console.error(error);process.exit(1)});
