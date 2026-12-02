<template>
  <Screen>
    <div class="instructions">
      <h2>{{ pages[page].title }}</h2>

      <div v-html="pages[page].text"></div>

      <div class="button-container">
        <button
          v-if="page > 0"
          type="button"
          @click="page--"
        >
          Previous
        </button>

        <button
          v-if="page < pages.length - 1"
          type="button"
          @click="page++"
        >
          Next
        </button>

        <button
          v-else
          type="button"
          :disabled="finished"
          @click="finishInstructions"
        >
          Continue to practice
        </button>
      </div>
    </div>
  </Screen>
</template>

<script>
import { content } from "./content";

export default {
  name: "Instructions",

  data() {
    return {
      pages: content.instructions,
      page: 0,
      finished: false
    };
  },

  computed: {
    // Retains instruction-page timing through your existing timing mixin.
    timingPhase() {
      return "instructions_" + this.page;
    }
  },

  methods: {
    finishInstructions() {
      if (this.finished) return;

      this.$magpie.addTrialData({
        trial_type: "instructions_completed",
        instruction_pages: this.pages.length
      });

      this.finished = true;
      this.$magpie.nextScreen();
    }
  }
};
</script>

<style scoped>
.instructions {
  width: 750px;
  max-width: 95vw;
  margin: 0 auto;
  text-align: left;
}

.instructions h2 {
  text-align: center;
}

.instructions :deep(p) {
  font-size: 18px;
  line-height: 1.6;
  margin-bottom: 18px;
}

.instructions :deep(img) {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 24px auto;
}

.instructions :deep(.small-image) {
  max-width: min(300px, 100%);
}

.button-container {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 30px;
}
</style>