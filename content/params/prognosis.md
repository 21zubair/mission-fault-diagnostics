# Remaining life: one setting at a time

One hundred simulated aircraft engines (NASA C-MAPSS, FD001). 70 train, 30 test, each test engine is stopped at a random flight. Small errors are good here.

[lab:pline kind=life]

## Look back and model together

[lab:pheat kind=life]

## What we saw

- **Looking back helps**, because single values are noisy: the error falls from 25 flights with one flight of history to 17 with 50. A history of 80 brings nothing more, and a method that needs a long history is silent for new engines.
- **The upper limit of the target** can deceive. With a limit of 50 flights the error against the limited target is only 4 flights, but 42 against the true life. Without any limit it is 26 for both. The best compromise here is 125. Always write the limit beside your error.
- **Near the end** every forecast is better: 36 flights of error when 150 are left, 11 when 30 are left, 6 when 5 are left. A mean over the whole life hides this.
- **More engines help more** than another model. From 3 to 70 engines the error falls from 32 to 19. From the simplest to the best model it falls from 21 to 18.
- **The scatter is large:** about 5 flights between repetitions with other engines. A gain of one flight proves nothing.

> **Two numbers with the same name.** Many papers calculate the error against the capped target, others against the true life. The first is smaller. Compare only papers that do the same.

## Settings that these data cannot show

The failure limit, the start of the forecast, the number of particles and the smoothing are in the [table of all parameters](#params-overview). For real machines the load of tomorrow matters more than all of them: see [the open question](#research-gaps).
