import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SCAN_DIRS = [path.join(ROOT, "app"), path.join(ROOT, "components")];
const UI_PRIMITIVES_DIR = path.join(ROOT, "components", "ui");

function collectSourceFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (fullPath === UI_PRIMITIVES_DIR) continue;
    if (entry.isDirectory()) {
      files.push(...collectSourceFiles(fullPath));
    } else if (
      entry.isFile() &&
      /\.(ts|tsx)$/.test(entry.name) &&
      !entry.name.endsWith(".test.ts") &&
      !entry.name.endsWith(".test.tsx")
    ) {
      files.push(fullPath);
    }
  }
  return files;
}

describe("Design System Guard", () => {
  const globalsCss = fs.readFileSync(path.join(ROOT, "app/globals.css"), "utf8");
  const uiFiles = SCAN_DIRS.flatMap(collectSourceFiles);

  it("defines required semantic, surface, layout, and tap tokens in app/globals.css", () => {
    const required = [
      "--primary",
      "--primary-foreground",
      "--destructive",
      "--destructive-foreground",
      "--border",
      "--press-scale",
      "--tap-surface",
      "--hover-surface",
      "--focus-ring-color",
      "--touch-target",
      "--control-height",
      "@utility tap-surface",
      "@utility hover-surface",
      "@utility tap-press",
      "@utility focus-ring",
      "@utility touch-target",
      "@utility surface-card",
      "@utility surface-section",
      "@utility eyebrow",
      "@utility btn-primary-pill",
      "@utility link-editorial",
      "@utility chip-editorial",
    ];
    for (const token of required) {
      assert.ok(globalsCss.includes(token), `Missing token or utility: ${token}`);
    }
  });

  it("forbids decorative blur-3xl mesh blobs and verbose font-[family-name:var(--font-display)] syntax", () => {
    const blurOffenders = uiFiles
      .filter((f) => /\bblur-3xl\b/.test(fs.readFileSync(f, "utf8")))
      .map((f) => path.relative(ROOT, f));
    const fontOffenders = uiFiles
      .filter((f) => /font-\[family-name:var\(--font-display\)\]/.test(fs.readFileSync(f, "utf8")))
      .map((f) => path.relative(ROOT, f));
    assert.deepEqual(blurOffenders, []);
    assert.deepEqual(fontOffenders, []);
  });

  it("forbids hardcoded Tailwind palette classes, hex utilities, and black/white classes outside semantic tokens", () => {
    const paletteRegex =
      /\b(bg|text|border|ring|divide)-(gray|slate|zinc|neutral|stone|red|green|emerald|blue|sky|indigo|amber|yellow|orange)-[0-9]{2,3}\b/;
    const hexAndLiteralRegex =
      /\b(bg|text|border|ring)-\[#|\b(bg-white|text-black|border-black)\b/;
    const offenders = uiFiles
      .filter((f) => {
        const content = fs.readFileSync(f, "utf8");
        return paletteRegex.test(content) || hexAndLiteralRegex.test(content);
      })
      .map((f) => path.relative(ROOT, f));
    assert.deepEqual(offenders, []);
  });

  it("forbids arbitrary shadow-[...] and ad-hoc active:scale-* classes", () => {
    const shadowOffenders = uiFiles
      .filter((f) => /shadow-\[/.test(fs.readFileSync(f, "utf8")))
      .map((f) => path.relative(ROOT, f));
    const scaleOffenders = uiFiles
      .filter((f) => /(?<![-\w])active:scale-/.test(fs.readFileSync(f, "utf8")))
      .map((f) => path.relative(ROOT, f));
    assert.deepEqual(shadowOffenders, []);
    assert.deepEqual(scaleOffenders, []);
  });

  it("forbids raw <select> elements in feature components", () => {
    const offenders = uiFiles
      .filter((f) => /<select\b/.test(fs.readFileSync(f, "utf8")))
      .map((f) => path.relative(ROOT, f));
    assert.deepEqual(offenders, []);
  });
});
