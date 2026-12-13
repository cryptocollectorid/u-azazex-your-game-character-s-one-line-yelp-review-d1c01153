// SPDX-License-Identifier: MIT
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: a one-star Yelp review from the character's side of the screen.
// Specific habits named: respawning into the same lava death (47 times) and
// hoarding 412 potions for "later" — the closing line turns that "later" back
// on the player. 151 characters, within the 199-character limit.
const LINE =
  "★☆☆☆☆ Service was me dying 47 times in the same lava while he saved 412 potions for 'later' and blamed my build. I am the later he never lets me reach.";

function validate(line: string): void {
  if (!line || line.trim().length === 0) {
    throw new Error("Entry must be non-empty.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if ([...line].length > 199) {
    throw new Error(`Entry is ${[...line].length} characters; limit is 199.`);
  }
  if (/https?:\/\/|www\./i.test(line)) {
    throw new Error("Entry must not contain a URL.");
  }
  // Reject C0/C1 control characters (tab included: output is one clean line).
  if (/[\u0000-\u001F\u007F-\u009F]/u.test(line)) {
    throw new Error("Entry must not contain control characters.");
  }
}

function writeEntry(line: string): string {
  const candidates = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastError: unknown;
  for (const target of candidates) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, `${line}\n`, "utf8");
      const readBack = readFileSync(target, "utf8");
      if (readBack !== `${line}\n`) {
        throw new Error(`Read-back verification failed for ${target}.`);
      }
      return target;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Could not write entry.");
}

validate(LINE);
console.log(LINE);
writeEntry(LINE);
