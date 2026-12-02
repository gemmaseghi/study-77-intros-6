# Six versions with assigned Marie/Alice instructors

This project is based on your uploaded functioning ZIP. It is not published yet.

## Flow

1. Assigned instructor and existing portrait: Marie is an expert; Alice played only once, a long time ago. No participant choice.
2. Your existing condition-specific instructions.
3. Your existing practice.
4. First confidence slider (`after_practice`).
5. Introduction to explaining the examples to the next participant.
6. Two clickable examples, each with a written explanation and no score feedback.
7. Second confidence slider (`after_examples`).
8. First rule summary.
9. Movement rules.
10. Individual colours, with retrospective questions before conditional value questions.
11. Colour interactions, with retrospective questions before conditional mechanism questions.
12. Odd/even rounds, on their own page, with the same branching.
13. Retrospective completeness question.
14. Second rule summary, based on current understanding.
15. Submission.

Items 8–14 are seven pages in Questionnaire.vue. They replace the old questionnaire, including the former condition-specific final open questions. Demographics and feedback are not included.

## Editing locations

| File | What to edit |
|---|---|
| `src/content/2c/instructions.js` | 2c starter instructions, copied independently from 2a. |
| `src/content/2c/examples.js` | 2c grids, picture links, start/end coordinates and minimum path lengths. |
| `src/content/2c/practice.js` | 2c practice import. |
| `src/content/instructors.js` | Marie/Alice descriptions and picture paths. |
| `src/content/retrospectiveQuestionnaire.js` | All active questionnaire questions, options and time anchors. |
| `src/Questionnaire.vue` | Questionnaire order, conditional questions and saving. |
| `src/RecallItem.vue` | Reusable retrospective question and conditional follow-up. |
| `src/content/confidence.js` | Shared slider wording and initial value. |
| `src/Confidence.vue` | Two separately labelled slider occasions and response times. |
| `src/ExamplesBriefing.vue` | Instruction to explain the examples. |
| `src/App.vue` | Overall experiment order. |
| `src/variants.js` | Version and instructor link selection; data metadata. |
| `public/versions.html` | Researcher link table with all 12 conditions. |

The five existing instruction/example sets, pictures and practice modules have been preserved. The old questionnaire wording files remain on disk but are no longer used. Edit retrospectiveQuestionnaire.js for the new questionnaire.

## Version 2c

2c is a starter for you to edit, not finalized experimental wording. It is based on 2a. Example 1 has its purple cell replaced by white and is drawn directly from the maze array; example 2 retains purple.

Keep purple absent from the instructions and their pictures, practice, and example 1. Its first appearance should be example 2. A runtime check validates the two maze arrays. It cannot inspect arbitrary pictures, so check pictures yourself when changing them.

`image: ''` draws a clickable grid directly from `maze`. The selected path is still saved as a PNG. To add your own picture, place it in `public/examples/` and use e.g. `image: 'examples/example_1_2c.png'`. Its cells must match the array exactly. Coordinates are zero-based `[row,column]`; `min_cells` includes the starting and finishing cells.

Only `variant.id === '2c'` receives:
- The question about considering unexplained colours before seeing purple in example 2.
- The purple question anchored to after seeing it in example 2 and before the structured questionnaire.

The latter replaces the ordinary purple retrospective question rather than duplicating it. All other versions receive the ordinary purple question only. Their special fields are `not_applicable`.

## Questionnaire branching

The supplied retrospective options are:
- `no_effect`: considered, believed no effect.
- `effect`: considered, believed an effect existed.
- `unsure_whether`: considered, uncertain whether an effect existed.
- `not_considered`: had not considered it.
- `cannot_remember`: cannot remember.

Only `effect` displays the numeric/mechanism follow-up. Follow-ups include `dont_know` and `other`; “other” requires a description. Changing the retrospective answer clears stale follow-up values.

Colour values currently range from -12 to -1 and +1 to +12. Zero is represented by the retrospective “no effect” response. Edit the values and wording in retrospectiveQuestionnaire.js.

