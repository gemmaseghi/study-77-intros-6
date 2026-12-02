// Edit the questionnaire wording and options here.
export const questionnaireRevision =
  "rules-dropdowns-three-pages-text-v2";

export const summaryPrompt =
  "Please summarize all the rules of the game in bullet points.";

export const dropdownIntroduction =
  "For each item below, select the answer that best reflects your understanding of the rules.";

// Colours available in the start/finish dropdowns.
export const colours = [
  "red",
  "green",
  "yellow",
  "blue",
  "purple",
  "white",
  "orange"
];

// Colours asked about individually.
export const singleColours = [
  "orange",
  "blue",
  "yellow",
  "purple"
];

// All six pairs formed from these four colours are asked about.
export const combinationColours = [
  "orange",
  "blue",
  "yellow",
  "purple"
];

// Recorded in the data; this label is not displayed to participants.
export const combinationMeaning = "total";


// Start and finish.
export const colourOptions = [
  ...colours.map(value => ({
    value,
    label: value
  })),
  {
    value: "dont_know",
    label: "I don’t know"
  },
  {
    value: "no_specific_color",
    label: "No specific colour"
  }
];

// Forbidden movements.
export const movementOptions = [
  {
    value: "vertical",
    label: "Vertical moves"
  },
  {
    value: "horizontal",
    label: "Horizontal moves"
  },
  {
    value: "diagonal",
    label: "Diagonal moves"
  },
  {
    value: "dont_know",
    label: "I don’t know"
  },
  {
    value: "none_forbidden",
    label: "No type of movement is forbidden"
  }
];

// Maximum visits to the same cell.
export const visitOptions = [
  {
    value: "1",
    label: "Once"
  },
  {
    value: "2",
    label: "Twice"
  },
  {
    value: "dont_know",
    label: "I don’t know"
  },
  {
    value: "no_specific_limit",
    label: "No specific limit"
  }
];

// Cost of each cell beyond the shortest path.
export const costOptions = [
  ...[0, 1, 2, 3].map(n => ({
    value: String(n),
    label: String(n)
  })),
  {
    value: "dont_know",
    label: "I don’t know"
  },
  {
    value: "no_specific_cost",
    label: "No specific point cost"
  }
];

// Point changes for individual colours and combinations.
export const pointOptions = [
  ...[-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6].map(n => ({
    value: String(n),
    label: n > 0 ? "+" + n : String(n)
  })),
  {
    value: "dont_know",
    label: "I don’t know"
  },
  {
    value: "no_effect",
    label: "0 points"
  }
];

// Show these three pairs first.
const preferredPairs = [
  ["orange", "blue"],
  ["yellow", "purple"],
  ["orange", "purple"]
];

// Alphabetical keys prevent duplicated pairs.
const pairKey = pair => [...pair].sort().join("_");

const pairs = preferredPairs.filter(pair =>
  pair.every(colour => combinationColours.includes(colour))
);

// Add the remaining pairs automatically.
for (let i = 0; i < combinationColours.length; i++) {
  for (let j = i + 1; j < combinationColours.length; j++) {
    const pair = [
      combinationColours[i],
      combinationColours[j]
    ];

    if (!pairs.some(existing => pairKey(existing) === pairKey(pair))) {
      pairs.push(pair);
    }
  }
}

export const combinationQuestions = pairs.map(pair => ({
  id: "pair_" + pairKey(pair),
  first: pair[0],
  second: pair[1],
  label:
    "If you take a shortest path containing one " +
    pair[0] +
    " cell and one " +
    pair[1] +
    " cell, what score would you get?"
}));

// One open question for each experiment.
export const conditionPrompts = {
  "1a":
    "Thinking back to just after you read the instructions, what did you expect the missing rules to be about? Please describe what you expected and why.",

  "1b":
    "Thinking back to just after you read the instructions, did you expect the missing information to concern only the scores of the other colours, or did you also expect other kinds of rules to be missing? Please explain what you thought and why.",

  "2a":
    "Thinking back to just after you read the instructions, what did you think about the colours whose scores were not mentioned? Did you think they were worth 0 points, were irrelevant to the game, or might be involved in rules that had not been explained? You may describe more than one possibility, or say that you didn't think about this. Please explain.",

  "2b":
    "Thinking back to just after you read the instructions, did you think you had been given all the rules, or did you suspect that some rules had not been explained (for example, rules about combinations of colours)? Please explain what you thought and why, or say that you didn't think about this.",

  "3":
    "Thinking back to just after you read the instructions, did you think the rules you had been given were complete and correct, or did you suspect that some information might be missing or inaccurate? Please explain what you thought and why, or say if you didn't think about this."
};