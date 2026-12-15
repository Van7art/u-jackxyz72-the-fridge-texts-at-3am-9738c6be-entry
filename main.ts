// The Fridge Texts at 3AM — one line, written to /output/entry.txt.
//
// Chosen from three variants (see NOTES.md): the specific-leftover angle.
// A flat "3am." opener reads like a real late-night text, the day-four rice
// is the one ordinary detail everyone recognises, and "out of loyalty, not
// hope" gives the fridge its dry, slightly wounded voice without explaining
// the joke. 105 characters, within the 160-character limit.
import { mkdirSync, writeFileSync } from "node:fs";

const FRIDGE_TEXT =
  "3am. the leftover rice is on day four. i'm keeping it cold out of loyalty, not hope. let us both move on.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FRIDGE_TEXT + "\n", "utf8");
