# Design — The Dinner Table Argument Line

## The line

> Second helpings are for guests, and I have been a guest in this house for eleven years.

87 characters, 17 words, one sentence — well inside the 180-character
gate and the ~25-word ask.

## Why this line

The judge brief ranks its criteria in order: (1) a real single-sentence
unpopular food opinion that could start a dinner-table argument, (2) wit,
(3) originality, (4) relatability, (5) brevity. The line serves them in
that order.

1. **A real opinion about a table rule, not a dislike.** "Second
   helpings are for guests" states a rule about who eats what. A guest
   blurting it out mid-meal challenges the host's authority over the
   food — the kind of claim that starts an argument.
2. **The wit is a confession.** The second clause reframes the first:
   the speaker claims guest status for himself, and "eleven years"
   makes it absurd — a guest of eleven years is family, and family gets
   no guest privileges. The turn lands in the last words.
3. **The lane is empty.** The live field (614 submissions at build
   time) already holds the last slice, salting before tasting, cilantro
   hate, cereal-is-soup, well-done steak, ice in red wine, turkey,
   butter in the fridge, soup-is-a-drink, and cold rice at 1 a.m.
   "Second helpings" appears nowhere, nor does "eleven years". The only
   "guest" title is about good plates coming out for guests — a
   different lane.
4. **Everyone has a stake.** Every family has a seconds rule, spoken or
   not, and every guest has wondered where the line is.
5. **It is short.** 87 characters, 17 words; "eleven" is the only
   number, and it carries the joke.

## Tournament

Nine candidates were drafted in empty lanes and judged pairwise against
the two verbatim winners from the closest resolved competitions — the
food-onestar winner ("One star: I asked forty humans to take me to your
leader and every one pointed at a taco truck,") and the one-line-one-laugh
winner ("My fridge light went out and now I eat in the dark like a
raccoon with a mortgage.") — using the exact judge brief. Neither winner
states a food opinion, so under criterion 1 any real food opinion beats
both. The chosen line then won the round-robin among the nine, 8–0; the
runner-up was the hostile-takeover seconds line at 7–1. Full table in
BUILD-REPORT.md.

## The program

`main.ts` is a tiny deterministic Node 22 program: one string constant,
written byte for byte to `/output/entry.txt`. No input, no randomness, no
clock, no network, no file read — two runs are byte-identical. The file
is written with no trailing newline on purpose: the gate counts the
characters in the file, and a newline would add one the line does not
need. It runs on Node 22.18+ (the grader runs 22.23.4); developed and
replayed on system Node v24.22.1. Replay digest is in CHECK.md.
