<template>
  <Screen>
    <div class="questionnaire">
      <h2>{{ titles[step - 1] }}</h2>
      <fieldset :disabled="saving || finished">
        <template v-if="step === 1">
          <p>{{ config.firstSummaryPrompt }}</p>
          <textarea v-model="summaryBefore" class="summary" aria-label="First rule summary"></textarea>
        </template>
        <template v-else-if="step === 2">
          <p class="anchor">{{ config.anchor }}</p>
          <p>For each item, select the answer that reflects your understanding at that point.</p>
          <div v-for="item in config.movementItems" :key="item.id" class="movement-item">
            <label :for="item.id">{{ item.prompt }}</label>
            <select :id="item.id" v-model="movement[item.id]">
              <option disabled value="">Select an answer</option>
              <option v-for="o in item.options" :key="o.value" :value="o.value">{{ o.label }}</option>
            </select>
          </div>
        </template>
        <template v-else-if="step === 3">
          <div
            v-for="item in config.colourItems"
            :key="item.id"
          >
            <div
              v-if="item.id === 'purple' && isNovelColour"
              class="novel-question"
            >
              <label for="purple-before">
                {{ config.purpleBeforePrompt }}
              </label>

              <select id="purple-before" v-model="purpleBefore">
                <option disabled value="">Select an answer</option>

                <option
                  v-for="o in config.recallOptions"
                  :key="o.value"
                  :value="o.value"
                >
                  {{ o.label }}
                </option>
              </select>
            </div>

            <RecallItem
              v-model="colourAnswers[item.id]"
              :id="'colour-' + item.id"
              :title="item.title"
              :prompt="
                item.id === 'purple' && isNovelColour
                  ? config.purpleAfterPrompt
                  : item.prompt
              "
              :consideration-options="config.considerationOptions"
              :detail-options="config.valueOptions"
              :detail-prompt="
                'What score did you think ' +
                item.id +
                ' cells had at that point?'
              "
            />
          </div>
        </template>
        <template v-else-if="step === 4">
          <p class="anchor">{{ config.anchor }}</p>
          <RecallItem id="interaction" v-model="interaction" title="Colour combinations" :prompt="config.interactionPrompt"
            :consideration-options="config.interactionConsiderationOptions" :detail-options="config.interactionMechanisms"
            detail-prompt="What kind of effect did you think the combination had?" />
        </template>
        <template v-else-if="step === 5">
          <p class="anchor">{{ config.anchor }}</p>
          <RecallItem id="parity" v-model="parity" title="Odd- and even-numbered rounds" :prompt="config.parityPrompt"
            :consideration-options="config.parityConsiderationOptions" :detail-options="config.parityMechanisms"
            detail-prompt="How did you think colour values on even-numbered rounds differed from those on odd-numbered rounds?" />
        </template>
        <template v-else-if="step === 6">
          <label for="completeness-after-practice">
            {{ config.completenessAfterPracticePrompt }}
          </label>

          <select
            id="completeness-after-practice"
            v-model="completenessAfterPractice"
          >
            <option disabled value="">Select an answer</option>

            <option
              v-for="o in config.completenessOptions"
              :key="o.value"
              :value="o.value"
            >
              {{ o.label }}
            </option>
          </select>

          <label for="completeness-after-summary">
            {{ config.completenessAfterSummaryPrompt }}
          </label>

          <select
            id="completeness-after-summary"
            v-model="completenessAfterSummary"
          >
            <option disabled value="">Select an answer</option>

            <option
              v-for="o in config.completenessOptions"
              :key="o.value"
              :value="o.value"
            >
              {{ o.label }}
            </option>
          </select>

          <label for="completeness-change-explanation">
            {{ config.completenessChangePrompt }}
          </label>

          <textarea
            id="completeness-change-explanation"
            v-model="completenessChangeExplanation"
            rows="7"
          ></textarea>
        </template>
        <template v-else-if="step === 7">
          <p>{{ config.finalSummaryPrompt }}</p>
          <textarea v-model="summaryAfter" class="summary" aria-label="Second rule summary"></textarea>
        </template>
        <button type="button" :disabled="!canContinue || saving || finished" @click="advance">{{ step === 7 ? 'Finish' : 'Next' }}</button>
      </fieldset>
      <p v-if="saveError" role="alert">{{ saveError }}</p>
    </div>
  </Screen>
