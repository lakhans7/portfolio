import { codeToHtml } from "shiki";

const LANG_ALIAS: Record<string, string> = {
  text: "plaintext",
  txt: "plaintext",
};

// Build-time syntax highlighting. Called from the case-study server component,
// which is statically generated, so this never runs on a request.
export async function highlight(source: string, lang: string): Promise<string> {
  try {
    return await codeToHtml(source, {
      lang: LANG_ALIAS[lang] ?? lang,
      theme: "github-dark-default",
    });
  } catch {
    return await codeToHtml(source, { lang: "plaintext", theme: "github-dark-default" });
  }
}
