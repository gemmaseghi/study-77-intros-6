import { instructors } from './content/instructors';
export const variants = Object.freeze(['1a','1b','2a','2b','2c','3'].map(id => Object.freeze({ id, label: 'Experiment ' + id })));
const params = new URLSearchParams(window.location.search);
export const variant = variants.find(v => v.id === (params.get('version') || '1a'));
if (!variant) throw new Error('Unknown version. Use 1a, 1b, 2a, 2b, 2c or 3.');
export const instructorId = params.get('instructor') || 'marie';
if (!Object.prototype.hasOwnProperty.call(instructors,instructorId)) throw new Error('Unknown instructor. Use instructor=marie or instructor=alice.');
export const instructor = instructors[instructorId];
export const preview = params.get('preview') === '1';
export const mode = preview ? 'debug' : params.get('mode') === 'directLink' ? 'directLink' : 'prolific';
export const metadata = {
  study_id: 'maze_instruction_representations', experiment_version: variant.id, instruction_condition: variant.id,
  instructor_id: instructor.id, instructor_name: instructor.name, instructor_experience: instructor.experience,
  condition_id: variant.id + '_' + instructor.id,
  novel_colour_condition: variant.id === '2c', novel_colour_first_example: variant.id === '2c' ? 2 : 'not_applicable',
  safe_trial_count: 0, example_count: 2, confidence_measurement_count: 2,
  slider_position: 'after_practice_and_after_examples', practice_feedback_enabled: true, example_feedback_enabled: false,
  preview_mode: preview, collection_mode: mode,
  content_revision: 'six-versions-two-instructors-2026-12-02',
  code_revision: process.env.VUE_APP_BUILD_SHA || 'six-versions-two-instructors-v1', logging_schema: 'instruction-pilot-retrospective-1',
  session_key: window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2)
};
