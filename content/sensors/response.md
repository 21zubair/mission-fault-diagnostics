# How fast a sensor follows

No sensor is instantly there. A thermocouple needs seconds, an accelerometer some microseconds. Whoever ignores this measures the sensor and not the machine.

[lab:response]

## Slow followers: first order

Temperature sensors, pressure sensors behind a thin pipe and low-pass filters follow like a cup that fills:

$$ \tau\,\dot y+y=x,\qquad y(t)=1-e^{-t/\tau},\qquad |H(f)|=\frac1{\sqrt{1+(f/f_c)^2}},\qquad f_c=\frac1{2\pi\tau} $$

> **Worked example.** A thermocouple with $\tau=2$ s sits in a bearing that jumps from 60 to 100 °C. After 2 s it shows $60+40\cdot0.632=85$ °C, after 10 s $60+40\cdot0.993=99.7$ °C.

## A mass on a spring: second order

Accelerometers, microphones and force sensors are small oscillators:

$$ \ddot y+2\zeta\omega_0\dot y+\omega_0^2y=\omega_0^2x,\qquad |H(f)|=\frac1{\sqrt{\left(1-r^2\right)^2+(2\zeta r)^2}},\quad r=\frac f{f_0} $$

With almost no damping the reading is too high by 4 % at a fifth of the resonance, and by 12 % at a third. This is where the rule "use it up to a third of the resonance" comes from.

> **Worked example.** Resonance 30 kHz, allowed error 5 %. From $1/(1-r^2)=1.05$ follows $r=0.218$: good up to 6.5 kHz. Look at the lab: set damping to 0.05, own frequency to 30 kHz.

## Blind for slow changes: high pass

A piezo crystal loses its charge through the resistance around it. With $\tau=RC$:

$$ |H(f)|=\frac{f/f_c}{\sqrt{1+(f/f_c)^2}} $$

At its lower limit of 0.5 Hz (3 dB) an accelerometer already shows 29 % too little. A wind turbine shaft with 0.3 Hz needs a [MEMS sensor](#sensors-vibration), which works down to zero.

## Delay

The wave comes out later than it went in, by $\Delta t=\varphi/(360^\circ f)$. This does not matter for one sensor. It matters when you compare two: orbits, balancing, [Granger causality](#features-multivariate), sensor fusion. Use the same type and the same filters for all channels.

## Resonance as a friend

Shock pulse and acoustic emission sensors are used exactly **at** their resonance. The hit of a tiny crack makes them ring loudly. The height is no longer a true acceleration, but it is a sensitive alarm.
