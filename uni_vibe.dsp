// Functional DSP model of the MXR Uni-Vibe M68 described in PEDALS.md.
import("stdfaust.lib");

declare name "MXR Uni-Vibe M68";
declare version "1.0";

speed = hslider("SPEED [unit:Hz]", 1.5, 0.1, 12, 0.01);
depth = hslider("DEPTH", 0.7, 0, 1, 0.001);
level = hslider("LEVEL", 1, 0, 2, 0.001);
vibrato_mode = checkbox("VIBE BUTTON (CHORUS=0, VIBRATO=1)");
footswitch = ba.toggle(button("FOOTSWITCH"));
white_led = footswitch : hbargraph("LED/WHITE", 0, 1);
red_led = vibrato_mode : hbargraph("LED/RED", 0, 1);

lfo = os.lf_triangle(speed);
modulated(x) = x : de.fdelay(4096, 256 + 192 * depth * (lfo + 1));
chorus(x) = 0.5 * x + 0.5 * modulated(x);
vibrato(x) = modulated(x);

effect(x) = ba.if(red_led, vibrato(x), chorus(x)) * level;
process = _ : ba.bypass1(1 - white_led, effect);
