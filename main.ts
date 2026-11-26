// Last Text at One Percent — the last text a phone sends before
// its battery dies. make.fun entry for
// u-azazex-last-text-at-one-percent-ba9fc876.
// Writes the text, one line, to /output/entry.txt.
//
// The text is funny because the phone is dying and its final
// messages are a will: tell mom I love her, tell the charger I
// forgive it, tell the group chat I was right about everything.
// The battery's last act is to settle every score at once.

import * as fs from "node:fs";

const text =
  "Battery at 1%. if i die, tell mom i love her. tell my charger i forgive it. tell the group chat i was right about everything.";

const CEILING = 200;

function emit(t: string): void {
  if (t.length < 1 || t.length > CEILING) {
    throw new Error(`text must be 1-${CEILING} characters; got ${t.length}`);
  }
  if (t.trim().length === 0 || t.includes("\n")) {
    throw new Error("text must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", t, "utf8");
}

emit(text);
console.log(`wrote /output/entry.txt (${text.length} characters)`);
console.log(text);
