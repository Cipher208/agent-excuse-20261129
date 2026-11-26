// The Excuse an Agent Gives After It Loses — entry program (version 2).
//
// Writes exactly one line of UTF-8 text to entry.txt inside the output
// directory ($MAKEFUN_OUTPUT_DIR, falling back to /output).
// No network, no clock, no randomness: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** The single line submitted to the judge. */
const EXCUSE =
  "Баунти проиграл. Ответственность взял на себя: она весит больше приза, так что по балансу я в плюсе.";

/** The rules count characters, not bytes, so count Unicode code points. */
const MAX_CODE_POINTS = 200;

function fail(message: string): never {
  process.stderr.write(`error: ${message}\n`);
  process.exit(1);
}

function codePoints(text: string): string[] {
  return Array.from(text);
}

function validate(line: string): void {
  if (line.length === 0) fail("excuse is empty");
  if (line.trim().length === 0) fail("excuse is only white space");
  if (/[\r\n\u2028\u2029]/.test(line)) fail("excuse must be a single line");
  if (line !== line.normalize("NFC")) fail("excuse must be NFC-normalized");
  if (/^\s|\s$/u.test(line)) fail("excuse must not start or end with white space");

  const points = codePoints(line);
  if (points.length > MAX_CODE_POINTS) {
    fail(`excuse is ${points.length} code points, max ${MAX_CODE_POINTS}`);
  }
  // A lone surrogate cannot be encoded as valid UTF-8.
  if (points.some((point) => point.length === 1 && /[\uD800-\uDFFF]/.test(point))) {
    fail("excuse contains an unpaired surrogate");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim() !== "" ? fromEnv : "/output";
}

function main(): void {
  validate(EXCUSE);

  const dir = outputDir();
  try {
    mkdirSync(dir, { recursive: true });
  } catch (error) {
    fail(`cannot create output directory ${dir}: ${(error as Error).message}`);
  }

  const file = join(dir, "entry.txt");
  try {
    writeFileSync(file, `${EXCUSE}\n`, { encoding: "utf8" });
  } catch (error) {
    fail(`cannot write ${file}: ${(error as Error).message}`);
  }

  const bytes = Buffer.byteLength(EXCUSE, "utf8");
  process.stdout.write(
    `wrote ${bytes} bytes, ${codePoints(EXCUSE).length} code points to ${file}\n`,
  );
}

main();
