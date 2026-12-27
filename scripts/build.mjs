import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readmePath = path.join(root, "README.md");
const publicDir = path.join(root, "public");
const dspDir = path.join(publicDir, "dsp");

function readCatalog(markdown) {
  return [...markdown.matchAll(/^\|\s*\[`([^`]+)`\]\([^)]*\)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*$/gm)]
    .map(([, file, brand, name]) => ({
      id: file.replace(/\.dsp$/, ""),
      dsp: file,
      brand: brand.trim(),
      name: name.trim(),
    }));
}

const markdown = await readFile(readmePath, "utf8");
const pedals = readCatalog(markdown);
if (pedals.length === 0) {
  throw new Error("No pedal rows found in README.md");
}

await mkdir(dspDir, { recursive: true });
for (const pedal of pedals) {
  const source = path.join(root, pedal.dsp);
  const wasm = path.join(dspDir, `${pedal.id}.wasm`);
  execFileSync("faust", ["-lang", "wasm", "-json", "-o", wasm, source], {
    cwd: root,
    stdio: "inherit",
  });
  const jsonPath = path.join(dspDir, `${pedal.id}.json`);
  const metadata = JSON.parse(await readFile(jsonPath, "utf8"));
  if (!metadata.ui || !metadata.inputs || !metadata.outputs) {
    throw new Error(`Faust metadata is incomplete for ${pedal.dsp}`);
  }
  pedal.wasm = `dsp/${pedal.id}.wasm`;
  pedal.json = `dsp/${pedal.id}.json`;
  pedal.inputs = Number(metadata.inputs);
  pedal.outputs = Number(metadata.outputs);
  pedal.dspName = metadata.name;
}

await writeFile(path.join(publicDir, "pedals.json"), `${JSON.stringify({ pedals }, null, 2)}\n`);
console.log(`Built ${pedals.length} Faust WebAssembly pedals.`);
