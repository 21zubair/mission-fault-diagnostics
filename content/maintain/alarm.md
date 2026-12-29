# 6. Where to set the alarm

Too low, and it rings all day until somebody switches it off. Too high, and it rings when the bearing is already on the floor.

[lab:concept kind=maintain-alarm]

## The idea

Healthy values scatter around a mean $\mu$ with a standard deviation $\sigma$. A common first limit is

$$ L=\mu+3\sigma $$

If the values follow the bell curve, one healthy reading in 740 lies above it. That sounds rare. With a reading every minute it is **twice a day**.

Every limit makes two kinds of mistakes: **false alarms** and **missed faults**. Moving the limit trades one for the other. Only a better feature reduces both.

## Ways to make alarms calm

- **Several in a row.** Ring only when three readings follow each other above the limit.
- **Slow averages.** The EWMA chart mixes each new value with the past, $z_i=\lambda x_i+(1-\lambda)z_{i-1}$, and sees small lasting shifts.
- **Limits for each state.** One for full load, one for half load.
- **Two levels.** A yellow one that writes a note, a red one that calls a person.

Standards such as ISO 20816 give general limits for the vibration of housings. They are a good start, but your own machine's past is a better judge.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=maintain-alarm]

## Check yourself

[lab:ask kind=maintain-alarm]

Go deeper: [evaluation without cheating](#learning-evaluation), [monitoring many signals at once](#multi-monitoring).
