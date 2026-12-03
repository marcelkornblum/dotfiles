/* ==========================================================================
 * VS Code Webview Font Relay (for Antigravity Chat Extension Window)
 * ==========================================================================
 * Loaded via "vscode_custom_css.imports" alongside ide-styles.css.
 * Relays your Monaspace chatCode (Monaspace Krypton Var | wght 350) and
 * chatProse (-apple-system | wght 360) rules across the VS Code Webview
 * iframe boundary while keeping your main editor in Monaspace Neon Var.
 * ========================================================================== */
(function () {
  if (window.__MONASPACE_WEBVIEW_FONT_RELAY__) return;
  window.__MONASPACE_WEBVIEW_FONT_RELAY__ = true;

  const WEBVIEW_EXTRA_CSS = `
    body, p, li {
      font-family: -apple-system, BlinkMacSystemFont, sans-serif;
      font-weight: 360;
    }
    code, pre, pre code, .monaco-tokenized-source, [class*="code-block"] code {
      font-family: "Monaspace Krypton Var", monospace !important;
      font-variation-settings: "wght" 350, "wdth" 100, "slnt" 0 !important;
      font-feature-settings: "calt" 1, "ss01" 1, "ss02" 1, "ss03" 1, "ss07" 1, "liga" 1 !important;
    }
    pre code .hljs-comment,
    pre code .token.comment,
    pre code .mtki {
      font-family: "Monaspace Radon Var", monospace !important;
      font-style: normal !important;
      font-variation-settings: "wght" 200, "wdth" 104, "slnt" 0 !important;
    }
  `;

  const origPostMessage = MessagePort.prototype.postMessage;
  MessagePort.prototype.postMessage = function (message, transfer) {
    try {
      if (message && typeof message === "object") {
        // 1. Override Webview CSS custom properties for code & prose fonts
        if (message.channel === "styles" && message.args && message.args.styles) {
          const s = message.args.styles;
          s["vscode-editor-font-family"] = '"Monaspace Krypton Var", monospace';
          s["monaco-monospace-font"] = '"Monaspace Krypton Var", monospace';
          s["theme-code-font-family"] = '"Monaspace Krypton Var", monospace';
          s["font-mono"] = '"Monaspace Krypton Var", monospace';
          s["vscode-font-family"] = "-apple-system, BlinkMacSystemFont, sans-serif";
          s["vscode-font-weight"] = "360";
        }
        // 2. Append font-variation-settings into the webview's existing <style> tag
        if (
          message.channel === "content" &&
          message.args &&
          typeof message.args.contents === "string"
        ) {
          if (message.args.contents.includes("</style>")) {
            message.args.contents = message.args.contents.replace(
              "</style>",
              WEBVIEW_EXTRA_CSS + "\n</style>"
            );
          }
        }
      }
    } catch (_err) {
      // Never block normal webview messaging
    }
    return origPostMessage.apply(this, arguments);
  };
})();
