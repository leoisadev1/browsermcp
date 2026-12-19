import TurndownService from "turndown";

// Use the same HTML parser without Markdown formatting or escaping.
const plainText = new TurndownService();
plainText.escape = (text: string) => text;
plainText.addRule("plainText", {
  filter: () => true,
  replacement(content, node) {
    if (["SCRIPT", "STYLE", "TEMPLATE", "NOSCRIPT", "TITLE"].includes(node.nodeName)) return "";
    if (node.nodeName === "BR") return "\n";
    return "isBlock" in node && node.isBlock ? `\n${content}\n` : content;
  },
});

export function htmlToPlainText(html: string): string {
  return plainText.turndown(html);
}
