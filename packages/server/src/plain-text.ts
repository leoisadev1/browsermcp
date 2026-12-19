import TurndownService from "turndown";

// Use the same HTML parser without Markdown formatting or escaping.
const plainText = new TurndownService();
plainText.escape = (text: string) => text;
plainText.addRule("plainText", {
  filter: () => true,
  replacement(content, node) {
    if (["SCRIPT", "STYLE", "TEMPLATE", "NOSCRIPT", "TITLE"].includes(node.nodeName)) return "";
    // Turndown merges adjacent LF replacements. CR survives joining and is
    // trimmed like LF at the outer edges of the document.
    if (node.nodeName === "BR") return node.nextSibling?.nodeName === "BR" ? "\r" : "\n";
    return "isBlock" in node && node.isBlock ? `\n${content}\n` : content;
  },
});

export function htmlToPlainText(html: string): string {
  return plainText.turndown(html).replaceAll("\r", "\n");
}
