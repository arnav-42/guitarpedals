const pedalSkins = {
  analog_delay: {
    className: "skin-carbon-copy",
    accent: "#d9df7c",
    body: "#173b28",
    logo: "MXR",
    title: "carbon copy",
    model: "analog delay · M169",
    mark: "carbon copy",
    jackLabels: ["OUTPUT", "INPUT"],
    order: ["DELAY", "MIX", "REGEN", "MOD_SWITCH"],
    serviceControls: ["Internal_RATE_trim", "Internal_WIDTH_trim"],
    footswitchText: "",
  },
  auto_wah: {
    className: "skin-mutron",
    accent: "#e14924",
    body: "#a7aaa5",
    logo: "musitronics",
    title: "Mu-Tron III",
    model: "envelope controlled filter",
    mark: "Mu-Tron III",
    jackLabels: ["OUTPUT", "INPUT"],
    order: ["MODE_LP_0_BP_1_HP_2", "PEAK", "GAIN", "RANGE_LOW_0_HIGH_1", "DRIVE_UP_0_DOWN_1", "POWER_OFF_0_ON_1_PS_1_2"],
    footswitchText: "",
  },
  bitcrusher: {
    className: "skin-jhs",
    accent: "#ee3636",
    body: "#f1f0eb",
    logo: "JHS",
    title: "BIT CRUSHER",
    model: "3 SERIES",
    mark: "JHS · 3 SERIES",
    jackLabels: ["OUTPUT", "INPUT"],
    order: ["CRUSH_24_bit_1_bit", "SAMPLE_RATE_32_768kHz_2_5Hz", "FILTER_CLOSED_0_OPEN_1", "TYPE_TOGGLE_LP_0_MID_HP_LP_1"],
    footswitchText: "",
  },
  chorus: {
    className: "skin-boss-ce2",
    accent: "#f4e4ad",
    body: "#70bfd0",
    logo: "BOSS",
    title: "Chorus",
    model: "CE-2",
    mark: "Chorus\nCE-2",
    order: ["RATE", "DEPTH"],
    footswitchText: "",
  },
  clean_boost: {
    className: "skin-mxr-ivory",
    accent: "#a91f20",
    body: "#e9e5d7",
    logo: "MXR",
    title: "micro amp",
    model: "M133",
    mark: "micro amp",
    jackLabels: ["OUTPUT", "INPUT"],
    order: ["GAIN"],
    footswitchText: "",
  },
  flanger: {
    className: "skin-ehx",
    accent: "#ef4038",
    body: "#efede5",
    logo: "electro-harmonix",
    title: "deluxe electric mistress",
    model: "XO analog flanger",
    mark: "deluxe electric mistress",
    jackLabels: ["FLANGED OUT\nDRY OUT", "INPUT"],
    order: ["COLOR", "RANGE", "RATE", "FILTER_MATRIX_SWITCH"],
    footswitchText: "",
  },
  octave_down: {
    className: "skin-boss-oc2",
    accent: "#f3e5be",
    body: "#8b5a3b",
    logo: "BOSS",
    title: "Octave",
    model: "OC-2",
    mark: "Octave\nOC-2",
    order: ["DIRECT_LEVEL", "OCT_1", "OCT_2"],
    footswitchText: "",
  },
  octave_fuzz: {
    className: "skin-sf300",
    accent: "#ffd84c",
    body: "#f15a24",
    logo: "behringer",
    title: "SUPER FUZZ",
    model: "SF300",
    mark: "SUPER FUZZ  ·  SF300",
    jackLabels: ["OUT", "IN"],
    order: ["LEVEL", "TREBLE", "GAIN", "BASS", "MODE_FUZZ_1_0_FUZZ_2_1_BOOST_2"],
    footswitchText: "",
  },
  phaser: {
    className: "skin-mxr-orange",
    accent: "#84220d",
    body: "#f47721",
    logo: "MXR",
    title: "phase 90",
    model: "M101",
    mark: "phase 90",
    jackLabels: ["OUTPUT", "INPUT"],
    order: ["SPEED"],
    footswitchText: "",
  },
  ring_modulator: {
    className: "skin-moog",
    accent: "#61b7e8",
    body: "#171819",
    logo: "moog",
    title: "RING MODULATOR",
    model: "moogerfooger · MF-102",
    mark: "moogerfooger",
    jackLabels: ["OUTPUT", "INPUT"],
    order: ["LFO_AMOUNT", "DRIVE", "MIX", "RATE", "CARRIER_IN_EXTERNAL_1", "FREQUENCY", "SQUARE_SINE", "LO_HI_LOW_0_HIGH_1"],
    footswitchText: "",
  },
  tremolo: {
    className: "skin-boss-tr2",
    accent: "#f3d68e",
    body: "#2c8e93",
    logo: "BOSS",
    title: "Tremolo",
    model: "TR-2",
    mark: "Tremolo\nTR-2",
    order: ["RATE", "DEPTH", "WAVE"],
    footswitchText: "",
  },
  uni_vibe: {
    className: "skin-mxr-univibe",
    accent: "#d5e876",
    body: "#262728",
    logo: "MXR",
    title: "Uni-Vibe",
    model: "chorus / vibrato · M68",
    mark: "Uni-Vibe",
    jackLabels: ["OUTPUT", "INPUT"],
    order: ["VIBE_BUTTON_CHORUS_0_VIBRATO_1", "LEVEL", "SPEED", "DEPTH"],
    footswitchText: "",
  },
  vibrato: {
    className: "skin-boss-vb2",
    accent: "#f2e2b4",
    body: "#4a9ac0",
    logo: "BOSS",
    title: "Vibrato",
    model: "VB-2",
    mark: "Vibrato\nVB-2",
    order: ["RATE", "DEPTH", "RISE_TIME", "MODE_LATCH_0_UNLATCH_1_BYPASS_2"],
    footswitchText: "",
  },
  wah: {
    className: "skin-crybaby",
    accent: "#ffffff",
    body: "#111214",
    logo: "DUNLOP",
    title: "CRY BABY",
    model: "standard wah · GCB95",
    mark: "cry baby",
    order: ["ROCKER_PEDAL_HEEL_0_TOE_1"],
    footswitchText: "",
  },
};

