// Markdown marks out of a line of text, for one-line previews: the folded done card (Chat.tsx) and the hover peek
// (Peek.tsx). Pure, tested in headline.test.ts.

/** One `_`/`__` emphasis pair: not inside a name, and hugging its text on both sides. */
const UNDERSCORE_EMPHASIS = /(^|[^\p{L}\p{N}_])(__?)(?=\S)(.+?)(?<=\S)\2(?![\p{L}\p{N}_])/gu;

/** `text` without `*`, backticks and `_`/`__` emphasis. An underscore inside a name (`parse_date`, `MAX_RETRIES`) is
 *  not a mark, as in Markdown itself, and stays. Nested emphasis (`__a _b_ c__`) goes too: each pass takes the outer
 *  pair, and the next takes the pair it uncovered. Every pass that changes the text makes it shorter, so the loop ends. */
export function noMarks(text: string): string {
  let out = text;
  for (let before = ""; before !== out; ) {
    before = out;
    out = out.replace(UNDERSCORE_EMPHASIS, "$1$3");
  }
  return out.replace(/[*`]/g, "");
}

/** The first sentence of a summary as plain text, for a one-line preview. A list mark ahead of it (`-`, `+`, `1.`, `2)`)
 *  goes with the heading and quote marks: "1. Fixed the bug." reads "Fixed the bug.", not "1.". */
export function headline(md: string): string {
  const line = md.split("\n").map((l) => noMarks(l.replace(/^[#>*+\-\s]+/, "").replace(/^\d{1,9}[.)]\s+/, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")).trim()).find(Boolean) ?? "";
  const m = /^(.+?[.!?])(\s|$)/.exec(line);
  return m ? m[1] : line;
}
