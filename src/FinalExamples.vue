<template>
  <Screen>
    <div class="examples">
      <h2>Select a path and explain your selection</h2>
      <p>Example {{ exampleIndex + 1 }} of {{ examples.length }}</p>
      <p>{{ example.prompt || defaultPrompt }}</p>
      <p>You will not receive feedback on these examples.</p>
      <div class="example-grid" :class="{ 'has-image': !!example.image }" :style="{ gridTemplateColumns: 'repeat(' + example.maze[0].length + ', 1fr)', aspectRatio: example.maze[0].length + ' / ' + example.maze.length }">
        <img v-if="example.image" :key="example.id + ':' + example.image" ref="exampleImage"
          :src="example.image" :alt="example.imageAlt || 'Maze: select cells from red to green'"
          class="maze-background" crossorigin="anonymous" @load="imageLoaded = true" @error="imageError = true" />
        <button v-for="cell in cells" :key="cell.key" type="button"
          :style="{ backgroundColor: example.image ? 'transparent' : palette[cell.colour] }" :aria-label="cell.label"
          :aria-pressed="selected(cell.row, cell.col)" :disabled="stage !== 'path' || saving || !imageReady"
          @click="choose(cell.row, cell.col)">
          <span v-if="selected(cell.row, cell.col)" class="example-dot"></span>
        </button>
      </div>
      <p v-if="imageError" role="alert">The maze image could not be loaded. Please contact the researcher.</p>
      <p v-else-if="!imageReady" role="status">Loading maze…</p>
      <p role="status">{{ error || '\u00a0' }}</p>
      <div v-if="stage === 'path'">
        <button @click="reset">Reset</button>
        <button :disabled="!complete" @click="stage = 'explanation'">Explain this path</button>
      </div>
      <div v-else>
        <p><label for="example-explanation">{{ example.explanationPrompt || 'Explain why the path you selected is optimal.' }}</label></p>
        <textarea id="example-explanation" v-model="explanation" rows="10"></textarea>
        <button :disabled="saving" @click="returnToPath">Change path</button>
        <button :disabled="!explanation.trim() || saving" @click="save">{{ exampleIndex < examples.length - 1 ? 'Next example' : 'Continue' }}</button>
      </div>
    </div>
  </Screen>
