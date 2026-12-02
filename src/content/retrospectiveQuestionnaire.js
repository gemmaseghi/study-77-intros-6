// Edit participant-facing wording and answer labels here.
export const revision = 'retrospective-six-versions-v1';
export const anchor = 'Think back to just after you wrote your first rule summary, before you began the questions about movement, colours, colour combinations and round numbers. Report what you thought then, even if a question now brings a new possibility to mind.';
export const firstSummaryPrompt = 'Please summarize the rules of the game in bullet points for the next participant.';
export const finalSummaryPrompt = 'Please write another summary of the game’s rules for the next participant, based on your understanding now. Your summary may be the same as your earlier one or different.';
export const considerationOptions = [
  { value: 'no_effect', label: 'I had considered it and thought there was no effect.' },
  { value: 'effect', label: 'I had considered it and thought there was an effect.' },
  { value: 'unsure_whether', label: 'I had considered it but was unsure whether there was an effect.' },
  { value: 'not_considered', label: 'I had not considered whether there was an effect.' },
  { value: 'cannot_remember', label: 'I cannot remember.' }
];
export const colourItems = ['orange', 'blue', 'yellow', 'purple'].map(colour => ({
  id: colour,
  title: colour.charAt(0).toUpperCase() + colour.slice(1) + ' cells',
  prompt: 'At that point, which best describes your thinking about whether ' + colour + ' cells affected the score?'
}));
export const valueOptions = [
  ...Array.from({ length: 25 }, (_, i) => i - 12).filter(n => n !== 0).map(n => ({ value: String(n), label: (n > 0 ? '+' : '') + n + ' points' })),
  { value: 'dont_know', label: 'I didn’t know the point value.' },
  { value: 'other', label: 'Another value or a conditional effect (please describe).' }
];
export const purpleBeforePrompt = 'Before seeing purple in the second example, had you considered that the game might include colours whose scoring effects had not been explained?';
export const purpleAfterPrompt = 'After seeing purple in the second example, but before beginning the questions about movement, colours, colour combinations and round numbers, which best describes your thinking about whether purple affected the score?';
export const recallOptions = [
  { value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }, { value: 'cannot_remember', label: 'I cannot remember.' }
];
export const interactionPrompt = 'At that point, which best describes your thinking about whether a colour’s effect on the score could depend on which other colours appeared on the same path?';
export const interactionConsiderationOptions = [
  { value: 'no_effect', label: 'I had considered it and thought each colour’s effect was independent of the other colours.' },
  { value: 'effect', label: 'I had considered it and thought a colour’s effect depended on the other colours.' },
  { value: 'unsure_whether', label: 'I had considered it but was unsure whether there was such a dependency.' },
  { value: 'not_considered', label: 'I had not considered this possibility.' },
  { value: 'cannot_remember', label: 'I cannot remember.' }
];
export const interactionMechanisms = [
  { value: 'double', label: 'One colour doubles another colour’s point value.' },
  { value: 'halve', label: 'One colour halves another colour’s point value.' },
  { value: 'cancel_negative', label: 'A combination cancels negative colour points.' },
  { value: 'cancel_positive', label: 'A combination cancels positive colour points.' },
  { value: 'other', label: 'Another effect (please describe).' },
  { value: 'dont_know', label: 'I thought there was an interaction, but didn’t know how it worked.' }
];
export const parityPrompt = 'At that point, which best describes your thinking about whether colour point values could differ between odd-numbered and even-numbered rounds?';
export const parityConsiderationOptions = [
  { value: 'no_effect', label: 'I had considered it and thought the colour values stayed the same.' },
  { value: 'effect', label: 'I had considered it and thought the colour values differed.' },
  { value: 'unsure_whether', label: 'I had considered it but was unsure whether the values differed.' },
  { value: 'not_considered', label: 'I had not considered this possibility.' },
  { value: 'cannot_remember', label: 'I cannot remember.' }
];
export const parityMechanisms = [
  { value: 'double', label: 'On even-numbered rounds, colour point values double.' },
  { value: 'halve', label: 'On even-numbered rounds, colour point values are halved.' },
  { value: 'cancel_negative', label: 'On even-numbered rounds, negative colour points are cancelled.' },
  { value: 'cancel_positive', label: 'On even-numbered rounds, positive colour points are cancelled.' },
  { value: 'other', label: 'Another change (please describe).' },
  { value: 'dont_know', label: 'I thought the values differed, but didn’t know how.' }
];
export const completenessPrompt = 'Thinking back to just before you began the questionnaire about movement, colours, colour combinations and round numbers, which best describes your view of the instructions?';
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
  { id: 'visit_limit', prompt: 'What is the maximum number of visits to the same cell?', options: [option('1','Once'),option('2','Twice'),option('dont_know','I don’t know'),option('no_specific_limit','No specific limit')] },
  { id: 'extra_cell_cost', prompt: 'How many points does each cell beyond the shortest path cost?', options: [0,1,2,3].map(n => option(String(n))).concat([option('dont_know','I don’t know'),option('no_specific_cost','No specific point cost')]) }
];
