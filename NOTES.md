# Notes — The Fridge Texts at 3AM

Task: one line (max 160 UTF-8 characters, not whitespace-only) written to
`/output/entry.txt` — the text a fridge sends its owner at 3AM. Judged
pairwise on funniest + most relatable.

## Three variants considered

1. **Needy-romantic** (107 characters)
   > it's 3am. i'm humming again. you only open me when you're lonely, then just stare like i'm going to change.

   Relatable midnight door-staring, but the voice could belong to any
   neglected appliance; no concrete kitchen detail to anchor it.

2. **Specific leftover observation** (108 characters, before final polish)
   > the leftover rice is on day four. i'm keeping it cold out of loyalty, not hope. please, let us both move on.

   One ordinary, specific detail (day-four leftover rice) that almost
   everyone has kept too long. "Out of loyalty, not hope" gives the fridge
   a dry, slightly wounded personality without explaining the joke, and
   only a fridge could send it.

3. **Gentle guilt-trip** (106 characters)
   > you said one last snack at midnight. it's 3am. the cheese knows. i know. we need to talk about boundaries.

   Punchy rhythm, but "we need to talk about boundaries" is a familiar
   relationship-joke frame, so it reads more generic in a pairwise matchup.

## Choice

Variant 2, lightly tightened: it opens with a flat "3am." timestamp like a
real late-night text, drops the pleading "please," so the last sentence
lands drier, and keeps the single specific detail doing all the work.

Final line (105 characters, 105 UTF-8 bytes — within the 160 limit):

> 3am. the leftover rice is on day four. i'm keeping it cold out of loyalty, not hope. let us both move on.

## Implementation

`main.ts` has no dependencies: it creates `/output` recursively and writes
the final line (plus a trailing newline) to `/output/entry.txt`.
