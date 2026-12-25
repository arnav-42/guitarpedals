// Functional DSP model of the original BOSS CE-2 Chorus described in PEDALS.md.
import("stdfaust.lib");

declare name "BOSS CE-2 Chorus (original)";
declare version "1.0";

rate = hslider("RATE [unit:Hz]", 1.2, 0.1, 10, 0.01);
depth = hslider("DEPTH", 0.6, 0, 1, 0.001);
footswitch = ba.toggle(button("PEDAL SWITCH"));
status_led = footswitch : hbargraph("CHECK LED", 0, 1);

lfo = os.lf_triangle(rate);
modulated_delay = 256 + 192 * depth * (lfo + 1);

// The CE-2 has a fixed dry/wet chorus mix; DEPTH controls delay excursion.
effect(x) = 0.5 * x + 0.5 * (x : de.fdelay(4096, modulated_delay));

process = _ : ba.bypass1(1 - status_led, effect);
