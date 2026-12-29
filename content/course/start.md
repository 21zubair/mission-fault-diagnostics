# 1. The whole way: from a sound to a decision

Somebody walks past a machine and says: "It sounds different today." This course teaches everything that must happen between this sentence and the right repair on the right day.

[lab:concept kind=course-start]

## Four questions, always in this order

| Step | Question | Answer for our machine |
|---|---|---|
| **Detection** | Is something wrong? | "The vibration does not look like last month." |
| **Diagnosis** | What is it, and where? | "The outer ring of the motor bearing has a pit." |
| **Prognosis** | How long will it still run? | "Five to nine weeks at this load." |
| **Decision** | What do we do, and when? | "New bearing on the Sunday in week 18." |

Each step needs the one before. Without detection there is nothing to diagnose. Without a name nobody knows which law of growth to use. And without a decision all the rest was only interesting.

## Meet our machine

It goes with you through all chapters, always with the same numbers. Come back to this table whenever you need it.

| Part | Data | Its frequency |
|---|---|---|
| Motor, 1.5 kW | 1,470 rpm | 24.5 Hz |
| Coupling | joins motor and gearbox | 49 Hz when bent |
| Gearbox | 21 teeth drive 64 | 514.5 Hz |
| Fan | 8 blades, 482 rpm | 8.04 Hz, blades 64.3 Hz |
| Motor bearing 6205 | 9 balls | 87.8 Hz outer ring, 132.7 Hz inner ring |

You need not understand the last column yet. After chapter 15 you will be able to calculate every number in it yourself.

## Three ways to look after a machine

**Run to failure** uses every part to its end. It is right for a lamp or a small doubled fan. **By the calendar** changes parts on a date. It is right for oil and filters, whose lives are alike. **By condition** measures and acts on what it sees. It is right for dear machines whose damage grows slowly and gives signs. This course is about the third way.

With $F$ failures a year, cost $A$ for a surprise, $B$ for a planned repair, $q$ the share of faults seen in time and $M$ for the monitoring, a year costs

$$ K=F\,[\,qB+(1-q)A\,]+M $$

Monitoring pays when $F\,q\,(A-B)>M$: when failures are frequent or dear, and when they announce themselves.

## Worked example

[lab:solved kind=course-start]

## In practice

Before you buy the first sensor, walk through the plant and ask three things for each machine. What happens if it stops? Can somebody get hurt? Does its fault give a sign before? The answers sort the machines into classes. This is called *criticality analysis*.

## What research works on

[lab:newest kind=all]

## Check yourself

[lab:ask kind=course-start]

Go deeper: [real failures and what they cost](#world-cases), [our machine's relatives in the atlas](#world-all).
