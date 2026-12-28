# All calculations

These are the calculations behind the manuals, 47 of them. Choose one, change the numbers, and read what the result means. Formulas are the usual textbook laws; each one leaves out details that a designer must add.

[lab:sums]

## Units that people mix up

| You have | You want | Do this |
|---|---|---|
| rpm | Hz | divide by 60 |
| Hz | rad/s | multiply by $2\pi$ |
| bar | Pa | multiply by 100,000 |
| kW and rpm | N m | $M=9550\,P/n$ |
| mm/s (peak) | mm/s (effective) of a pure sine | divide by $\sqrt2$ |
| g | m/s² | multiply by 9.81 |

> **Solved example.** An accelerometer shows 2 g peak at 100 Hz. How large is the movement? $a=19.6$ m/s², $v=a/\omega=19.6/628=31$ mm/s peak, $x=a/\omega^2=19.6/394{,}800=50$ µm peak. The same 2 g at 10,000 Hz is a movement of only 0.005 µm: that is why early bearing damage is heard in acceleration and never seen as movement.

More problems with random numbers: [exercises](#physics-exercises).
