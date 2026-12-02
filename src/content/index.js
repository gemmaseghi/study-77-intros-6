import instructions2c from './2c/instructions';
import examples2c from './2c/examples';
import practice2c from './2c/practice';
import instructions1a from "./1a/instructions";
import practice1a from "./1a/practice";
import examples1a from "./1a/examples";
import instructions1b from "./1b/instructions";
import practice1b from "./1b/practice";
import examples1b from "./1b/examples";
import instructions2a from "./2a/instructions";
import practice2a from "./2a/practice";
import examples2a from "./2a/examples";
import instructions2b from "./2b/instructions";
import practice2b from "./2b/practice";
import examples2b from "./2b/examples";
import instructions3 from "./3/instructions";
import practice3 from "./3/practice";
import examples3 from "./3/examples";
import { variant } from "../variants";
const conditions = {
  "2c": { instructions: instructions2c, practice: practice2c, examples: examples2c },
  "1a": { instructions: instructions1a, practice: practice1a, examples: examples1a },
  "1b": { instructions: instructions1b, practice: practice1b, examples: examples1b },
  "2a": { instructions: instructions2a, practice: practice2a, examples: examples2a },
  "2b": { instructions: instructions2b, practice: practice2b, examples: examples2b },
  "3": { instructions: instructions3, practice: practice3, examples: examples3 }
};
export const content = conditions[variant.id];
if (content.examples.length !== 2) throw new Error("Each version must contain exactly two examples.");
if (!content.instructions.length || !content.practice.length) throw new Error("Instructions and practice cannot be empty.");

if (variant.id === "2c" && (content.examples[0].maze.some(row => row.includes("purple")) || !content.examples[1].maze.some(row => row.includes("purple")))) throw new Error("2c requires no purple in example 1, and purple in example 2.");
