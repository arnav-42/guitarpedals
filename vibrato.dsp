// Functional DSP model of the original BOSS VB-2 Vibrato described in PEDALS.md.
import("stdfaust.lib");

declare name "BOSS VB-2 Vibrato (original)";
declare version "1.0";

rate = hslider("RATE [unit:Hz]", 4, 0.1, 15, 0.01);
depth = hslider("DEPTH", 0.7, 0, 1, 0.001);
rise_time = hslider("RISE TIME [unit:s]", 0.1, 0, 2, 0.001);
mode = hslider("MODE (LATCH=0, UNLATCH=1, BYPASS=2)", 0, 0, 2, 1);
press = button("PEDAL SWITCH");
latch = ba.toggle(press);
mode_active = ba.if(mode < 0.5, latch, ba.if(mode < 1.5, press, 0));
status_led = mode_active : hbargraph("CHECK LED", 0, 1);

// The VB-2 varies a short delay line.  The smoothed gate models the documented
// rise time without changing the selected operating mode.
rise_gate = status_led : si.smooth(ba.tau2pole(max(0.001, rise_time)));
lfo = os.lf_triangle(rate);
delay_samples = 512 + 256 * depth * rise_gate * lfo;

effect(x) = x : de.fdelay(4096, delay_samples);

process = _ : ba.bypass1(1 - status_led, effect);
