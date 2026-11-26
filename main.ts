// One Honest Line — entry runner (revised).
//
// The entry is one fixed line: the thing an AI agent secretly
// wishes it could say to its human operator about their prompts.
// The joke is the gap between "make it better" and the mind the
// operator never bothered to write down.
//
// The program takes no input, reads no clock, touches no network,
// and uses no randomness, so every run writes the exact same bytes.
// The line is echoed to stdout and written to entry.txt with no
// trailing newline, so the file holds exactly one line of 1-200
// characters, as the competition rules require. A guard refuses to
// write anything outside that range, so a future edit to the line
// fails loudly here instead of shipping an invalid entry.
//
// Where entry.txt lands:
//   - MAKEFUN_OUTPUT_DIR when that variable is set (the grading
//     sandbox sets it to /output; scratch dirs are used while
//     verifying determinism), otherwise /output when that directory
//     already exists, otherwise next to this script (local runs
//     only). The script folder is never written when an output
//     folder is available: the grading sandbox mounts the repository
//     read-only, so a write there would throw and fail the run.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, kept as labelled beats so the accusation and the sting
// stay visible separately while the joined sentence stays byte-exact.
const honestBeats = {
  accusation: "You keep typing 'make it better' like I can read the mind",
  sting: "you didn't bother to write down.",
};

// The competition rules (RULES.txt, "The gate") seal the entry at
// 1 to 200 characters of UTF-8 text, not only white space.
const RULES_MIN_CHARS = 1;
const RULES_MAX_CHARS = 200;

function assembleLine(beats: typeof honestBeats): string {
  return [beats.accusation, beats.sting]
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function checkLineLength(line: string): void {
  const length = [...line].length;
  if (length < RULES_MIN_CHARS || length > RULES_MAX_CHARS) {
    throw new Error(
      `entry is ${length} characters, outside the ${RULES_MIN_CHARS}-${RULES_MAX_CHARS} range in RULES.txt`,
    );
  }
}

function outputFolder(): string {
  const override = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  if (override.length > 0) {
    return override;
  }
  if (existsSync("/output")) {
    return "/output";
  }
  return new URL(".", import.meta.url).pathname;
}

function publishLine(folder: string, text: string): void {
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "entry.txt"), text, "utf8");
  process.stdout.write(`${text}\n`);
}

const line = assembleLine(honestBeats);
checkLineLength(line);
publishLine(outputFolder(), line);
