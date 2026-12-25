// Functional DSP model of the Moog Moogerfooger MF-102 Ring Modulator described in PEDALS.md.
// Inputs: audio input, carrier input. Outputs: audio output, LFO OUT, CARRIER OUT.
import("stdfaust.lib");

declare name "Moog Moogerfooger MF-102 Ring Modulator";
declare version "1.0";

lfo_amount = hslider("LFO AMOUNT", 0.5, 0, 1, 0.001);
rate = hslider("RATE [unit:Hz]", 2, 0.1, 25, 0.01);
wave = hslider("SQUARE-SINE", 1, 0, 1, 0.001);
drive = hslider("DRIVE", 1, 0.1, 10, 0.001);
mix = hslider("MIX", 0.5, 0, 1, 0.001);
frequency = hslider("FREQUENCY [unit:Hz]", 220, 0, 1000, 0.1);
range_high = checkbox("LO-HI (LOW=0, HIGH=1)");
carrier_external = checkbox("CARRIER IN (EXTERNAL=1)");
footswitch = ba.toggle(button("ON/BYPASS FOOTSWITCH"));
status_led = footswitch : hbargraph("BYPASS LED", 0, 1);

triangle = os.lf_triangle(rate);
sine = os.oscsin(rate);
square = os.lf_squarewave(rate);
lfo = (1 - wave) * square + wave * sine;
carrier_frequency = ba.if(range_high, frequency * 4, frequency);
selected_carrier(audio_carrier) = ba.if(carrier_external, audio_carrier,
    os.oscsin(carrier_frequency + 0.5 * lfo_amount * carrier_frequency * lfo));

ring(audio, external) = dry_audio * (1 - mix) + ring_signal * mix
with {
    meter = min(1, abs(audio)) : hbargraph("LEVEL LED", 0, 1);
    dry_audio = audio + 0 * meter;
    carrier = selected_carrier(external);
    ring_signal = audio * drive : ma.tanh : *(carrier);
};

// The auxiliary outputs correspond to the documented MF-102 control outputs.
process(audio, external) = ba.if(status_led, ring(audio, external), audio),
    1.5 * lfo,
    1.25 * selected_carrier(external);
