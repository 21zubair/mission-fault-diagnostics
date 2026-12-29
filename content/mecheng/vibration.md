# 5. Vibration

Everything that has mass and stiffness can swing. This chapter is the door to all of machine diagnosis.

[lab:concept kind=mecheng-vibration]

## The idea

Mass, spring and damper give one equation:

$$ m\ddot x+c\dot x+kx=F(t) $$

Without force it swings with its **natural frequency** $f_0=\frac{1}{2\pi}\sqrt{k/m}$. The **damping** $\zeta=c/2\sqrt{km}$ says how fast the swinging dies. A steel structure has 0.5 to 2%, a machine on rubber feet 5 to 10%.

If a force shakes it with frequency $f$, three cases are possible:

| Force | Ruled by | The mass |
|---|---|---|
| slow, $f\ll f_0$ | stiffness | follows |
| $f\approx f_0$ | damping | swings widely: resonance |
| fast, $f\gg f_0$ | mass | hardly moves |

The third row is used on purpose: soft feet put the natural frequency far below the machine speed, and the floor stays calm.

## The knock test

Hit the machine that stands still with a hammer and record it. The distance of the peaks gives the frequency, their shrinking gives the damping. Two numbers in one minute.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=mecheng-vibration]

## Check yourself

[lab:ask kind=mecheng-vibration]

Go deeper: [vibration, interactive](#engineering-mechanics), [critical speed](#rotating-critical).