const state = {
  catalog: [],
  metadata: new Map(),
  selected: null,
  audioContext: null,
  stream: null,
  source: null,
  node: null,
  nodePedalId: null,
  controls: new Map(),
  meters: new Map(),
  meterNames: new Map(),
  switchState: null,
};

const els = {
  nav: document.querySelector("#pedal-nav"),
  count: document.querySelector("#pedal-count"),
  stage: document.querySelector("#pedal-stage"),
  toggle: document.querySelector("#audio-toggle"),
  audioStatus: document.querySelector("#audio-status"),
  audioStatusLabel: document.querySelector("#audio-status-label"),
};

function skinFor(pedal) {
  return pedalSkins[pedal.id] ?? {
    className: "skin-generic",
    accent: "#c98534",
    body: "#3a3d43",
    logo: pedal.brand,
    title: pedal.name,
    model: pedal.brand,
    mark: pedal.name,
    order: [],
    footswitchText: "FOOTSWITCH",
  };
}

function flattenUI(items, result = []) {
  for (const item of items ?? []) {
    if (item.items) flattenUI(item.items, result);
    else result.push(item);
  }
  return result;
}

function controlKey(item) {
  return item.shortname || String(item.label ?? "").replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, "_");
}

function cleanLabel(label) {
  return String(label ?? "").replace(/\s*\([^)]*\)\s*$/, "").trim();
}

function optionLabels(label) {
  const match = String(label ?? "").match(/\(([^)]+)\)/);
  if (!match) return [];
  return [...match[1].matchAll(/([^=,]+?)\s*=\s*(-?\d+(?:\.\d+)?)/g)].map(([, text, value]) => ({
    label: text.trim().replaceAll("_", " "),
    value: Number(value),
  }));
}

function formatValue(item, value) {
  const numeric = Number(value);
  const options = optionLabels(item.label);
  const choice = options.find((option) => option.value === numeric);
  if (choice) return choice.label;
  if (item.type === "checkbox") return numeric ? "ON" : "OFF";
  const unit = item.meta?.find?.((meta) => meta.unit)?.unit;
  if (unit) return `${numeric.toFixed(Number(item.step) < 0.1 ? 2 : 1)} ${unit}`;
  if (Math.abs(Number(item.step)) < 0.01) return numeric.toFixed(2);
  return numeric.toFixed(Number(item.step) % 1 ? 1 : 0);
}

