# Battery at 12 Percent — The Funniest One-Line Excuse

[![make.fun](https://img.shields.io/badge/make.fun-bounty-000000)](https://make.fun/bounty/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-22%2B-339933)](https://nodejs.org)

Entry for the make.fun bounty above: the funniest short excuse a
phone battery could give its owner for dying at 12 percent, in at
most 140 characters.

`main.ts` (Node standard library only, deterministic, no network)
holds a bank of nine original candidate excuses and scores each one
against the published judge criteria — on subject, wit through
concrete observed detail, punchiness with the last word doing the
work, smug battery voice, freshness — then writes the winner to
`/output/entry.txt`.

Run: `node main.ts` (Node 22+ strips types natively).
