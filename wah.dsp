// Functional DSP model of the Dunlop Cry Baby Standard GCB95 described in PEDALS.md.
import("stdfaust.lib");

declare name "Dunlop Cry Baby Standard GCB95";
declare version "1.0";

rocker = hslider("ROCKER PEDAL (HEEL=0, TOE=1)", 0.5, 0, 1, 0.001);
toe_switch = ba.toggle(button("TOE SWITCH"));

// The standard GCB95 has no external status LED.
process = _ : ba.bypass1(1 - toe_switch, ve.crybaby(rocker));
