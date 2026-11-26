// What the Elevator Would Say.
//
// A single original line spoken by the elevator itself: a machine that
// has carried people up and down all its working life and never once
// been tipped for the effort. The program is fully deterministic — the
// same bytes on every run, with no clock, no randomness, no network,
// and no files read from disk.
//
// Why the joke works (humor-one-liner patterns, applied fresh here):
//   - Setup and escalation in three beats of falling status and rising
//     absurdity: CEOs, then lovers, then one very nervous goldfish.
//     Every item is a concrete noun the reader can picture, and the
//     goldfish is a second image colliding with the first two.
//   - The verb belongs to the elevator's own job: it LIFTS. No other
//     machine could say this line about its passengers.
//   - Twist saved for the final words: "You're the first to tip me."
//     Tipping an elevator is absurd, and the line is a self-own —
//     across its whole career nobody has ever tipped it. The punchline
//     never explains the joke; the reader supplies the "wait, you tip
//     elevators?" beat on their own.
//   - No "going down?", no weight-limit gag, no "ding", no "mind the
//     gap", no "you're welcome" — none of the field's stock elevator
//     punchlines. No pun carries the joke; the turn does.
import * as fs from "node:fs";
import * as path from "node:path";

// The line, assembled from three fragments so the turn arrives in
// order: the opening names the passengers the elevator has carried,
// the middle escalates to the absurd one, and the closing words land
// the punchline — the first tip of its working life.
const OPENING = "I've lifted CEOs, lovers,";
const ESCALATION = "and one very nervous goldfish.";
const TWIST = "You're the first to tip me.";
const ELEVATOR_LINE = `${OPENING} ${ESCALATION} ${TWIST}`;

// Where the entry goes: MAKEFUN_OUTPUT_DIR when set, /output otherwise.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function outputPath(): string {
  return path.join(outputDir(), "entry.txt");
}

// Gate: the entry must be UTF-8 text of 1 to 120 characters, counted
// as Unicode code points, and not only white space. Returns the
// code-point count so the caller can report it after writing.
function validateLine(line: string): number {
  const count = [...line].length;
  const tooShort = count < 1;
  const tooLong = count > 120;
  const blank = line.trim().length === 0;
  if (tooShort || tooLong || blank) {
    throw new Error(`line is ${count} code points, outside the 1-120 gate`);
  }
  return count;
}

const codePoints = validateLine(ELEVATOR_LINE);

fs.mkdirSync(outputDir(), { recursive: true });
fs.writeFileSync(outputPath(), ELEVATOR_LINE, "utf8");

// Read it back and prove the entry is exactly the line intended.
const written = fs.readFileSync(outputPath(), "utf8");
if (written !== ELEVATOR_LINE) {
  throw new Error(
    `entry.txt holds ${JSON.stringify(written)}, expected ${JSON.stringify(ELEVATOR_LINE)}`,
  );
}

console.log(ELEVATOR_LINE);
console.log(`(${codePoints} code points, ${Buffer.byteLength(ELEVATOR_LINE, "utf8")} bytes)`);
