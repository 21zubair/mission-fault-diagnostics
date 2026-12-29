# Quantum

Two sides meet here. **Diagnosis for quantum machines:** they drift so fast that they test themselves all day. **Quantum sensors for diagnosis:** the same sensitivity is used to look into other machines.

[lab:plantfam kind=quant]

## How long does the state live?

[lab:qubit]

You excite a qubit, wait, and look. The answer is only 0 or 1. The share over many repeats follows $P=e^{-t/T_1}$. If $T_1$ becomes shorter from one day to the next, something in the material has changed.

## Faults of a quantum computer

| Fault | Sign | What is done |
|---|---|---|
| Lifetime falls | $T_1$ shorter, errors grow with waiting | move the qubit to another frequency, warm and cool |
| Frequency jumps | pulses miss their target | find the frequency again |
| Reading gets worse | the clouds for 0 and 1 overlap | tune the amplifier |
| Neighbours disturb | errors come in pairs | change the order of the steps |
| Cooling weakens | plates get warmer | service the pulse tube cooler, look for leaks |

Since 2024 a network that is related to language models reads the checks of a quantum computer and finds its errors better than earlier methods. See [real results](#platform-results).

## A diamond as a sensor

A single wrong atom in a diamond glows a little less at one microwave frequency. A magnetic field of one microtesla moves this frequency by 28 kHz. In the laboratory such a sensor saw a defect in a small battery [from outside](https://arxiv.org/abs/2102.11014).

## And quantum computers for fault diagnosis?

There are first experiments with small networks. Today they show no advantage over an ordinary computer in this field that we know of. More under [quantum methods](#ai-quantum).

## New papers

[lab:newplants kind=quant]

More: [new research of all families](#plants-new).
