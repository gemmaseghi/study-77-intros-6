<template>
  <Screen>
    <h2>Explain the examples</h2>
    <p>The next participant will see these examples. For each maze, select the path you think would earn the most points. Explain to them why you selected that path, based on your understanding of the rules.</p>
    <p>You will not receive score feedback on these two examples.</p>
    <button type="button" :disabled="finished" @click="next">Next</button>
  </Screen>
</template>
<script>
export default { name: 'ExamplesBriefing', data() { return { finished: false }; }, computed: { timingPhase() { return 'examples_briefing'; } }, methods: { next() { if (this.finished) return; this.$magpie.addTrialData({ trial_type: 'examples_briefing_completed' }); this.finished = true; this.$magpie.nextScreen(); } } };
</script>
