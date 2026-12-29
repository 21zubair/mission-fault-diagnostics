# 11. Unbalance

The most frequent fault of all, and the simplest: the centre of mass is not on the axis. Whoever can balance a fan has understood phase, and with it the key to many other faults.

[lab:concept kind=course-unbalance]

## The idea

A heavy spot of mass $m$ at radius $r$ pulls outwards with

$$ F=m\,r\,\omega^2 $$

The force turns with the shaft. A sensor on the housing feels it once per turn: **one clean line at 1×**. Because of $\omega^2$ it is four times larger at twice the speed.

Where does it come from? Dirt on the blades, a lost weight, wear, a bent shaft, heat on one side, a wrong key.

## On our machine

Ten grams of dirt on a fan blade, 40 cm from the axis: $\omega=50.5$ rad/s, so $F=0.01\cdot0.4\cdot50.5^2=10$ N. That is not much, but it comes 700,000 times a day, always on the same bearings. In the spectrum the line at **8.04 Hz** grows. If the line at 24.5 Hz grew instead, the heavy spot would sit on the motor side.

## Balancing

You cannot see the heavy spot, but you can ask the machine:

1. Measure size and angle of the vibration against a mark on the shaft: arrow $V$.
2. Put a known trial weight at a known angle, run again: arrow $W$.
3. The difference $E=W-V$ is what the trial weight does alone.
4. Turn and scale the weight so that its effect is exactly $-V$.

This is the *influence coefficient method*. For a thin disc one plane is enough. Long rotors need two or more.

## Worked example

[lab:solved kind=course-unbalance]

## Is it really unbalance?

| It looks like 1× as well | How to tell |
|---|---|
| Loose foot | strongly different at each foot, many multiples |
| Bent shaft | strong along the shaft |
| Resonance | large change with a small change of speed |
| Misalignment | 2× is strong too, and the two sides of the coupling move against each other |

A useful test: measure upright and sideways at the same bearing. Real unbalance pushes round, so the two waves have about the same height and lie **90° apart**.

## Try it

[lab:rotor]

## In practice

Clean the fan before you balance it. Many balancing jobs end there. ISO 21940 gives the allowed rest: grade G 6.3 for normal fans and pumps, G 2.5 for turbines and machine tools. The number is the speed of the centre of mass in mm/s.

## What research works on

[lab:newest kind=rotor]

## Check yourself

[lab:ask kind=course-unbalance]

Go deeper: [unbalance, solved](#physics-rotation), [rotors](#machines-rotor).
