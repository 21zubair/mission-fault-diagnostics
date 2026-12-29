# 2. Unbalance

The most frequent fault of all, and the simplest: the centre of mass is not on the axis.

[lab:concept kind=rotating-unbalance]

## The idea

A heavy spot of mass $m$ at radius $r$ pulls outwards with

$$ F=m\,r\,\omega^2 $$

The force turns with the shaft. A sensor on the housing feels it once per turn: **one clean line at 1×**. Because of $\omega^2$ it becomes four times larger at twice the speed.

Where does it come from? Dirt on a fan, a lost blade, wear, a bent shaft, heat on one side, a wrong key.

## Balancing

You cannot see the heavy spot, but you can ask the machine:

1. Measure amplitude and angle of the vibration: arrow $V$.
2. Put a known trial weight at a known angle, run again: arrow $W$.
3. The difference $E=W-V$ is what the trial weight does alone.
4. Turn and scale the weight so that its effect is exactly $-V$.

This is the *influence coefficient method*. For a thin disc one plane is enough. Long rotors need two or more.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=rotating-unbalance]

## Is it really unbalance?

| It looks like 1× as well | How to tell |
|---|---|
| Loose foot | strongly different at each foot, many multiples |
| Bent shaft | strong along the shaft |
| Resonance | large change with a small change of speed |

ISO 21940 gives the allowed rest: grade G 6.3 for normal fans and pumps, G 2.5 for turbines and machine tools. The number is the speed of the centre of mass in mm/s.

## Check yourself

[lab:ask kind=rotating-unbalance]

Go deeper: [unbalance, solved](#physics-rotation), [rotors](#machines-rotor).
