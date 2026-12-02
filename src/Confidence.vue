<template>
  <Screen>
    <div class="confidence">
      <h2><label :for="sliderId">{{ question.prompt }}</label></h2>
      <input :id="sliderId" v-model.number="confidence" type="range" min="0" max="100" step="1" :aria-valuetext="confidence + ' out of 100'" @input="touched = true" />
      <div class="ticks"><span v-for="n in [0,25,50,75,100]" :key="n">{{ n }}</span></div>
      <div class="ticks"><span>{{ question.minimumLabel }}</span><span>{{ question.maximumLabel }}</span></div>
      <p>Selected value: <strong>{{ confidence }}</strong></p>
      <p>You can keep this value or adjust it before continuing.</p>
      <button type="button" :disabled="saving || onset === null" @click="submit">Next</button>
      <p v-if="saveError" role="alert">{{ saveError }}</p>
    </div>
  </Screen>
</template>
<script>
import question from './content/confidence';
export default {
  name: 'Confidence',
  props: { occasion: { type: String, required: true, validator: v => ['after_practice','after_examples'].includes(v) } },
  data() { return { question, confidence: question.initialValue, touched: false, saving: false, saveError: '', onset: null }; },
  computed: { timingPhase() { return 'awareness_slider_' + this.occasion; }, sliderId() { return 'confidence-' + this.occasion; } },
  mounted() { this.$nextTick(() => { this.onset = performance.now(); }); },
  methods: {
    submit() {
      if (this.saving || this.onset === null) return;
      this.saving = true;
      try { this.$magpie.addTrialData({ trial_type: 'confidence_response', row_type: 'confidence', confidence_occasion: this.occasion,
        confidence: this.confidence, slider_touched: this.touched, slider_initial_value: question.initialValue,
        confidence_prompt: question.prompt, confidence_rt_ms: performance.now() - this.onset }); }
      catch (error) { this.saving = false; this.saveError = 'Your response could not be saved. Please try again.'; return; }
      this.$magpie.nextScreen();
    }
  }
};
</script>
<style scoped>
.confidence { max-width: 800px; margin: auto; padding: 24px; }
input { width: 100%; margin-top: 30px; }
.ticks { display: flex; justify-content: space-between; margin: 15px 0; gap: 20px; }
</style>
