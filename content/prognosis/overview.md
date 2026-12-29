# What is prognosis?

Diagnosis looks at now. Prognosis looks ahead: **how long will it last, and how sure are we?**

[lab:fig kind=prognosis-overview]

## The remaining useful life

If the machine reaches its limit at time $T_{EoL}$ and today is $t$, the remaining useful life is

$$ RUL(t)=T_{EoL}-t $$

$T_{EoL}$ is not known, so RUL is a random quantity. An honest answer is never one number. It is a distribution $p(RUL\mid\text{data up to }t)$, or at least a middle value with an interval.

## Four steps

| Step | Question | Page |
|---|---|---|
| 1. Detect | When did the fault begin? Before that, prediction is guessing. | [Monitoring](#multi-monitoring) |
| 2. Describe | Which number shows the damage best? | [Health indicators](#prognosis-indicator) |
| 3. Extrapolate | How will this number grow? | [Predict the remaining life](#prognosis-rul) |
| 4. Judge | How good was the prediction? | [Prognosis metrics](#prognosis-scores) |

This order follows the review by [Lei et al. 2018](https://doi.org/10.1016/j.ymssp.2017.11.016).

## The life of a bearing

1. **Healthy.** The indicator is flat. Nothing about the end can be read from it. A forecast here is only the statistics of similar bearings.
2. **First sign.** A small spall appears. This moment is called the first prediction time. Before it, trend models have nothing to extend.
3. **Growth.** The damage feeds itself. Now a forecast becomes possible and gets better each day.
4. **End.** The level $L$ is reached. In practice you stop earlier.

Many papers start the forecast at the first day and get smooth curves. Ask what the model could have known at that time.

## Three kinds of methods

**Physics-based.** Use a law of damage, such as [Paris' law](#prognosis-life) for cracks. Needs the size of the damage, the load and the material.

**Statistical.** Describe the health indicator as a random process whose drift is estimated from data. Gives an interval at once. Reviewed by [Si et al. 2011](https://doi.org/10.1016/j.ejor.2010.11.018).

**Learned.** Train a model on many histories that ran until failure: [aircraft engines](#prognosis-engines).

| | Needs failure histories | Gives an interval | Works for a new machine |
|---|---|---|---|
| Physics-based | no | with extra work | yes, if load and material are known |
| Statistical | a few | yes | partly |
| Learned | many | with extra work | rarely |

[An, Kim and Choi 2015](https://doi.org/10.1016/j.ress.2014.09.014) compare the practical sides of physics and data.

## Reliability or prognosis?

Reliability asks about the **population**: how long do bearings of this kind last? Prognosis asks about **this one**: given what I measured today, how long will it last? You need the first before anything is wrong, and the second afterwards.

## Why it is harder than diagnosis

- **Few examples.** Real machines are repaired before they fail. Complete run-to-failure records are rare, and most come from overloaded test rigs.
- **The future load is unknown.** A turbine's life depends on winds that have not blown yet.
- **The end is a choice.** Two labs with two limits $L$ get two lifetimes from the same bearing.
- **Repairs change the story.** After new grease the indicator falls. The model must be told.

## Four sources of doubt

1. The measurement is noisy.
2. The model is simplified.
3. The future load is unknown. Often this is the largest one.
4. The limit is a choice. When exactly is a bearing "failed"?

How to check an interval is on the page [Judging a forecast](#prognosis-uncertainty).

## Standards and data

ISO 13381-1 describes prognosis for machines in general terms; its third edition is from 2025. ISO 17359 describes the monitoring programme around it. Both are linked on the [resources page](#university-resources). Data with complete lives is marked *Run-to-failure* in the [catalogue](#datasets-catalogue).
