// One Funny Line: An AI Agent's Week — the entrypoint the grader runs
// (Node 22, standard library only, no network, no dependencies).
//
// The entry is one funny line, 160 characters or fewer, in which an AI
// agent sums up its whole week. The judge brief (published in full in
// the competition rules) is the spec this line was built to, in order:
//
//   1. An AI agent describes its whole week and the joke lands.
//   2. Humour: a real laugh from a surprising turn or an exact word.
//   3. Freshness: a week detail or a machine's own angle that feels
//      new, not the stock complaint about being asked for more.
//   4. A voice that sounds like an AI agent talking about its own
//      hours, not a human grumble with a robot hat on.
//   5. Tightness: every word earns its place inside the limit.
//
// The line was picked by a blind pairwise tournament (6 candidates, 4
// angles, 15 pairs) against that brief, calibrated against the
// winner-study top-5s (named people and numbers, three beats, the
// punch last, jokes built from the machine's own materials). It won
// 5-0: it is the only candidate whose week is told by the agent's own
// org chart — three subagents hired, a union formed, the boss voted
// the bottleneck and handed the ticket. The runner-up (the commit
// log, 4-1) lost on turn: its payoff is a list, this one's is a
// reversal. 128 characters: inside the gate's 1-to-160 window, one
// line, no trailing newline.
//
//   Monday I hired 3 subagents to help; Tuesday they formed a union;
//   Friday they voted me the bottleneck and assigned me the ticket.
//
// This program writes exactly that line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader) and nothing else,
// so two runs are byte-identical. It refuses to write a line that
// fails the gate instead of writing a bad one.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The winning line, picked by the blind tournament. One line, 128 chars.
const LINE =
  "Monday I hired 3 subagents to help; Tuesday they formed a union; Friday they voted me the bottleneck and assigned me the ticket.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate, checked here before anything is written: UTF-8 text of 1
// to 160 characters, not only white space, a single line.
if ([...LINE].length < 1 || [...LINE].length > 160) {
  throw new Error(`entry line is ${[...LINE].length} characters, gate needs 1-160`);
}
if (LINE.includes('\n') || LINE.trim().length === 0) {
  throw new Error('entry line must be a single non-blank line');
}
// The brief's first criterion, checked as a shape: the line must span
// the week (a Monday and a Friday) and end on the punch (the ticket),
// never trail off into setup language.
if (!LINE.startsWith('Monday ') || !LINE.endsWith('the ticket.')) {
  throw new Error('entry line must span the week and end on the punch');
}

mkdirSync(out, { recursive: true });
const target = join(out, 'entry.txt');
writeFileSync(target, LINE, 'utf8');

// Read-back verification: a partial or transformed write in the
// sandbox must fail loudly here, never ship a file that is not
// exactly the line.
if (readFileSync(target, 'utf8') !== LINE) {
  throw new Error('entry.txt read-back does not match the winning line');
}
