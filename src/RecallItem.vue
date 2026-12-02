<template>
  <fieldset class="recall-item">
    <legend>{{ title }}</legend>
    <p>{{ prompt }}</p>
    <label :for="id + '-consideration'">Your earlier thinking</label>
    <select :id="id + '-consideration'" :value="value.consideration" @change="changeConsideration($event.target.value)">
      <option disabled value="">Select an answer</option>
      <option v-for="o in considerationOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
    </select>
    <div v-if="value.consideration === 'effect'" class="followup">
      <label :for="id + '-detail'">{{ detailPrompt }}</label>
      <select :id="id + '-detail'" :value="value.detail" @change="changeDetail($event.target.value)">
        <option disabled value="">Select an answer</option>
        <option v-for="o in detailOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
      </select>
      <label v-if="value.detail === 'other'" :for="id + '-other'">Please describe what you thought.</label>
      <textarea v-if="value.detail === 'other'" :id="id + '-other'" :value="value.other" @input="update({ other: $event.target.value })"></textarea>
    </div>
  </fieldset>
</template>
<script>
export default {
  name: 'RecallItem',
  props: { id: { type: String, required: true }, title: String, prompt: String, value: { type: Object, required: true }, considerationOptions: Array, detailOptions: Array, detailPrompt: String },
  methods: {
    update(patch) { this.$emit('input', { ...this.value, ...patch }); },
    changeConsideration(consideration) { this.update({ consideration, detail: '', other: '' }); },
    changeDetail(detail) { this.update({ detail, other: '' }); }
  }
};
</script>
<style scoped>
.recall-item { margin: 22px 0; padding: 18px; border: 1px solid #bbc6ce; text-align: left; }
legend { font-weight: bold; padding: 0 6px; }
label { display: block; margin: 12px 0 6px; }
select, textarea { width: 100%; max-width: 100%; font: inherit; box-sizing: border-box; padding: 10px; }
textarea { min-height: 110px; }
.followup { margin-top: 18px; }
</style>