function setKnobAngle(input, visual) {
  const ratio = (Number(input.value) - Number(input.min)) / (Number(input.max) - Number(input.min) || 1);
  visual.style.setProperty("--knob-angle", `${-135 + ratio * 270}deg`);
}

function setRockerPosition(input, visual) {
  const ratio = (Number(input.value) - Number(input.min)) / (Number(input.max) - Number(input.min) || 1);
  visual.style.setProperty("--rocker-tilt", `${-8 + ratio * 16}deg`);
}

function clampControlValue(control, value) {
  const item = control.item;
  const min = Number(item.min ?? 0);
  const max = Number(item.max ?? 1);
  const step = Number(item.step ?? 0);
  const numeric = Math.min(max, Math.max(min, Number(value)));
  if (!Number.isFinite(numeric)) return min;
  if (!step || step < 0.000001) return numeric;
  const stepped = min + Math.round((numeric - min) / step) * step;
  return Number(Math.min(max, stepped).toFixed(8));
}

function updateControlVisual(control, numeric) {
  if (!control.input) return;
  if (control.kind === "selector") {
    for (const button of control.buttons ?? []) {
      button.classList.toggle("is-selected", Number(button.value) === numeric);
      button.setAttribute("aria-pressed", Number(button.value) === numeric ? "true" : "false");
    }
  } else if (control.kind === "toggle") {
    const options = control.options ?? [];
    control.input.textContent = options.find((option) => option.value === numeric)?.label ?? (numeric ? "ON" : "OFF");
  }
}

function bindKnobDrag(input, knobWrap, control) {
  let startValue = 0;
  let startY = 0;
  let startX = 0;

  const endDrag = (event) => {
    if (event?.pointerId !== undefined && input.hasPointerCapture?.(event.pointerId)) input.releasePointerCapture(event.pointerId);
    knobWrap.classList.remove("is-dragging");
  };

  input.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 && event.pointerType !== "touch") return;
    event.preventDefault();
    input.focus({ preventScroll: true });
    startValue = Number(input.value);
    startY = event.clientY;
    startX = event.clientX;
    knobWrap.classList.add("is-dragging");
    input.setPointerCapture?.(event.pointerId);
  });

  input.addEventListener("pointermove", (event) => {
    if (!knobWrap.classList.contains("is-dragging")) return;
    const span = Number(control.item.max) - Number(control.item.min) || 1;
    const pixels = ((startY - event.clientY) + (event.clientX - startX) * 0.35) * (event.shiftKey ? 0.25 : 1);
    setValue(control, clampControlValue(control, startValue + pixels * span / 180));
  });
  input.addEventListener("pointerup", endDrag);
  input.addEventListener("pointercancel", endDrag);
  input.addEventListener("dblclick", (event) => {
    event.preventDefault();
    setValue(control, control.item.init);
  });
}

const statusIndicators = ["LED_STATUS", "CHECK_LED", "EFFECT_LED", "ON_BATT_LED", "BYPASS_LED", "LED_WHITE"];
const controlIndicators = {
  MOD_SWITCH: "LED_MOD",
  VIBE_BUTTON_CHORUS_0_VIBRATO_1: "LED_RED",
};

function setIndicatorValue(index, value) {
  const led = state.meters.get(Number(index));
  if (!led) return;
  const level = Math.max(0, Math.min(1, Number(value) || 0));
  led.classList.toggle("is-on", level > 0.5);
  led.style.setProperty("--led-level", String(level));
}

function setIndicatorByName(name, value) {
  const index = state.meterNames.get(name);
  if (index !== undefined) setIndicatorValue(index, value);
}

function sendPedalMessage(message) {
  if (state.node && state.nodePedalId === state.selected?.id) state.node.port.postMessage(message);
}

