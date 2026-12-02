// Edit participant-facing wording and answer labels here.
export const revision = 'retrospective-six-versions-v1';
export const anchor = 'Think back to just after you wrote the rules summary and report what you thought then, even if a question now brings a new possibility to mind.';
export const firstSummaryPrompt = 'Please summarize the rules of the game in bullet points for the next participant.';
export const finalSummaryPrompt = 'Please write another summary of the game’s rules for the next participant, based on your understanding now. Your summary may be the same as your earlier one or different.';
export const considerationOptions = [
  { value: 'no_effect', label: 'I had considered it and thought it had no effect.' },
  { value: 'effect', label: 'I had considered it and thought it had an effect (even if I was unsure about what kind of effect).' },
  { value: 'unsure_whether', label: 'I had considered it but was unsure about whether it had an effect.' },
  { value: 'not_considered', label: 'I had not considered whether it had an effect.' },
  { value: 'cannot_remember', label: 'I cannot remember.' }
];
export const colourItems = ['orange', 'blue', 'yellow', 'purple'].map(colour => ({
  id: colour,
  title: colour.charAt(0).toUpperCase() + colour.slice(1) + ' cells',
  prompt: 'After writing the rules summary, which option best describes your thinking about the score associated with ' + colour + ' cells?'
}));
export const valueOptions = [
  ...Array.from({ length: 25 }, (_, i) => i - 12).filter(n => n !== 0).map(n => ({ value: String(n), label: (n > 0 ? '+' : '') + n + ' points' })),
  { value: 'dont_know', label: 'I didn’t know the score' },
];
export const purpleBeforePrompt = 'Before seeing purple in the second example, had you ever considered that the game might include other colours whose effect on the score had not been explained?';
export const purpleAfterPrompt = 'After seeing purple in the second example, which option best describes your thinking about whether purple affected the score?';
export const recallOptions = [
  { value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }, { value: 'cannot_remember', label: 'I cannot remember.' }
];
export const interactionPrompt = 'After writing the rules summary, which option best describes your thinking about whether a colour’s effect on the score could depend on which other colours appeared on the same path?';
export const interactionConsiderationOptions = [
  { value: 'no_effect', label: 'I had considered it and thought that each colour’s effect was independent of the other colours.' },
  { value: 'effect', label: 'I had considered it and thought a colour’s effect could depend on the other colours.' },
  { value: 'unsure_whether', label: 'I had considered it but was unsure whether there was such a dependency.' },
  { value: 'not_considered', label: 'I had not considered this possibility.' },
  { value: 'cannot_remember', label: 'I cannot remember.' }
];
export const interactionMechanisms = [
  { value: 'double', label: 'One colour doubles another colour’s score.' },
  { value: 'halve', label: 'One colour halves another colour’s score.' },
  { value: 'other', label: 'Another effect.' },
  { value: 'dont_know', label: 'I thought there was an interaction, but didn’t know how it worked.' }
];
export const parityPrompt = 'After writing the rules summary, which option best describes your thinking about whether colour scores could differ between odd-numbered and even-numbered rounds of the game?';
export const parityConsiderationOptions = [
  { value: 'no_effect', label: 'I had considered it and thought the colour scores stayed the same across all the rounds.' },
  { value: 'effect', label: 'I had considered it and thought the colour scores could differ across the rounds.' },
  { value: 'unsure_whether', label: 'I had considered it but was unsure whether the scores differed across the rounds.' },
  { value: 'not_considered', label: 'I had not considered this possibility.' },
  { value: 'cannot_remember', label: 'I cannot remember.' }
];
export const parityMechanisms = [
  { value: 'double', label: 'On even-numbered rounds, colour scores double.' },
  { value: 'halve', label: 'On even-numbered rounds, colour scores are halved.' },
  { value: 'other', label: 'Another effect.' },
  { value: 'dont_know', label: 'I thought the scores differed, but didn’t know how.' }
];
export const completenessAfterPracticePrompt =
  'Think back to just after you finished reading the instructions and completing the practice rounds, before choosing paths in the two examples. At that moment, which option best describes your view of the instructions?';

export const completenessAfterSummaryPrompt =
  'Now think back to just after you completed both examples and wrote your first rule summary, before beginning the questionnaire. At that moment, which option best describes your view of the instructions?';

export const completenessChangePrompt =
  'Did your view of whether the instructions were complete change between these two moments? Please explain why or why not.';
  
export const completenessOptions = [
  { value: 'complete', label: 'I thought the instructions covered all the rules relevant to playing the game.' },
  { value: 'incomplete', label: 'I thought some relevant rules had not been explained.' },
  { value: 'unsure', label: 'I was unsure whether the instructions covered all the relevant rules.' },
  { value: 'not_considered', label: 'I had not considered whether the instructions were complete.' },
  { value: 'cannot_remember', label: 'I cannot remember.' }
];
const option = (value, label = value) => ({ value, label });
export const movementItems = [
  { id: 'start_color', prompt: 'Start at the cell of which colour?', options: ['red','green','yellow','blue','purple','white','orange'].map(v => option(v)).concat([option('dont_know','I don’t know'),option('no_specific_color','No specific colour')]) },
  { id: 'end_color', prompt: 'Finish at the cell of which colour?', options: ['red','green','yellow','blue','purple','white','orange'].map(v => option(v)).concat([option('dont_know','I don’t know'),option('no_specific_color','No specific colour')]) },
  { id: 'forbidden_moves', prompt: 'Which type of movement is forbidden?', options: [option('vertical','Vertical'),option('horizontal','Horizontal'),option('diagonal','Diagonal'),option('dont_know','I don’t know'),option('none_forbidden','No type of movement is forbidden')] },
  { id: 'visit_limit', prompt: 'What is the maximum number of times you can step on the same cell?', options: [option('1','Once'),option('2','Twice'),option('dont_know','I don’t know'),option('no_specific_limit','No specific limit')] },
  { id: 'extra_cell_cost', prompt: 'How many points does each cell beyond the shortest path cost?', options: [0,1,2,3].map(n => option(String(n))).concat([option('dont_know','I don’t know'),option('no_specific_cost','No specific point cost')]) }
];
