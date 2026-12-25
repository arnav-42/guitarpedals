// Functional DSP model of the JHS 3 Series Bit Crusher described in PEDALS.md.
import("stdfaust.lib");

declare name "JHS 3 Series Bit Crusher";
declare version "1.0";

crush = hslider("CRUSH (24-bit -> 1-bit)", 0, 0, 1, 0.001);
sample_rate = hslider("SAMPLE RATE (32.768kHz -> 2.5Hz)", 0, 0, 1, 0.001);
filter = hslider("FILTER (CLOSED=0, OPEN=1)", 1, 0, 1, 0.001);
type = checkbox("TYPE TOGGLE (LP=0, MID HP/LP=1)");
footswitch = ba.toggle(button("FOOTSWITCH"));
status_led = footswitch : hbargraph("LED/STATUS", 0, 1);

bits = 24 - 23 * crush;
held_rate = 32768 * pow(2.5 / 32768, sample_rate);
cutoff = 150 + 18000 * filter;

lowpass_path(x) = x : fi.lowpass(2, cutoff);
mid_path(x) = x : fi.highpass(1, 500) : fi.lowpass(2, max(700, cutoff * 0.75));
filter_path(x) = ba.if(type, mid_path(x), lowpass_path(x));
effect(x) = x : ba.downSample(held_rate) : ba.bitcrusher(bits) : filter_path;

process = _ : ba.bypass1(1 - status_led, effect);