The interaction question asks whether a colour’s effect depends on other colours, not the total score from adding two individual values. Mechanisms include doubling, halving, cancelling negative points, cancelling positive points, another effect and unknown mechanism. Parity has its own parallel question on the following page.

## Data

Your existing multiline-text storage, event/timing logging, reset logging and equal-key submission fix have been retained.

New condition fields: `instructor_id`, `instructor_name`, `instructor_experience`, `condition_id` (e.g. `2c_marie`). The introduction row also stores the displayed description and portrait path.

- Sliders: `confidence_occasion` distinguishes `after_practice` from `after_examples`. `confidence_rt_ms` is measured separately for each slider. Phase timing retains elapsed and visible time.
- Summaries: `rule_summary_before`, `rule_summary_after`. Corresponding `_original_json` fields preserve original line breaks; readable columns replace them with ` | `.
- Movement: `rule_start_color`, `rule_end_color`, `rule_forbidden_moves`, `rule_visit_limit`, `rule_extra_cell_cost`.
- Colours: `colour_orange_consideration`, `colour_orange_detail`, `colour_orange_other`, `colour_orange_followup_shown`, `colour_orange_implied_zero`, and equivalent fields for blue/yellow/purple.
- Interactions: `interaction_consideration`, `interaction_detail`, `interaction_other`, `interaction_followup_shown`.
- Parity: `parity_consideration`, `parity_detail`, `parity_other`, `parity_followup_shown`.
- 2c: `purple_before_example_considered`, the purple consideration/detail fields, and the special prompt texts.
- Completeness: `completeness_prior`.
- Structured answers: `questionnaire_answers_json`.

Each completed questionnaire page saves a snapshot. The final row has `trial_type = questionnaire` and `row_type = questionnaire_summary`. Use that final row for one complete answer set per submission.

`not_asked` means the branch did not request a follow-up; it is not zero or “I don't know”. `not_reached` appears in earlier page snapshots. `not_applicable` is used for 2c-only fields outside 2c. `dont_know` is an actual response.

## Links after deployment

Open `versions.html` to see all 12 sets of links. Send participants their individual link, not the link table.

- Preview Marie in 2c: `https://gemmaseghi.github.io/study-77-intros/?version=2c&instructor=marie&preview=1`
- Preview Alice in 2c: `https://gemmaseghi.github.io/study-77-intros/?version=2c&instructor=alice&preview=1`
- Direct participant, Marie: `https://gemmaseghi.github.io/study-77-intros/?version=2c&instructor=marie&mode=directLink`
- Direct participant, Alice: `https://gemmaseghi.github.io/study-77-intros/?version=2c&instructor=alice&mode=directLink`

Replace `2c` with `1a`, `1b`, `2a`, `2b` or `3`. Names are lowercase. Unknown IDs produce an error; omitted values default to 1a and Marie. The URL assigns the condition; the app does not randomize or ask participants to choose.

For Prolific, use the appropriate version/instructor link without preview or directLink parameters, and configure Prolific participant/study/session identifiers as before.

Experiment ID 85, server address and completion URL are unchanged. `magpie.config.js` now uses the imported `mode` instead of hard-coding Prolific. This makes previews use debug mode and direct links use directLink mode.

## Install and deploy from docs

The ZIP is a complete updated project without node_modules. A rebuilt docs folder is included for these starter materials.

1. Extract the ZIP. If copying into your existing repository, retain its `.git` folder.
2. Review/edit 2c and the questionnaire wording.
3. Run in the project folder:

```powershell
npm install
npm run check
npm run build:docs
```

`build:docs` builds into dist and copies the whole result into docs, equivalent to your usual replacement of docs with dist. Rebuild whenever you change source files or pictures.

4. Commit/push the changed source, assets and docs. Keep GitHub Pages configured for main /docs.
5. Review the preview links and make a real test submission when ready.

## Verification

Automated component checks pass for all 12 conditions, including 2c-only branching, required fields, stale-answer clearing, both confidence occasions, both summaries, multiline preservation, timing and equal-key export. Production compilation passed with warnings from existing Vue/Magpie dependencies and large assets. Browser-based visual testing could not run because the available Chromium launcher lacks its browser binary. No live server submissions or GitHub changes were made.
