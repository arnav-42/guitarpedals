// Functional DSP model of the EHX Deluxe Electric Mistress XO described in PEDALS.md.
// Output 1 is FLANGED OUT; output 2 is DRY OUT.
import("stdfaust.lib");

declare name "Electro-Harmonix Deluxe Electric Mistress XO";
declare version "1.0";

rate = hslider("RATE [unit:Hz]", 0.5, 0.05, 10, 0.001);
range = hslider("RANGE", 0.5, 0, 1, 0.001);
color = hslider("COLOR", 0.35, 0, 0.98, 0.001);
filter_matrix = checkbox("FILTER MATRIX SWITCH");
footswitch = ba.toggle(button("FOOTSWITCH"));
status_led = footswitch : hbargraph("EFFECT LED", 0, 1);

sweep = ba.if(filter_matrix, 0.5, 0.5 + 0.5 * os.lf_triangle(rate));
delay_samples = 1 + 256 * range + 768 * sweep;

effect(x) = x : pf.flanger_mono(4096, delay_samples, 1, color, 0);
flanged_out = ba.bypass1(1 - status_led, effect);

// FILTER MATRIX freezes the delay at the midpoint, so RATE has no effect there.
process = _ <: (flanged_out, _);