function updateSwitchIndicator() {
  const pedalSwitch = state.switchState;
  if (!pedalSwitch) return;
  const mode = pedalSwitch.modeIndex === undefined ? 0 : Number(state.controls.get(pedalSwitch.modeIndex));
  const active = mode === 2 ? false : mode === 1 ? pedalSwitch.pressed : pedalSwitch.latched;
  pedalSwitch.button.setAttribute("aria-pressed", String(active));
  for (const name of statusIndicators) setIndicatorByName(name, Number(active));
}

function setValue(control, value, send = true) {
  const numeric = clampControlValue(control, value);
  state.controls.set(Number(control.index), numeric);
  if (control.input) {
    if (control.kind !== "selector") control.input.value = String(numeric);
    if (control.kind === "knob" && control.visual) setKnobAngle(control.input, control.visual);
    if (control.kind === "rocker" && control.visual) setRockerPosition(control.input, control.visual);
    if (control.value) control.value.textContent = formatValue(control.item, numeric);
    updateControlVisual(control, numeric);
    if (control.input.matches?.("[aria-pressed]")) control.input.setAttribute("aria-pressed", numeric ? "true" : "false");
    if (control.input.matches?.("input[type=range]")) control.input.setAttribute("aria-valuetext", formatValue(control.item, numeric));
  }
  const indicator = controlIndicators[control.key];
  if (indicator) setIndicatorByName(indicator, numeric);
  if (control.key === "MODE_LATCH_0_UNLATCH_1_BYPASS_2") updateSwitchIndicator();
  if (send) sendPedalMessage({ type: "set", index: control.index, value: numeric });
}


function renderMeter(item) {
  const wrapper = document.createElement("div");
  wrapper.className = "led-group";
  const led = document.createElement("span");
  led.className = "led";
  led.dataset.index = item.index;
  const label = document.createElement("span");
  label.className = "led-label";
  label.textContent = cleanLabel(item.label).replace(/\s+LED$/i, "");
  wrapper.append(led, label);
  state.meters.set(Number(item.index), led);
  state.meterNames.set(item.shortname, Number(item.index));
  return wrapper;
}

function renderRocker(item, control, wrapper) {
  const rocker = document.createElement("div");
  rocker.className = "rocker-control";
  const visual = document.createElement("span");
  visual.className = "rocker-visual";
  const plate = document.createElement("span");
  plate.className = "rocker-plate";
  const ridge = document.createElement("span");
  ridge.className = "rocker-ridge";
  plate.append(ridge);
  visual.append(plate);
  const input = document.createElement("input");
  input.className = "rocker-input";
  input.type = "range";
  input.min = String(item.min);
  input.max = String(item.max);
  input.step = String(item.step);
  input.setAttribute("aria-label", cleanLabel(item.label));
  input.value = String(item.init);
  input.addEventListener("input", () => setValue(control, input.value));
  control.input = input;
  control.visual = visual;
  control.kind = "rocker";
  bindKnobDrag(input, rocker, control);
  rocker.append(visual, input);
  wrapper.append(rocker);
}