</template>
<script>
import { variant } from './variants';
import * as config from './content/retrospectiveQuestionnaire';
import RecallItem from './RecallItem.vue';
const blank = () => ({ consideration: '', detail: '', other: '' });
const allowed = (options, value) => options.some(o => o.value === value);
const complete = (a, options, details) => allowed(options, a.consideration) && (a.consideration !== 'effect' || (allowed(details, a.detail) && (a.detail !== 'other' || a.other.trim().length > 0)));
export default {
  name: 'Questionnaire', components: { RecallItem },
  data() { return { config, step: 1, saving: false, finished: false, saveError: '', savedPages: [], summaryBefore: '', summaryAfter: '',
    titles: ['Rule summary','Movement rules','Individual colours','Colour combinations','Round number','Completeness of the instructions','Final rule summary'],
    movement: Object.fromEntries(config.movementItems.map(item => [item.id, ''])),
    colourAnswers: Object.fromEntries(config.colourItems.map(item => [item.id, blank()])), interaction: blank(), parity: blank(), purpleBefore: '', completenessAfterPractice: '',completenessAfterSummary: '',completenessChangeExplanation: '' }; },
  computed: {
    timingPhase() { return 'retrospective_questionnaire_' + this.step; },
    isNovelColour() { return variant.id === '2c'; },
    canContinue() {
      if (this.step === 1) return !!this.summaryBefore.trim();
      if (this.step === 2) return config.movementItems.every(item => allowed(item.options, this.movement[item.id]));
      if (this.step === 3) return config.colourItems.every(item => complete(this.colourAnswers[item.id],config.considerationOptions,config.valueOptions)) && (!this.isNovelColour || allowed(config.recallOptions,this.purpleBefore));
      if (this.step === 4) return complete(this.interaction,config.interactionConsiderationOptions,config.interactionMechanisms);
      if (this.step === 5) return complete(this.parity,config.parityConsiderationOptions,config.parityMechanisms);
      if (this.step === 6) {
        return (
          allowed(
            config.completenessOptions,
            this.completenessAfterPractice
          ) &&
          allowed(
            config.completenessOptions,
            this.completenessAfterSummary
          ) &&
          this.completenessChangeExplanation.trim().length > 0
        );
      }
      return this.step === 7 && !!this.summaryAfter.trim();
    }
  },
  methods: {
    snapshot() {
      const out = { questionnaire_revision: config.revision, retrospective_anchor: config.anchor,
        rule_summary_before: this.summaryBefore.trim(), rule_summary_after: this.summaryAfter.trim(),
        summary_before_prompt: config.firstSummaryPrompt, summary_after_prompt: config.finalSummaryPrompt,
        completeness_after_practice: this.completenessAfterPractice || 'not_reached', completeness_after_summary: this.completenessAfterSummary || 'not_reached', completeness_change_explanation: this.completenessChangeExplanation.trim(), completeness_after_practice_prompt: config.completenessAfterPracticePrompt, completeness_after_summary_prompt: config.completenessAfterSummaryPrompt, completeness_change_prompt: config.completenessChangePrompt,
        novel_colour_questions_shown: this.isNovelColour && this.step >= 3,
        purple_before_example_considered: this.isNovelColour ? (this.purpleBefore || 'not_reached') : 'not_applicable',
        purple_before_example_prompt: this.isNovelColour ? config.purpleBeforePrompt : 'not_applicable',
        purple_after_example_prompt: this.isNovelColour ? config.purpleAfterPrompt : 'not_applicable' };
      config.movementItems.forEach(item => { out['rule_' + item.id] = this.movement[item.id] || 'not_reached'; });
      const addRecall = (prefix,a,prompt) => {
        out[prefix + '_prompt'] = prompt;
        out[prefix + '_consideration'] = a.consideration || 'not_reached';
        out[prefix + '_detail'] = !a.consideration ? 'not_reached' : a.consideration === 'effect' ? (a.detail || 'not_reached') : 'not_asked';
        out[prefix + '_other'] = a.consideration === 'effect' && a.detail === 'other' ? a.other.trim() : 'not_asked';
        out[prefix + '_followup_shown'] = a.consideration === 'effect';
      };
      config.colourItems.forEach(item => {
        addRecall('colour_' + item.id,this.colourAnswers[item.id],item.id === 'purple' && this.isNovelColour ? config.purpleAfterPrompt : item.prompt);
        out['colour_' + item.id + '_implied_zero'] = this.colourAnswers[item.id].consideration === 'no_effect';
      });
      addRecall('interaction',this.interaction,config.interactionPrompt);
      addRecall('parity',this.parity,config.parityPrompt);
      out.questionnaire_answers_json = JSON.stringify({ movement: this.movement, colours: this.colourAnswers, interaction: this.interaction, parity: this.parity,
        purple_before_example: this.isNovelColour ? this.purpleBefore : 'not_applicable', completeness_after_practice: this.completenessAfterPractice, completeness_after_summary: this.completenessAfterSummary, completeness_change_explanation: this.completenessChangeExplanation.trim() });
      return out;
    },
    advance() {
      if (!this.canContinue || this.saving || this.finished) return;
      this.saving = true; this.saveError = '';
      try {
        if (!this.savedPages.includes(this.step)) {
          this.$magpie.addTrialData({ trial_type: this.step === 7 ? 'questionnaire' : 'questionnaire_page',
            row_type: this.step === 7 ? 'questionnaire_summary' : 'questionnaire_page',
            questionnaire_page: this.step, questionnaire_page_name: this.titles[this.step - 1], ...this.snapshot() });
          this.savedPages.push(this.step);
        }
      } catch (error) { this.saving = false; this.saveError = 'Your answer could not be saved. Please try again.'; return; }
      if (this.step === 7) { this.finished = true; this.$magpie.nextScreen(); return; }
      this.step += 1; this.saving = false;
      this.$nextTick(() => window.scrollTo(0,0));
    }
  }
};
</script>
<style scoped>
.questionnaire { max-width: 900px; margin: auto; font-size: 18px; text-align: left; padding: 20px; }
fieldset { border: 0; padding: 0; min-width: 0; }
label { display: block; margin: 16px 0 8px; }
select, textarea { width: 100%; box-sizing: border-box; font: inherit; padding: 10px; }
.summary { min-height: 350px; line-height: 1.5; resize: vertical; }
button { margin-top: 24px; }
.anchor { background: #f0f4f7; padding: 15px; line-height: 1.5; }
.novel-question { margin-top: 28px; padding: 16px; border: 1px solid #bbc6ce; }
</style>