</template>
<script>
import { content } from './content';
export default {
  name: 'FinalExamples',
  data() { return { examples: content.examples, exampleIndex: 0, stage: 'path', path: [], explanation: '', error: '', saving: false, imageLoaded: false, imageError: false,
    defaultPrompt: 'Select the path you think earns the most points, from red to green. Explain to the next participant why you selected this path, based on your understanding of the rules.',
    palette: { white: '#ffffff', green: '#66ff00', yellow: '#ffff00', blue: '#36b0ef', purple: '#c761e9', orange: '#ffa500', red: '#ee0b20' } }; },
  computed: {
    timingPhase() { return 'example_' + (this.exampleIndex + 1) + '_' + (this.imageReady ? this.stage : 'loading'); },
    imageReady() { return !this.example.image || (this.imageLoaded && !this.imageError); },
    example() { return this.examples[this.exampleIndex]; },
    cells() { return this.example.maze.flatMap((row,r) => row.map((colour,c) => ({ row:r, col:c, colour, key:r+'-'+c, label:'Row '+(r+1)+', column '+(c+1)+', '+colour }))); },
    complete() { const last = this.path[this.path.length-1]; return !!last && last[0] === this.example.end[0] && last[1] === this.example.end[1]; }
  },
  methods: {
    selected(r,c) { return this.path.some(p => p[0] === r && p[1] === c); },
    choose(r,c) {
      if (this.stage !== 'path' || this.saving || !this.imageReady) return;
      this.error = '';
      if (this.complete || this.selected(r,c)) { this.error = 'Use Reset to change your path. You cannot revisit a cell.'; return; }
      const last = this.path[this.path.length-1];
      if (!last && (r !== this.example.start[0] || c !== this.example.start[1])) { this.error = 'Start from red.'; return; }
      if (last && Math.abs(r-last[0])+Math.abs(c-last[1]) !== 1) { this.error = 'Select an adjacent cell.'; return; }
      this.path.push([r,c]);
      this.logEvent('cell_selected', { mode: 'example', example_id: this.example.id, row:r, col:c, colour:this.example.maze[r][c] });
    },
    reset() {
      if (this.saving) return;
      this.logEvent('path_reset', { mode:'example', example_id:this.example.id, path_before_reset:JSON.stringify(this.path), colours_before_reset:JSON.stringify(this.path.map(([r,c])=>this.example.maze[r][c])), empty_path:this.path.length===0 });
      this.path=[]; this.error=''; this.explanation='';
    },
    returnToPath() {
      if (this.saving) return;
      this.logEvent('example_explanation_returned_to_path', { example_id:this.example.id, explanation_draft:this.explanation });
      this.stage='path';
    },
    pathImage() {
      const canvas = document.createElement('canvas');
      const size = 100;
      canvas.width = this.example.maze[0].length * size;
      canvas.height = this.example.maze.length * size;
      const ctx = canvas.getContext('2d');
      if (this.example.image) ctx.drawImage(this.$refs.exampleImage, 0, 0, canvas.width, canvas.height);
      this.cells.forEach(cell => {
        if (!this.example.image) {
        ctx.fillStyle = this.palette[cell.colour];
        ctx.fillRect(cell.col*size, cell.row*size, size, size);
        ctx.strokeStyle = '#000000'; ctx.lineWidth = 2;
        ctx.strokeRect(cell.col*size+1, cell.row*size+1, size-2, size-2);
        }
        if (this.selected(cell.row, cell.col)) {
          ctx.fillStyle = '#000000'; ctx.beginPath();
          ctx.arc(cell.col*size+size/2, cell.row*size+size/2, 18, 0, Math.PI*2); ctx.fill();
        }
      });
      return canvas.toDataURL('image/png');
    },
    save() {
      if (this.saving || !this.imageReady || !this.complete || !this.explanation.trim()) return;
      this.saving=true; this.error='';
      const colours=this.path.map(([r,c])=>this.example.maze[r][c]);
      try {
        this.$magpie.addTrialData({ trial_type:'example_response', row_type:'example_response', example_id:this.example.id,
          example_number:this.exampleIndex+1, selected_path:JSON.stringify(this.path), selected_colours:JSON.stringify(colours),
          example_image: this.example.image || '', maze_definition:JSON.stringify(this.example.maze), path_png:this.pathImage(), min_cells:this.example.min_cells,
          blue_steps:colours.filter(c=>c==='blue').length, red_steps:colours.filter(c=>c==='red').length, purple_steps:colours.filter(c=>c==='purple').length,
          explanation:this.explanation.trim(), example_prompt:this.example.prompt || this.defaultPrompt, score_feedback_shown:false });
      } catch (error) { this.saving=false; this.error='Your response could not be saved. Please try again.'; return; }
      if (this.exampleIndex === this.examples.length-1) { this.$magpie.nextScreen(); return; }
      this.closeTiming();
      this.imageLoaded=false; this.imageError=false;
      this.exampleIndex++; this.path=[]; this.explanation=''; this.stage='path'; this.saving=false;
    }
  }
};
</script>
<style scoped>
.examples { max-width: 850px; margin: auto; }
.example-grid { position: relative; display: grid; width: min(400px,90vw); margin: 20px auto; border: 1px solid black; }
.maze-background { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: fill; pointer-events: none; }
.example-grid.has-image button { border-color: transparent; }
.example-grid button { z-index: 1; position: relative; margin: 0; padding: 0; border: 1px solid black; border-radius: 0; display: flex; align-items: center; justify-content: center; opacity: 1; }
.example-grid button:focus-visible { outline: 4px solid black; outline-offset: -7px; }
.example-dot { display: block; width: 36%; height: 36%; border-radius: 50%; background: black; }
textarea { width: 100%; box-sizing: border-box; min-height: 230px; padding: 12px; font-size: 18px; }
</style>