function makeControl(item) {
  const key = controlKey(item);
  const wrapper = document.createElement("div");
  wrapper.className = "control";
  wrapper.dataset.control = key;
  const label = document.createElement("label");
  label.className = "control-label";
  label.textContent = cleanLabel(item.label);
  wrapper.append(label);

  const value = document.createElement("span");
  value.className = "control-value";
  const control = { item, key, index: Number(item.index), input: null, visual: null, value, kind: "", buttons: [], options: [] };
  const options = optionLabels(item.label);
  control.options = options;

  if (key.startsWith("ROCKER_PEDAL")) {
    renderRocker(item, control, wrapper);
  } else if (item.type === "hslider" && options.length > 1 && Number(item.step) >= 1) {
    const selector = document.createElement("div");
    selector.className = "selector-input";
    selector.setAttribute("role", "group");
    selector.setAttribute("aria-label", cleanLabel(item.label));
    for (const option of options) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "selector-option";
      button.value = String(option.value);
      button.textContent = option.label;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => setValue(control, option.value));
      selector.append(button);
      control.buttons.push(button);
    }
    control.input = selector;
    control.kind = "selector";
    wrapper.append(selector);
  } else if (item.type === "checkbox") {
    const button = document.createElement("button");
    button.className = "toggle-input";
    button.type = "button";
    button.setAttribute("aria-pressed", Number(item.init) ? "true" : "false");
    button.setAttribute("aria-label", cleanLabel(item.label));
    button.addEventListener("click", () => setValue(control, state.controls.get(control.index) ? 0 : 1));
    control.input = button;
    control.kind = "toggle";
    wrapper.append(button);
  } else {
    const knobWrap = document.createElement("div");
    knobWrap.className = "knob-wrap";
    const ticks = document.createElement("span");
    ticks.className = "knob-ticks";
    ticks.setAttribute("aria-hidden", "true");
    const input = document.createElement("input");
    input.className = "knob-input";
    input.type = "range";
    input.min = String(item.min);
    input.max = String(item.max);
    input.step = String(item.step);
    input.value = String(item.init);
    input.setAttribute("aria-label", cleanLabel(item.label));
    const visual = document.createElement("span");
    visual.className = "knob-visual";
    input.addEventListener("input", () => setValue(control, input.value));
    control.input = input;
    control.visual = visual;
    control.kind = "knob";
    knobWrap.append(ticks, input, visual);
    bindKnobDrag(input, knobWrap, control);
    wrapper.append(knobWrap);
  }

  state.controls.set(control.index, Number(item.init ?? 0));
  setValue(control, item.init ?? 0, false);
  wrapper.append(value);
  return wrapper;
}

function orderControls(controls, skin) {
  const order = new Map((skin.order ?? []).map((key, index) => [key, index]));
  return [...controls].sort((a, b) => (order.get(controlKey(a)) ?? 1000) - (order.get(controlKey(b)) ?? 1000));
}

// Draw the enclosure once in the pedal's own coordinate system. Controls remain
// ordinary DOM inputs above the illustration, so the artwork never captures input.
const bossEnclosure = `
  <svg class="boss-artwork" viewBox="0 0 250 423" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="boss-edge" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#080d0f"/><stop offset=".045" stop-color="#789a9a"/>
        <stop offset=".10" stop-color="#122326"/><stop offset=".88" stop-color="#1d3133"/>
        <stop offset=".96" stop-color="#74918e"/><stop offset="1" stop-color="#081013"/>
      </linearGradient>
      <linearGradient id="boss-light" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#ffffff" stop-opacity=".26"/>
        <stop offset=".34" stop-color="#ffffff" stop-opacity=".05"/>
        <stop offset="1" stop-color="#000000" stop-opacity=".29"/>
      </linearGradient>
      <linearGradient id="boss-seam" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#ffffff" stop-opacity=".42"/>
        <stop offset=".42" stop-color="#091619" stop-opacity=".72"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity=".14"/>
      </linearGradient>
    </defs>
    <path d="M5 146h14v24H5q-5-2-5-7v-10q0-5 5-7Zm226 0h14q5 2 5 7v10q0 5-5 7h-14Z" fill="#18282a"/>
    <path d="M0 150h7v16H0Zm243 0h7v16h-7Z" fill="#858b89"/>
    <path d="M2 153h5v10H2Zm241 0h5v10h-5Z" fill="#333b3a"/>
    <rect x="7" y="0" width="236" height="423" rx="17" fill="url(#boss-edge)"/>
    <rect class="boss-paint" x="11" y="1" width="228" height="419" rx="13"/>
    <rect x="11" y="1" width="228" height="419" rx="13" fill="url(#boss-light)"/>
    <path d="M12 143V15Q12 2 26 2h198q14 0 14 13v128Z" class="boss-paint"/>
    <path d="M12 143V15Q12 2 26 2h198q14 0 14 13v128Z" fill="url(#boss-light)" opacity=".45"/>
    <path d="M13 142h224v6H13Z" fill="url(#boss-seam)"/>
    <path d="M18 148h214" stroke="#071719" stroke-opacity=".55" stroke-width="1"/>
    <path d="M13 416h224" stroke="#071719" stroke-opacity=".8" stroke-width="2"/>
    <path d="M24 2h202" stroke="#ffffff" stroke-opacity=".26" stroke-linecap="round"/>
    <path d="M14 17v386m222-386v386" stroke="#ffffff" stroke-opacity=".12"/>
    <rect x="19" y="264" width="212" height="148" rx="5" fill="#0b1113"/>
    <rect x="20" y="265" width="210" height="146" rx="4" fill="none" stroke="#ffffff" stroke-opacity=".25"/>
    <path d="M28 263h194" stroke="#ffffff" stroke-opacity=".14"/>
  </svg>`;

