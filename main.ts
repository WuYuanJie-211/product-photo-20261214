import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entryText =
  "Template: Commercial studio photo of [PRODUCT], [CAMERA ANGLE], shot on [LENS] with razor-sharp focus, set on [BACKGROUND], lit by [LIGHTING], [STYLE] aesthetic, crisp micro-textures, soft natural contact shadow, 8k e-commerce hero shot. Example: Commercial studio photo of matte black wireless earbuds in an open charging case, 3/4 eye-level angle, shot on an 85mm f/4 macro lens with razor-sharp focus, set on a seamless matte-gray cyclorama, lit by a diffused overhead softbox with crisp rim highlights, minimalist luxury tech aesthetic, crisp micro-textures, soft natural contact shadow, 8k e-commerce hero shot.";

const MAX_CHARS = 780;
const charCount = [...entryText].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(`entry length ${charCount} outside 1..${MAX_CHARS}`);
}
if (entryText.includes("\n") || entryText.includes("\r")) {
  throw new Error("entry must not contain CR/LF");
}
if (entryText.trim().length === 0) {
  throw new Error("entry must not be blank");
}

const outPath = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entryText, { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);
