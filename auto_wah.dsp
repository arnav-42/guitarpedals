// Functional DSP model of the original Musitronics Mu-Tron III described in PEDALS.md.
// The documented effect-out path is a flat preamp, not true bypass.
import("stdfaust.lib");

declare name "Musitronics Mu-Tron III Auto-Wah (original)";
declare version "1.0";

gain = hslider("GAIN", 0.7, 0, 2, 0.001);
peak = hslider("PEAK", 0.65, 0, 1, 0.001);
mode = hslider("MODE (LP=0, BP=1, HP=2)", 1, 0, 2, 1);
range_high = checkbox("RANGE (LOW=0, HIGH=1)");
drive_down = checkbox("DRIVE (UP=0, DOWN=1)");
power = hslider("POWER (OFF=0, ON=1, PS-1=2)", 1, 0, 2, 1);
footswitch = ba.toggle(button("FOOT SWITCH"));
powered = power > 0.5;
effect_on = footswitch * powered;

input_level(x) = x * gain;
envelope(x) = input_level(x) : an.amp_follower(0.03);

auto_filter(x) = ba.if(mode < 0.5,
    input_level(x) : fi.resonlp(cutoff, q, 1),
    ba.if(mode < 1.5,
        input_level(x) : fi.resonbp(cutoff, q, 1),
        input_level(x) : fi.resonhp(cutoff, q, 1)))
with {
    env = min(1, max(0, envelope(x)));
    sweep = ba.if(drive_down, 1 - env, env);
    low_cutoff = 180 + 1050 * sweep;
    high_cutoff = 350 + 3200 * sweep;
    cutoff = ba.if(range_high, high_cutoff, low_cutoff);
    q = 1 + 18 * peak;
};

effect(x) = ba.if(effect_on, auto_filter(x), input_level(x));

// No external status LED is added: the original manual documents none.
process = _ : effect;
