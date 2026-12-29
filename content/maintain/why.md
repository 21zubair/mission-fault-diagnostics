# 1. Three ways to look after a machine

Every machine wears. The question is only when you act: after the failure, on a fixed date, or when the machine asks for it.

[lab:concept kind=maintain-why]

## The idea

**Run to failure** needs no planning and uses every part to its end. It is right for cheap things that hurt nobody: a lamp, a small fan. **Preventive maintenance** changes parts on a date or after a number of hours. It is right when lives are alike, as with oil and filters. **Condition-based maintenance** measures and acts on what it sees. **Predictive maintenance** goes one step further and says how long the part will still work.

*Intelligent* maintenance is the fourth step: computers do the watching, name the fault, predict the end, and learn from every repair.

| Way | Acts | Good for | Weak point |
|---|---|---|---|
| Run to failure | after the failure | cheap, harmless, doubled machines | surprise, damage to other parts |
| By the calendar | on a date | parts with similar lives | good parts are thrown away |
| By condition | at the first clear sign | expensive machines with slow damage | needs sensors and people who can read them |
| Predictive | on the best day before the end | many equal machines, much data | a wrong prediction looks like a right one |

## The cost in one line

With $F$ failures a year, cost $A$ for a surprise, $B$ for a planned repair, $q$ the share seen in time, and $M$ for the monitoring:

$$ K=F\,[\,qB+(1-q)A\,]+M $$

Monitoring wins when $F\,q\,(A-B)>M$. You see at once: it needs failures that are frequent or dear, and faults that give a sign.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=maintain-why]

## A real plant mixes all ways

Walk through the plant and ask three questions for each machine. What happens if it stops? Can someone get hurt? Does the fault announce itself? The answers sort the machines into classes, and each class gets its way. This sorting is called *criticality analysis*, and it comes before the first sensor is bought.

## Check yourself

[lab:ask kind=maintain-why]

Go deeper: [real failures and what they cost](#world-cases), [applications of machine learning](#platform-applications).
