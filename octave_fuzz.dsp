// Functional DSP model of the Behringer SF300 Super Fuzz described in PEDALS.md.
import("stdfaust.lib");

declare name "Behringer SF300 Super Fuzz";
declare version "1.0";

mode = hslider("MODE (FUZZ 1=0, FUZZ 2=1, BOOST=2)", 0, 0, 2, 1);
gain = hslider("GAIN", 0.6, 0, 1, 0.001);
level = hslider("LEVEL", 0.7, 0, 1, 0.001);
bass = hslider("BASS", 0, -1, 1, 0.001);
treble = hslider("TREBLE", 0, -1, 1, 0.001);
footswitch = ba.toggle(button("FOOTSWITCH"));
status_led = footswitch : hbargraph("ON/BATT LED", 0, 1);

bass_eq(x) = x + bass * 0.8 * (x : fi.lowpass(2, 180));
treble_eq(x) = x + treble * 0.8 * (x : fi.highpass(2, 2200));
tone(x) = x : bass_eq : treble_eq;

octave_up(x) = x : ef.transpose_windowed(2, 1024, 12);
fuzz1(x) = ma.tanh(x * (1 + 39 * gain));
fuzz2(x) = ma.tanh((0.65 * x + 0.35 * octave_up(x)) * (1 + 39 * gain));
boost(x) = x * (1 + 9 * gain);

selected(x) = ba.if(mode < 0.5, fuzz1(x), ba.if(mode < 1.5, fuzz2(x), boost(x)));
effect(x) = ba.if(mode > 1.5, tone(boost(x)), tone(selected(x)) * (0.4 + 1.6 * level));

process = _ : ba.bypass1(1 - status_led, effect);
