// Functional DSP model of the MXR Carbon Copy M169 described in PEDALS.md.
import("stdfaust.lib");

declare name "MXR Carbon Copy M169 Analog Delay";
declare version "1.0";

delay_time = hslider("DELAY [unit:ms]", 350, 20, 600, 1);
regen = hslider("REGEN", 0.35, 0, 0.95, 0.001);
mix = hslider("MIX", 0.35, 0, 1, 0.001);
mod_on = checkbox("MOD SWITCH");
mod_rate = hslider("Internal RATE trim [unit:Hz]", 1.5, 0.1, 10, 0.01);
mod_width = hslider("Internal WIDTH trim", 0.25, 0, 1, 0.001);
footswitch = ba.toggle(button("FOOTSWITCH"));
status_led = footswitch : hbargraph("LED/STATUS", 0, 1);
mod_led = mod_on : hbargraph("LED/MOD", 0, 1);

modulation = ba.if(mod_led, mod_width * 10 * os.lf_triangle(mod_rate), 0);
delay_samples = max(1, delay_time * ma.SR / 1000 + modulation * ma.SR / 1000);

echo_loop = + ~ (de.fdelay(131072, delay_samples) : *(regen));
effect(x) = (1 - mix) * x + mix * (x : echo_loop);

process = _ : ba.bypass1(1 - status_led, effect);
