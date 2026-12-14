// Loaf Achieved entrypoint: renders the robot sourdough picture for judging.
import { mkdirSync, writeFileSync } from "node:fs";
import { imageBase64 } from "./image-data.ts";

const outputDirectory = "/output";
const outputPath = outputDirectory + "/entry.png";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputPath, Buffer.from(imageBase64, "base64"));
const byteCount = Buffer.byteLength(imageBase64, "base64");
console.log("entry image ready:", outputPath, byteCount, "bytes");
