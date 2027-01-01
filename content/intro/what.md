# What is fault diagnosis?

A machine rarely fails without warning. It gets a little louder, warmer or rougher first. Fault diagnosis is the skill of reading these signs in time.

[lab:pf]

The time between **P**, the first sign you can detect, and **F**, the failure, is called the P–F interval. If inspections come every $T$ weeks and the repair needs $t_r$ weeks of preparation, the chance to catch the fault in time is

$$ P_{catch}=\min\left(1,\ \frac{T_{PF}-t_r}{T}\right) $$

## Four questions, in this order

| Question | Name | Example answer |
|---|---|---|
| Is something wrong? | **Detection** | Yes, since Tuesday |
| Where and what is it? | **Isolation** | Outer race of the front bearing |
| How bad is it? | **Identification** | A spall, about 3 mm long |
| How long will it last? | **Prognosis** | Three to five weeks |

Isolation and identification together are called **diagnosis**. Prognosis has [its own section](#prognosis-overview).

## Words that are often mixed up

- A **fault** is a deviation of at least one property from what is acceptable. The machine may still run.
- A **failure** means that it can no longer do its job.
- A **symptom** is what you can observe: heat, noise, a line in a spectrum.
- A **residual** is the difference between what you measure and what a model expects.

These meanings follow the usual terms of the field, as in [Isermann 1997](https://doi.org/10.1016/s0967-0661%2897%2900046-4).

## Maintenance strategies

| Strategy | When you act | Good for | Weak point |
|---|---|---|---|
| Run to failure | after it breaks | cheap parts without danger | follow-up damage |
| Time-based | on a schedule | wear-out with a known age | replaces good parts, misses random faults |
| Condition-based | when a sign appears | long P–F interval | needs diagnosis |
| Predictive | when the predicted life gets short | expensive machines | needs prognosis |

All four with their price, and the whole way as a flowchart: [intelligent maintenance](#smart-overview). [The hazard lab](#prognosis-reliability) shows with numbers when a schedule helps and when it does harm.

## Where it is used

Wind turbines, aircraft engines and helicopters, railway axles, power stations, ships, pumps in the chemical industry, machine tools, robots, reaction wheels in satellites, blood pumps and lifts. [The atlas](#world-all) shows more than 100 of these machines.

## The path through this website

1. [Follow one diagnosis step by step](#intro-worked) on a real bearing.
2. Learn the [three families of methods](#intro-approaches).
3. Study your component: [types](#types-bearings), [3D anatomy](#anatomy-bearing) and [mechanisms](#machines-bearing).
4. Learn the tools: [signals](#signals-fourier), [features](#features-list), [machine learning](#learning-pattern), [advanced AI](#ai-explainable).
5. Test them on [real data](#real-load), and predict the [remaining life](#prognosis-overview).

The curves that every book on machine health shows: [the famous curves](#intro-curves).
