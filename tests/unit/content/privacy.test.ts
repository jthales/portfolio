import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Privacy guard.
 *
 * The portfolio must not reveal employers, clients, employment dates or
 * private contact details. Names that must never appear are kept OUT of the
 * repository, in `private/privacy-denylist.txt` (one term per line, git-ignored)
 * or in the PRIVACY_DENYLIST environment variable (comma-separated) for CI.
 * Approved names can be removed from the denylist when they are cleared for
 * publication.
 */

const root = process.cwd();
const SCANNED_DIRS = ["src", "public", "docs"];
const SCANNED_FILES = ["README.md"];
const TEXT_EXTENSIONS = new Set([".ts", ".tsx", ".mdx", ".md", ".css", ".svg", ".json", ".txt"]);

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return TEXT_EXTENSIONS.has(path.extname(entry.name)) ? [full] : [];
  });
}

const files = [
  ...SCANNED_DIRS.flatMap((dir) => walk(path.join(root, dir))),
  ...SCANNED_FILES.map((file) => path.join(root, file)).filter((file) => fs.existsSync(file)),
];

const normalize = (text: string) => text.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();

function loadDenylist(): string[] {
  const fromEnv = process.env.PRIVACY_DENYLIST?.split(",") ?? [];
  const file = path.join(root, "private", "privacy-denylist.txt");
  const fromFile = fs.existsSync(file) ? fs.readFileSync(file, "utf8").split(/\r?\n/) : [];
  return [...fromEnv, ...fromFile].map((term) => term.trim()).filter((term) => term && !term.startsWith("#"));
}

/**
 * Years that belong to the title or URL of a published article — not to a
 * career date. Every entry must be approved by the author.
 */
const APPROVED_YEAR_PHRASES = ["Boas práticas para 2024", "angular-boas-pr%C3%A1ticas-para-2024"];

/**
 * Exact phrases approved for publication even though they contain a
 * denylisted term. The bare term stays forbidden everywhere else.
 */
const APPROVED_DENYLIST_PHRASES = ["Blite Academy"];

function findings(pattern: RegExp, scope: string[] = files, ignore: string[] = []) {
  return scope.flatMap((file) => {
    const text = ignore.reduce((acc, phrase) => acc.replaceAll(phrase, ""), fs.readFileSync(file, "utf8"));
    return [...text.matchAll(pattern)].map((m) => `${path.relative(root, file)}: "${m[0].trim()}"`);
  });
}

describe("privacy guard", () => {
  const denylist = loadDenylist();

  it.skipIf(denylist.length === 0)("contains none of the denylisted names", () => {
    const hits = files.flatMap((file) => {
      const text = APPROVED_DENYLIST_PHRASES.map(normalize).reduce(
        (acc, phrase) => acc.replaceAll(phrase, ""),
        normalize(fs.readFileSync(file, "utf8")),
      );
      return (
        denylist
          .filter((term) => {
            const escaped = normalize(term).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            return new RegExp(`(?<![a-z0-9])${escaped}(?![a-z0-9])`).test(text);
          })
          // CI logs may be public: never echo the term there.
          .map((term) => `${path.relative(root, file)} mentions "${process.env.CI ? "[redacted]" : term}"`)
      );
    });
    expect(hits).toEqual([]);
  });

  it("contains no phone numbers", () => {
    expect(findings(/\+\d{1,3}[\s.-]?\(?\d{2}\)?[\s.-]?\d{4,5}[\s.-]?\d{4}\b/g)).toEqual([]);
  });

  it("contains no years in published content (no employment chronology)", () => {
    const contentFiles = walk(path.join(root, "src", "content"));
    expect(findings(/\b(19[89]\d|20[0-4]\d)\b/g, contentFiles, APPROVED_YEAR_PHRASES)).toEqual([]);
  });

  it("writes 'for <client>', never 'at <client>' (no implied direct employment)", () => {
    const contentFiles = walk(path.join(root, "src"));
    // "at Santander's headquarters" is a place, not an employer — possessives are allowed.
    // No \b after the name: "ú" is not a word character, so \b would never match after "Itaú".
    expect(
      findings(/\b(?:at|joined|worked at) (?:Itaú|Santander|Unidas)(?![\p{L}\p{N}'’])/gu, contentFiles),
    ).toEqual([]);
  });

  it("keeps private material out of version control", () => {
    const gitignore = fs.readFileSync(path.join(root, ".gitignore"), "utf8");
    expect(gitignore).toMatch(/^\/private\/$/m);
    expect(gitignore).toMatch(/^\/\*\.pdf$/m);
  });
});
