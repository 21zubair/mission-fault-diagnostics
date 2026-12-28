# Pull test

The simplest test of a material: pull a rod until it breaks. The curve tells you how stiff, how strong and how tough it is.

[lab:tensile]

## Read the curve

- **Steep start** = stiff. The slope is the modulus $E$. Until the yield point the rod springs back.
- **Yield point** $R_p$ = from here on it stays longer.
- **Highest point** $R_m$ = strength.
- **Length of the curve** = toughness. A long curve bends and warns; a short one breaks suddenly.

> **Solved example.** A titanium rod ($E=114$ GPa, yield 880 MPa) of 1 m length is loaded with 400 MPa. Stretch: $\varepsilon=\sigma/E=400/114{,}000=0.0035$, so $3.5$ mm. It springs back, because 400 is below 880. Safety against yielding: $880/400=2.2$.

> **Solved example.** The same load on steel ($E=210$ GPa): $400/210{,}000\cdot1000=1.9$ mm. Steel is stiffer. But for the same **weight** the titanium rod may have a 1.8 times larger cross-section, and then it stretches $3.5/1.8=2.0$ mm: about the same.

## What the pull test does not tell

- how many load cycles the part survives: [fatigue](#physics-strength)
- how it behaves for years at high temperature: creep
- how fast a crack grows: fracture toughness
- what sea water, hydrogen or hot gas do to it
