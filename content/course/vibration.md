# 4. Vibration

Everything that has mass and stiffness can swing. This chapter is the door to machine diagnosis: whoever understands one mass on one spring understands half of all vibration problems.

[lab:concept kind=course-vibration]

## The idea

Pull a mass on a spring and let go. The spring pulls it back, the mass overshoots, and so on. In one line:

$$ m\ddot x+c\dot x+kx=F(t) $$

Read it as a sentence: *mass times acceleration, plus damping, plus spring force, equals the force from outside.* Without a force from outside it swings with its **natural frequency**

$$ f_0=\frac{1}{2\pi}\sqrt{\frac{k}{m}} $$

Stiffer means faster, heavier means slower. The **damping** $\zeta=c/2\sqrt{km}$ says how fast the swinging dies: 0.5 to 2% in a steel structure, 5 to 10% on rubber feet.

## Two kinds of swinging

| | Free | Forced |
|---|---|---|
| Who sets the rhythm? | the thing itself | the force |
| Example | a bell after one hit | a fan with a heavy spot |
| In our machine | the housing after a ball hits a pit | unbalance at 24.5 Hz |

This table is worth learning by heart. A bearing fault makes **free** vibration, again and again: short hits, each followed by ringing. Unbalance makes **forced** vibration, one steady wave. That is why they need different methods, chapters [7](#course-spectrum) and [8](#course-envelope).

## Resonance

If the force comes with just the natural frequency, each push arrives at the right moment, like a push on a swing. The movement grows until the damping stops it, at $1/2\zeta$ times the static value. With 2% damping that is **25 times**.

| Force | Ruled by | What the mass does |
|---|---|---|
| slow, $f\ll f_0$ | stiffness | follows |
| $f\approx f_0$ | damping | swings widely |
| fast, $f\gg f_0$ | mass | hardly moves |

The last row is used on purpose: soft feet put $f_0$ far below the machine speed, and the floor stays calm.

## Displacement, velocity, acceleration

The same vibration can be told in three ways. Each step multiplies by $2\pi f$, so high frequencies count more. Displacement (µm) shows slow movement of shafts. **Velocity (mm/s)** weighs most machine faults fairly, so the standards use it. Acceleration (m/s² or g) shows the fast hits of bearings and gears.

## Worked example: the knock test

[lab:solved kind=course-vibration]

## In practice

Hit the machine that stands still with a rubber hammer and record it. The distance of the peaks gives the natural frequency, their shrinking the damping. If this frequency lies within about 20% of the speed or of a mesh frequency, you have found the cause of many "mysterious" vibrations.

## Check yourself

[lab:ask kind=course-vibration]

Go deeper: [vibration, interactive](#engineering-mechanics), [critical speed of a shaft](#course-critical).
