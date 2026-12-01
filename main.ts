import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const entry = "Nobody actually enjoys oysters; they just enjoy being seen swallowing them.";

const outputDirEnv = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = outputDirEnv
  ? isAbsolute(outputDirEnv)
    ? outputDirEnv
    : join(import.meta.dirname, outputDirEnv)
  : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
