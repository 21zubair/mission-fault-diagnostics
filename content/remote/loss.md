# Gaps, clocks and strangers

On the way from the machine to the centre, data get lost, late, mixed up, or changed on purpose. Each of these can look like a fault, or hide one.

[lab:remote kind=loss]

## Lost packets

| What you do with the gap | What the spectrum does |
|---|---|
| fill with zeros | the floor rises, weak lines drown |
| close it up | the phase breaks, lines get wide: **never do this** |
| straight line | better, but too little energy at high frequencies |
| mark it and use only complete blocks | best: less data, but true data |

> **Solved example.** You need 1 s without a gap, sent in 64 packets. If 1 percent of the packets get lost at random, a block arrives complete with $0.99^{64}=53$ percent. Every second one is good: just wait for the next. With 5 percent loss it is only $0.95^{64}=4$ percent: now ask for lost packets again, or store and send later.

## Clocks

Two sensors with their own clocks drift apart. A cheap quartz is wrong by 20 millionths: 1.7 s a day.

> **Solved example.** For balancing, the phase must be right to 5° at 50 Hz. One turn takes 20 ms, so 5° are 0.28 ms. Two clocks that differ by 20 millionths reach this error after $0.28\cdot10^{-3}/(20\cdot10^{-6})=14$ s. So set the clocks against each other just before each recording, or record both sensors with **one** converter.

Always store: time in UTC, sample rate as it was **really**, number of lost samples.

## Order

Alarms can arrive in the wrong order: the pump trips "before" the pressure falls. Trust the time stamp of the machine, not the time of arrival, and trust it only if the clock was checked.

## Strangers

A diagnosis system is a door into the plant. Some rules that cost little:

- the diagnosis channel can **read, not write**: it cannot start, stop or change anything
- the machine calls the centre, never the other way round
- each device has its own key, no common password
- updates are signed, and old software has an end date
- sent data say more than you think: from the vibration of a machine one can read when, how much and what a factory produces

## A false value that looks real

A frozen sensor repeats its last value, and in the picture this is the calmest machine of the park. Check it: real signals always **scatter** a little. Scatter exactly zero for an hour means a dead channel. More on such checks: [the dataset checker](#tools-checker).
