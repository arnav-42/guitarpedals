const faustImports = {
  env: {
    _cosf: Math.cos,
    _expf: Math.exp,
    _powf: Math.pow,
    _roundf: Math.round,
    _sinf: Math.sin,
    _sinhf: Math.sinh,
    _tanf: Math.tan,
    _tanhf: Math.tanh,
  },
};

import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(await readFile(path.join(root, "public", "pedals.json"), "utf8"));

function flatten(items, result = []) {
  for (const item of items ?? []) {
    if (item.items) flatten(item.items, result);
    else result.push(item);
  }
  return result;
}

for (const pedal of catalog.pedals) {
  const metadata = JSON.parse(await readFile(path.join(root, "public", pedal.json), "utf8"));
  const bytes = await readFile(path.join(root, "public", pedal.wasm));
  const { instance } = await WebAssembly.instantiate(bytes, faustImports);
  const exports = instance.exports;
  const inputs = Number(metadata.inputs);
  const outputs = Number(metadata.outputs);
  const frames = 128;
  const inputPointers = Number(metadata.size);
  const outputPointers = inputPointers + inputs * 4;
  const inputAudio = outputPointers + outputs * 4;
  const outputAudio = inputAudio + inputs * frames * 4;
  const requiredBytes = outputAudio + outputs * frames * 4;
  if (exports.memory.buffer.byteLength < requiredBytes) {
    exports.memory.grow(Math.ceil((requiredBytes - exports.memory.buffer.byteLength) / 65536));
  }
  const heap32 = new Int32Array(exports.memory.buffer);
  const heap = new Float32Array(exports.memory.buffer);
  for (let channel = 0; channel < inputs; channel++) {
    heap32[inputPointers / 4 + channel] = inputAudio + channel * frames * 4;
    heap[inputAudio / 4 + channel * frames] = channel === 0 ? 1 : 0;
  }
  for (let channel = 0; channel < outputs; channel++) {
    heap32[outputPointers / 4 + channel] = outputAudio + channel * frames * 4;
  }
  exports.init(0, 48000);
  const leaves = flatten(metadata.ui);
  for (const control of leaves.filter((item) => ["hslider", "vslider", "nentry", "checkbox"].includes(item.type))) {
    exports.setParamValue(0, Number(control.index), Number(control.init));
  }
  exports.compute(0, frames, inputPointers, outputPointers);
  for (let channel = 0; channel < outputs; channel++) {
    const samples = heap.subarray((outputAudio + channel * frames * 4) / 4, (outputAudio + (channel + 1) * frames * 4) / 4);
    if (!samples.every(Number.isFinite)) {
      throw new Error(`${pedal.id}: non-finite output on channel ${channel}`);
    }
  }
  console.log(`${pedal.id}: ${inputs} input(s), ${outputs} output(s), ${leaves.length} UI item(s)`);
}
