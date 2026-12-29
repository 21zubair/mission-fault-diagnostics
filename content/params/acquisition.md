# Recording: how fast, how long

Two settings are fixed before any program runs: the sampling rate and the length of a window. What they lose is lost for ever.

[lab:pheat kind=line]

## Reading the table

Longer windows gather more hits. A single hit drowns in noise, but noise does not repeat and hits do. That is why the lower right corner is still dark where the lower left corner is pale.

The rule behind it: for a steady line, **twice the window** raises the line above the noise by about 3 dB. With 5 dB more noise you therefore need about three times the window.

## The sampling rate

The same recordings, brought to lower rates. All 121 features were calculated again, on windows of the same duration.

[lab:prate]

At a quarter of the rate the ringing of this bearing, between 2 and 6 kHz, is mostly gone. Features that live from it fail first. Features of the slow vibration hardly notice.

## Rules to start with

| Setting | Rule | Example: shaft at 25 turns per second, bearing ringing at 5 kHz |
|---|---|---|
| Sampling rate | 2.56 times the highest frequency, plus a filter | at least 12.8 kHz, better 25 kHz |
| Window | 5 turns or more | 0.2 s, that is 5,000 samples at 25 kHz |
| Record | 10 windows or more | 2 s |
| Resolution | sampling rate divided by window | 25,000 / 5,000 = 5 Hz |

Is 5 Hz enough? The sidebands of an inner race lie one shaft speed apart, 25 Hz. So yes. For a gearbox with a slow wheel at 0.5 turns per second it is not: there you need more than 2 seconds in one window.

## What papers have tried

Compressed recording, event-driven sensors and calculation inside the sensor all try to escape from these rules. They trade samples for knowledge about the signal. See [the newest methods for measuring](#research-progress).