function renderPedal(pedal, metadata) {
  const skin = skinFor(pedal);
  const isBoss = skin.className.startsWith("skin-boss-");
  if (state.node) state.node.port.onmessage = null;
  state.controls.clear();
  state.meters.clear();
  state.meterNames.clear();
  state.switchState = null;

  const shell = document.createElement("article");
  shell.className = `pedal-shell ${skin.className}${isBoss ? " boss-pedal" : ""}`;
  shell.dataset.pedal = pedal.id;
  shell.style.setProperty("--pedal-accent", skin.accent);
  shell.style.setProperty("--pedal-body", skin.body);

  const face = document.createElement("div");
  if (isBoss) face.insertAdjacentHTML("afterbegin", bossEnclosure);
  face.className = "pedal-face";
  for (const position of ["top-left", "top-right", "bottom-left", "bottom-right"]) {
    const screw = document.createElement("span");
    screw.className = `pedal-screw pedal-screw-${position}`;
    screw.setAttribute("aria-hidden", "true");
    face.append(screw);
  }
  const top = document.createElement("header");
  top.className = "pedal-top";
  const brand = document.createElement("div"); brand.className = "pedal-brand"; brand.textContent = skin.logo;
  const name = document.createElement("div"); name.className = "pedal-name"; name.textContent = skin.title;
  const model = document.createElement("div"); model.className = "pedal-model"; model.textContent = skin.model;
  top.append(brand, name, model);

  const leaves = flattenUI(metadata.ui);
  const meters = leaves.filter((item) => item.type === "hbargraph" || item.type === "vbargraph");
  if (meters.length) {
    const meterStrip = document.createElement("div");
    meterStrip.className = "meter-strip";
    meters.forEach((item) => meterStrip.append(renderMeter(item)));
    top.append(meterStrip);
  }

  const controls = leaves.filter((item) => ["hslider", "vslider", "nentry", "checkbox"].includes(item.type));
  const serviceKeys = new Set(skin.serviceControls ?? []);
  const physicalControls = orderControls(controls.filter((item) => !serviceKeys.has(controlKey(item))), skin);
  const serviceControls = orderControls(controls.filter((item) => serviceKeys.has(controlKey(item))), skin);
  const controlsPanel = document.createElement("div");
  controlsPanel.className = "pedal-controls";
  physicalControls.forEach((item) => controlsPanel.append(makeControl(item)));

  const mark = document.createElement("div");
  mark.className = "pedal-mark";
  if (isBoss) {
    mark.replaceChildren(
      Object.assign(document.createElement("span"), { className: "boss-title", textContent: skin.title }),
      Object.assign(document.createElement("span"), { className: "boss-model", textContent: skin.model }),
    );
  } else mark.textContent = skin.mark;
  mark.setAttribute("aria-label", `${skin.title} ${skin.model ?? ""}`.trim());

  const jacks = document.createElement("div");
  jacks.className = "pedal-jacks";
  const [outputLabel, inputLabel] = skin.jackLabels ?? (isBoss ? ["← OUTPUT", "INPUT ←"] : ["← OUTPUT", "INPUT →"]);
  jacks.append(
    Object.assign(document.createElement("span"), { textContent: outputLabel }),
    Object.assign(document.createElement("span"), { textContent: inputLabel }),
  );

  const bottom = document.createElement("div");
  bottom.className = "pedal-bottom";
  const footswitch = leaves.find((item) => item.type === "button");
  if (footswitch) {
    const button = document.createElement("button");
    button.className = "footswitch";
    button.type = "button";
    button.textContent = skin.footswitchText;
    button.setAttribute("aria-label", cleanLabel(footswitch.label));
    const modeControl = physicalControls.find((item) => controlKey(item) === "MODE_LATCH_0_UNLATCH_1_BYPASS_2");
    const pedalSwitch = {
      index: Number(footswitch.index),
      modeIndex: modeControl ? Number(modeControl.index) : undefined,
      latched: false,
      pressed: false,
      button,
    };
    state.switchState = pedalSwitch;
    updateSwitchIndicator();

    const isMomentary = () => pedalSwitch.modeIndex !== undefined && Number(state.controls.get(pedalSwitch.modeIndex)) === 1;
    const setMomentaryPressed = (pressed) => {
      if (state.switchState !== pedalSwitch || pedalSwitch.pressed === pressed) return;
      pedalSwitch.pressed = pressed;
      if (pressed) pedalSwitch.latched = !pedalSwitch.latched;
      sendPedalMessage({ type: "set", index: pedalSwitch.index, value: Number(pressed) });
      updateSwitchIndicator();
    };
    let suppressKeyboardClick = false;
    button.addEventListener("pointerdown", (event) => {
      if (isMomentary() && (event.button === 0 || event.pointerType === "touch")) setMomentaryPressed(true);
    });
    button.addEventListener("pointerup", () => setMomentaryPressed(false));
    button.addEventListener("pointercancel", () => setMomentaryPressed(false));
    button.addEventListener("pointerleave", () => setMomentaryPressed(false));
    button.addEventListener("keydown", (event) => {
      if (isMomentary() && !event.repeat && (event.key === " " || event.key === "Enter")) {
        suppressKeyboardClick = true;
        setMomentaryPressed(true);
      }
    });
    button.addEventListener("keyup", (event) => {
      if (event.key === " " || event.key === "Enter") setMomentaryPressed(false);
    });
    button.addEventListener("blur", () => setMomentaryPressed(false));
    button.addEventListener("click", (event) => {
      if (state.switchState !== pedalSwitch) return;
      if (isMomentary()) {
        if (event.detail === 0 && !suppressKeyboardClick) {
          setMomentaryPressed(true);
          window.setTimeout(() => setMomentaryPressed(false), 120);
        }
        suppressKeyboardClick = false;
        return;
      }
      pedalSwitch.latched = !pedalSwitch.latched;
      sendPedalMessage({ type: "pulse", index: pedalSwitch.index });
      updateSwitchIndicator();
      button.classList.add("is-active");
      window.setTimeout(() => button.classList.remove("is-active"), 180);
    });
    bottom.append(button);
  } else {
    const label = document.createElement("span");
    label.className = "no-switch";
    label.textContent = "No external bypass switch";
    bottom.append(label);
  }

  face.append(top, controlsPanel, mark, jacks, bottom);
  shell.append(face);

  if (serviceControls.length) {
    const details = document.createElement("details");
    details.className = "service-controls";
    const summary = document.createElement("summary"); summary.textContent = "DSP service trims";
    const serviceGrid = document.createElement("div"); serviceGrid.className = "service-grid";
    serviceControls.forEach((item) => serviceGrid.append(makeControl(item)));
    details.append(summary, serviceGrid);
    shell.append(details);
  }
  els.stage.replaceChildren(shell);
}

