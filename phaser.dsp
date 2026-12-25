// Functional DSP model of the MXR Phase 90 M101 described in PEDALS.md.
import("stdfaust.lib");

declare name "MXR Phase 90 M101";
declare version "1.0";

speed = hslider("SPEED [unit:Hz]", 1, 0.1, 10, 0.01);
footswitch = ba.toggle(button("FOOTSWITCH"));
status_led = footswitch : hbargraph("LED/STATUS", 0, 1);

phase90(x) = x : pf.phaser2_mono(4, 0, 80, 200, 1.6, 5000, speed, 0.8, 0.2, 0);

// True bypass: no dry/effect blend is introduced when the pedal is off.
process = _ : ba.bypass1(1 - status_led, phase90);
