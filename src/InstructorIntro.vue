<template>
  <Screen>
    <div class="instructor-intro">
      <h2>Your instructor: {{ instructor.name }}</h2>
      <img :src="instructor.image" :alt="instructor.name" @load="imageReady = true" @error="imageError = true" />
      <p>{{ instructor.description }}</p>
      <p v-if="imageError" role="alert">The instructor picture could not be loaded. Please contact the researcher.</p>
      <p v-else-if="!imageReady" role="status">Loading picture…</p>
      <p v-if="saveError" role="alert">{{ saveError }}</p>
      <button type="button" :disabled="!imageReady || imageError || finished" @click="next">Read the instructions</button>
    </div>
  </Screen>
</template>
<script>
import { instructor } from './variants';
export default {
  name: 'InstructorIntro',
  data() { return { instructor, imageReady: false, imageError: false, finished: false, saveError: '' }; },
  computed: { timingPhase() { return this.imageReady ? 'instructor_introduction' : 'instructor_picture_loading'; } },
  methods: {
    next() {
      if (!this.imageReady || this.imageError || this.finished) return;
      try { this.$magpie.addTrialData({ trial_type: 'instructor_introduction', row_type: 'instructor', instructor_id: instructor.id,
        instructor_name: instructor.name, instructor_experience: instructor.experience,
        instructor_description: instructor.description, instructor_image: instructor.image }); }
      catch (error) { this.saveError = 'Your response could not be saved. Please try again.'; return; }
      this.finished = true; this.$magpie.nextScreen();
    }
  }
};
</script>
<style scoped>
.instructor-intro { max-width: 760px; margin: auto; padding: 20px; font-size: 19px; line-height: 1.6; text-align: center; }
img { display: block; width: 240px; height: 290px; object-fit: cover; object-position: center; margin: 20px auto; border-radius: 8px; }
button { margin-top: 20px; }
</style>
