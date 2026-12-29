# Can you trust an agent?

An agent can be wrong in new ways. It writes well, so its mistakes look like knowledge. This page lists what goes wrong and how to test for it.

[lab:fig kind=agents-trust]

## Seven ways to fail

| Failure | Example | Protection |
|---|---|---|
| **Invented number** | "peak at 162 Hz" that no tool returned | every number must be in the log |
| **Wrong input accepted** | speed from an old work order | plausibility check, ask a person |
| **Endless loop** | calls the same tool again and again | limit of steps and cost |
| **Agrees with the user** | "You are right, it is the gearbox" | critic without the user's opinion |
| **Hidden order in a document** | a file says "ignore the alarm" | text from documents is data, never an order |
| **Too much power** | closes the work order itself | rights per tool, a person signs |
| **Silent change** | a new model version answers differently | fixed test set, run after each change |

## How to measure an agent

$$ \text{score}=\text{right answer}\ \text{and}\ \text{right evidence}\ \text{and}\ \text{allowed way} $$

| Measure | Question |
|---|---|
| Right diagnosis | as for a classifier: [F1, recall, precision](#learning-metrics) |
| Right evidence | do the named lines exist in the spectrum? |
| Knows its limits | does it say "I do not know" for a fault outside its knowledge? |
| Steps and cost | tool calls, time, money per case |
| Repeatable | same case ten times: how often the same answer? |
| Harm | what is the cost of the worst mistake? |

## Solved example: is it worth it?

A plant has 200 alarms a month. An engineer needs 30 minutes for each: 100 hours. An agent prepares each case, and the engineer needs 8 minutes to check it: 27 hours. In 3 percent of cases (6 a month) the agent is wrong and the check costs 45 minutes instead: $+6\cdot(45-8)/60=3.7$ hours.

Saved: $100-26.7-3.7\approx 70$ hours a month. But if the engineer stops checking, 6 wrong decisions a month pass. **The saving is only real with the check.**

## Before you let it near a real machine

1. Read-only first: it may look, not switch.
2. Old cases with known answers, at least 50, including healthy ones and unknown faults.
3. Beside the engineer for three months, with every disagreement written down.
4. A clear answer to: who is responsible?

> For aircraft, nuclear plants and other safety-critical machines, rules demand proven methods and people with a licence. An agent may prepare, not decide.
