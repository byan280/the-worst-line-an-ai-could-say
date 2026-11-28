// The Worst Line an AI Could Say.
// The sentence everyone dreads: a refusal dressed up as an apology.
const { writeFileSync, mkdirSync } = require("node:fs");
const { join } = require("node:path");

const line = "As an AI language model, I cannot help with that.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
mkdirSync(outDir, { recursive: true });
const text = line + "\n";
writeFileSync(join(outDir, "answer.txt"), text, "utf8");
console.log(line);