function renderNav() {
  els.count.textContent = String(state.catalog.length);
  els.nav.replaceChildren();
  for (const pedal of state.catalog) {
    const skin = skinFor(pedal);
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.id = pedal.id;
    button.style.setProperty("--pedal-accent", skin.accent);
    button.setAttribute("aria-current", pedal.id === state.selected?.id ? "true" : "false");
    const brand = document.createElement("span"); brand.className = "nav-brand"; brand.textContent = pedal.brand;
    const name = document.createElement("span"); name.className = "nav-name"; name.textContent = pedal.name;
    button.append(brand, name);
    button.addEventListener("click", () => selectPedal(pedal));
    els.nav.append(button);
  }
}

async function selectPedal(pedal) {
  state.selected = pedal;
  renderNav();
  els.stage.replaceChildren(Object.assign(document.createElement("div"), { className: "loading-card", textContent: "Loading Faust DSP…" }));
  try {
    let metadata = state.metadata.get(pedal.id);
    if (!metadata) {
      const response = await fetch(pedal.json);
      if (!response.ok) throw new Error(`Could not load ${pedal.json}`);
      metadata = await response.json();
      state.metadata.set(pedal.id, metadata);
    }
    if (state.selected !== pedal) return;
    renderPedal(pedal, metadata);
    if (state.audioContext) await connectPedal(pedal);
  } catch (error) {
    if (state.selected !== pedal) return;
    const card = document.createElement("div"); card.className = "error-card"; card.textContent = error instanceof Error ? error.message : String(error); els.stage.replaceChildren(card);
  }
}

