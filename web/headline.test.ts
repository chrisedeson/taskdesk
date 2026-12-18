import assert from "node:assert/strict";
import { test } from "node:test";
import { headline, noMarks } from "./headline.ts";

test("a name with underscores keeps them", () => {
  assert.equal(headline("Fixed the `parse_date` helper in date_utils.ts. 3 tests fixed."), "Fixed the parse_date helper in date_utils.ts.");
  assert.equal(noMarks("Set MAX_RETRIES and __init__ in my_config.py"), "Set MAX_RETRIES and init in my_config.py");
  assert.equal(noMarks("snake_case_name and class_"), "snake_case_name and class_");
});

test("emphasis marks still go", () => {
  assert.equal(noMarks("_Done_, **all** tests __pass__ with `pnpm test`"), "Done, all tests pass with pnpm test");
  assert.equal(headline("## **Fixed** the [login page](https://example.com/x). More."), "Fixed the login page.");
  assert.equal(headline("\n\n> _Shipped_ it!"), "Shipped it!");
});

test("a numbered list ahead of the first sentence is not the sentence", () => {
  assert.equal(headline("1. Fixed the login bug.\n2. Added tests."), "Fixed the login bug.");
  assert.equal(headline("- 2. step one done. Then more."), "step one done.");
  assert.equal(headline("3) **Shipped** it! Next."), "Shipped it!");
  assert.equal(headline("+ Moved the files. Done."), "Moved the files.");
  assert.equal(headline("2026 was the year. More."), "2026 was the year.");
});

test("nested emphasis loses every mark, and names inside it keep theirs (#4631)", () => {
  assert.equal(noMarks("__a _b_ c__"), "a b c");
  assert.equal(noMarks("_a __b__ c_"), "a b c");
  assert.equal(noMarks("**a *b* c**"), "a b c");
  assert.equal(headline("Fixed __very _important_ thing__ today."), "Fixed very important thing today.");
  assert.equal(noMarks("__fixed parse_date in my_config.py__"), "fixed parse_date in my_config.py");
  assert.equal(noMarks("_the MAX_RETRIES check_"), "the MAX_RETRIES check");
});
