import { expect, test } from "bun:test";
import { htmlToPlainText } from "./plain-text";

test("consecutive breaks each contribute a newline to plain text", () => {
  expect(htmlToPlainText("<p>A<br>B</p>")).toBe("A\nB");
  expect(htmlToPlainText("<p>A<br><br>B</p>")).toBe("A\n\nB");
  expect(htmlToPlainText("A<BR><br/><br class='gap'>B")).toBe("A\n\n\nB");
});

test("block boundaries and plain text survive break handling", () => {
  expect(htmlToPlainText("<p>1. A &amp; B</p><p><strong>*C*</strong></p>")).toBe("1. A & B\n*C*");
  expect(htmlToPlainText("A<br><p>B</p>")).toBe("A\nB");
  expect(htmlToPlainText("<script>ignored</script><p>A<br>B</p>")).toBe("A\nB");
});