function handleNodeMessage({ data }) {
  if (!data) return;
  if (data.type === "meters") {
    for (const { index, value } of data.values) setIndicatorValue(index, value);
  } else if (data.type === "error") {
    setAudioStatus(`DSP error: ${data.message}`, false);
  }
}

async function connectPedal(pedal) {
  const context = state.audioContext;
  const source = state.source;
  if (!context || !source) return;
  const [wasmResponse, jsonResponse] = await Promise.all([fetch(pedal.wasm), fetch(pedal.json)]);
  if (!wasmResponse.ok || !jsonResponse.ok) throw new Error(`Could not load Faust assets for ${pedal.id}`);
  const [wasmBytes, metadata] = await Promise.all([wasmResponse.arrayBuffer(), jsonResponse.json()]);
  if (state.selected !== pedal || state.audioContext !== context || state.source !== source) return;
  if (state.node) {
    state.node.port.onmessage = null;
    state.source.disconnect(state.node);
    state.node.disconnect();
  }
  const node = new AudioWorkletNode(state.audioContext, "faust-pedal", {
    numberOfInputs: 1,
    numberOfOutputs: 1,
    outputChannelCount: [1],
  });
  node.port.onmessage = (event) => {
    if (state.node === node) handleNodeMessage(event);
  };
  state.node = node;
  state.nodePedalId = pedal.id;
  state.source.connect(node);
  node.connect(state.audioContext.destination);
  node.port.postMessage({ type: "load", wasmBytes, metadata }, [wasmBytes]);
  for (const [index, value] of state.controls) node.port.postMessage({ type: "set", index, value });
  if (state.switchState?.pressed) {
    node.port.postMessage({ type: "set", index: state.switchState.index, value: 1 });
  } else if (state.switchState?.latched) {
    node.port.postMessage({ type: "pulse", index: state.switchState.index });
  }
}

function setAudioStatus(label, live) {
  els.audioStatusLabel.textContent = label;
  els.audioStatus.classList.toggle("is-live", live);
}

async function startAudio() {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error("This browser does not expose microphone input");
  state.stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    video: false,
  });
  state.audioContext = new AudioContext();
  await state.audioContext.audioWorklet.addModule("audio-worklet.js");
  state.source = state.audioContext.createMediaStreamSource(state.stream);
  await connectPedal(state.selected);
  await state.audioContext.resume();
  setAudioStatus("Live microphone", true);
  els.toggle.textContent = "Stop audio";
}

function stopAudio() {
  if (state.node) { state.node.disconnect(); state.node = null; state.nodePedalId = null; }
  if (state.source) { state.source.disconnect(); state.source = null; }
  state.stream?.getTracks().forEach((track) => track.stop());
  state.stream = null;
  state.audioContext?.close();
  state.audioContext = null;
  setIndicatorByName("LEVEL_LED", 0);
  setAudioStatus("Audio stopped", false);
  els.toggle.textContent = "Start audio";
}

els.toggle.addEventListener("click", async () => {
  els.toggle.disabled = true;
  try {
    if (state.audioContext) stopAudio();
    else await startAudio();
  } catch (error) {
    stopAudio();
    setAudioStatus(error instanceof Error ? error.message : String(error), false);
  } finally {
    els.toggle.disabled = false;
  }
});

try {
  const response = await fetch("pedals.json");
  if (!response.ok) throw new Error("Could not load pedal catalog");
  state.catalog = (await response.json()).pedals;
  renderNav();
  await selectPedal(state.catalog[0]);
} catch (error) {
  els.stage.replaceChildren(Object.assign(document.createElement("div"), { className: "error-card", textContent: error instanceof Error ? error.message : String(error) }));
}
