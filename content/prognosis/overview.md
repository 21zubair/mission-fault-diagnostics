# What prognosis is

Diagnosis asks what is wrong now. Prognosis asks how long it will still work. The answer is not a number but a number with a doubt around it.

## Four questions, one chain

| Step | Question | Typical output |
|---|---|---|
| Detection | Is something different? | alarm, yes or no |
| Diagnosis | What is it, and where? | fault type, part, size |
| **Prognosis** | How will it go on? | remaining useful life with a range |
| Decision | What do we do, and when? | work order, spare part, lower load |

The **remaining useful life** (RUL) at time $t$ is

$$\mathrm{RUL}(t) = T_f - t, \qquad T_f = \inf\{\, s \ge t : h(s) \ge L \,\}$$

where $h$ is a health indicator and $L$ the level at which the machine counts as failed. $T_f$ lies in the future, so it is a random variable. We can only give its distribution.

## The life of a bearing

1. **Healthy.** The indicator is flat. Nothing about the end can be read from it. A forecast here is only the statistics of similar bearings.
2. **First sign.** A small spall appears. This moment is called the first prediction time. Before it, trend models have nothing to extend.
3. **Growth.** The damage feeds itself. Now a forecast becomes possible and gets better each day.
4. **End.** The level $L$ is reached. In practice you stop earlier.

Many papers start the forecast at the first day and get smooth curves. Ask what the model could have known at that time.

## Three families of methods

| Family | Uses | Good when | Weak when |
|---|---|---|---|
| Physics | crack growth, wear laws, loads | the mechanism is known and measured | material data or loads are missing |
| Statistics | random processes, filters | few units, a clear trend | the trend changes its shape |
| Learning | networks, similarity | many run-to-failure records | new machine, new load |

The best systems mix them: physics gives the shape, data sets the parameters, statistics gives the doubt. The [methods page](#prognosis-rul) shows five models with formulas and code.

## Why it is harder than diagnosis

- **Few examples.** Real machines are repaired before they fail. Complete run-to-failure records are rare, and most come from overloaded test rigs.
- **The future load is unknown.** A turbine's life depends on winds that have not blown yet.
- **The end is a choice.** Two labs with two limits $L$ get two lifetimes from the same bearing.
- **Repairs change the story.** After new grease the indicator falls. The model must be told.

## Standards and data

ISO 13381-1 describes prognosis for machines in general terms; its third edition is from 2025. ISO 17359 describes the monitoring programme around it. Both are linked on the [resources page](#university-resources). Data with complete lives is marked *Run-to-failure* in the [catalogue](#datasets-catalogue).
