// Functional DSP model of the MXR Micro Amp M133 described in PEDALS.md.
// The source table does not specify component values, so this models the
// documented control and bypass behavior rather than an undocumented clone.
import("stdfaust.lib");

declare name "MXR Micro Amp M133";
declare version "1.0";

gain_db = hslider("GAIN [unit:dB]", 0, 0, 26, 0.1);
footswitch = ba.toggle(button("FOOTSWITCH"));
status_led = footswitch : hbargraph("LED/STATUS", 0, 1);

effect(x) = x * pow(10.0, gain_db / 20.0);

// Hardwire bypass: the input is returned unchanged while the effect is off.
process = _ : ba.bypass1(1 - status_led, effect);
