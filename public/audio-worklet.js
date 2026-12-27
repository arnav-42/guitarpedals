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

 
class FaustPedalProcessor extends AudioWorkletProcessor {
  constructor(options) {
    super();
    this.ready = false;
    this.pending = [];
    this.pulses = new Set();
    this.blockCount = 0;
    this.port.onmessage = ({ data }) => {
      if (!data || !data.type) return;
      if (data.type === "load") {
        this.load(data);
      } else if (!this.ready) {
        this.pending.push(data);
      } else {
        this.applyMessage(data);
      }
    };
    if (options.processorOptions?.wasmBytes) this.load(options.processorOptions);
  }

  async load({ wasmBytes, metadata }) {
    try {
      const { instance } = await WebAssembly.instantiate(wasmBytes, faustImports);
      this.json = metadata;
      this.exports = instance.exports;
      this.inputs = Number(metadata.inputs);
      this.outputs = Number(metadata.outputs);
      this.dsp = 0;
      this.outputItems = [];
      this.collectUI(metadata.ui);
      this.allocate(128);
      this.exports.init(this.dsp, sampleRate);
      this.ready = true;
      for (const message of this.pending) this.applyMessage(message);
      this.pending = [];
      this.port.postMessage({ type: "ready", inputs: this.inputs, outputs: this.outputs });
    } catch (error) {
      this.port.postMessage({ type: "error", message: error instanceof Error ? error.message : String(error) });
    }
  }

  collectUI(items) {
    for (const item of items ?? []) {
      if (item.items) this.collectUI(item.items);
      else if (item.type === "hbargraph" || item.type === "vbargraph") this.outputItems.push(Number(item.index));
    }
  }

  allocate(frames) {
    this.frames = frames;
    this.inputPointers = Number(this.json.size);
    this.outputPointers = this.inputPointers + this.inputs * 4;
    this.inputAudio = this.outputPointers + this.outputs * 4;
    this.outputAudio = this.inputAudio + this.inputs * frames * 4;
    const requiredBytes = this.outputAudio + this.outputs * frames * 4;
    const memory = this.exports.memory;
    if (memory.buffer.byteLength < requiredBytes) {
      memory.grow(Math.ceil((requiredBytes - memory.buffer.byteLength) / 65536));
    }
    this.heap32 = new Int32Array(memory.buffer);
    this.heap = new Float32Array(memory.buffer);
    this.inputViews = [];
    this.outputViews = [];
    for (let channel = 0; channel < this.inputs; channel++) {
      const pointer = this.inputAudio + channel * frames * 4;
      this.heap32[this.inputPointers / 4 + channel] = pointer;
      this.inputViews.push(this.heap.subarray(pointer / 4, pointer / 4 + frames));
    }
    for (let channel = 0; channel < this.outputs; channel++) {
      const pointer = this.outputAudio + channel * frames * 4;
      this.heap32[this.outputPointers / 4 + channel] = pointer;
      this.outputViews.push(this.heap.subarray(pointer / 4, pointer / 4 + frames));
    }
  }

  applyMessage(message) {
    if (message.type === "set") {
      this.exports.setParamValue(this.dsp, Number(message.index), Number(message.value));
    } else if (message.type === "pulse") {
      const index = Number(message.index);
      this.exports.setParamValue(this.dsp, index, 1);
      this.pulses.add(index);
    }
  }

  process(inputs, outputs) {
    const output = outputs[0] ?? [];
    const frames = output[0]?.length ?? 128;
    if (!this.ready) {
      for (const channel of output) channel.fill(0);
      return true;
    }
    if (frames !== this.frames) this.allocate(frames);

    const input = inputs[0] ?? [];
    for (let channel = 0; channel < this.inputs; channel++) {
      const destination = this.inputViews[channel];
      const source = input[channel];
      if (source) destination.set(source);
      else destination.fill(0);
    }
    this.exports.compute(this.dsp, frames, this.inputPointers, this.outputPointers);
    const effect = this.outputViews[0];
    for (const channel of output) {
      if (effect) channel.set(effect);
      else channel.fill(0);
    }
    for (const index of this.pulses) this.exports.setParamValue(this.dsp, index, 0);
    this.pulses.clear();

    if (++this.blockCount % 5 === 0 && this.outputItems.length) {
      this.port.postMessage({
        type: "meters",
        values: this.outputItems.map((index) => ({ index, value: this.exports.getParamValue(this.dsp, index) })),
      });
    }
    return true;
  }
}

registerProcessor("faust-pedal", FaustPedalProcessor);
