// Functional DSP model of the BOSS OC-2 Octave effect described in PEDALS.md.
// The original analog pitch divider is not specified by PEDALS.md; the two
// octave voices use a windowed digital pitch shifter with the same controls.
import("stdfaust.lib");

declare name "BOSS OC-2 Octave Down";
declare version "1.0";

direct_level = hslider("DIRECT LEVEL", 1, 0, 1, 0.001);
octave_1 = hslider("OCT 1", 0.5, 0, 1, 0.001);
octave_2 = hslider("OCT 2", 0.25, 0, 1, 0.001);
footswitch = ba.toggle(button("PEDAL SWITCH"));
status_led = footswitch : hbargraph("CHECK LED", 0, 1);

down_one(x) = x : ef.transpose_windowed(2, 2048, -12);
down_two(x) = x : ef.transpose_windowed(2, 2048, -24);
effect(x) = direct_level * x + octave_1 * down_one(x) + octave_2 * down_two(x);

process = _ : ba.bypass1(1 - status_led, effect);
