// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Review, Written by the Cat.
// One line: a house cat's one-star review of its owner's work-from-home setup.
// He bought a microphone to sound important on calls — one meow from the cat
// and he got promoted. The cat did the job better by accident.
const LINE =
  "One star. He bought a microphone to sound important on calls. I meowed into it once. He got promoted.";

mkdirSync("/output", { recursive: true });
if (LINE.length < 1 || LINE.length > 130 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error("entry line fails the gate: must be 1-130 chars, single line");
}
writeFileSync("/output/entry.txt", LINE, "utf8");
