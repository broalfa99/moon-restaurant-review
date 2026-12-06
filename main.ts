// One-Sentence Moon Restaurant Review
// make.fun bounty: u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
//
// The entry is a single sentence: a restaurant review of the Moon, written in the
// voice of a diner who has just eaten there. The program writes it to
// /output/entry.txt. Gate: UTF-8 text, 1 to 240 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "I gave it two stars: one for the Earth rising over the crater rim at dessert, " +
  "one for the waiter who crossed 384,000 kilometres to tell me the kitchen has " +
  "nothing left but dust.";

const MAX_CHARS = 240;

if (REVIEW.length < 1 || REVIEW.length > MAX_CHARS) {
  throw new Error(`Review is ${REVIEW.length} characters; must be 1 to ${MAX_CHARS}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} characters to /output/entry.txt`);
