// Functional DSP model of the BOSS TR-2 Tremolo described in PEDALS.md.
import("stdfaust.lib");

declare name "BOSS TR-2 Tremolo";
declare version "1.0";

wave = hslider("WAVE", 0, 0, 1, 0.001);
rate = hslider("RATE [unit:Hz]", 4, 0.1, 20, 0.01);
depth = hslider("DEPTH", 0.8, 0, 1, 0.001);
footswitch = ba.toggle(button("PEDAL SWITCH"));
status_led = footswitch : hbargraph("CHECK LED", 0, 1);

triangle = os.lf_triangle(rate);
square = os.lf_squarewave(rate);
lfo = (1 - wave) * triangle + wave * square;
modulation = (1 - depth) + depth * 0.5 * (lfo + 1);

effect(x) = x * modulation;

// The hardware uses buffered bypass; ba.bypass1 also clears the tremolo state
// while bypassed, which is the stable digital equivalent.
process = _ : ba.bypass1(1 - status_led, effect);
