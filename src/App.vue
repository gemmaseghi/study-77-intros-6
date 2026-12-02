<template>
  <Experiment title="Maze instructions study">
    <InstructorIntro />
    <Instructions />
    <ForcedChoice />
    <Confidence key="after-practice" occasion="after_practice" />
    <ExamplesBriefing />
    <FinalExamples />
    <Confidence key="after-examples" occasion="after_examples" />
    <Questionnaire />
    <SubmitResultsScreen />
  </Experiment>
</template>
<script>
import InstructorIntro from './InstructorIntro.vue';
import Instructions from './Instructions.vue';
import ForcedChoice from './ForcedChoice.vue';
import Confidence from './Confidence.vue';
import ExamplesBriefing from './ExamplesBriefing.vue';
import FinalExamples from './FinalExamples.vue';
import Questionnaire from './Questionnaire.vue';
export default { name: 'App', components: { InstructorIntro, Instructions, ForcedChoice, Confidence, ExamplesBriefing, FinalExamples, Questionnaire } };
</script>
<style>
.experiment { width: 1100px !important; max-width: 95vw !important; }
</style>
