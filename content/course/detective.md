# 22. Like a detective

You know the faults one by one now. In a plant nobody tells you which chapter to open. This chapter is about the way from many signs to one name, and then you solve cases.

[lab:concept kind=course-detective]

## Three witnesses

1. **The address.** Calculate the frequencies of all parts at today's speed. Which one fits?
2. **The family.** Every fault brings relatives: multiples, sidebands, a direction, a phase. Are they there?
3. **The change.** Change the speed or the load, or measure at another place. Does the line behave as it should?

One witness can be wrong. Three that do not know each other hardly ever are.

## The table to keep on the wall

| Fault | Main sign | Second witness | It is not … because |
|---|---|---|---|
| Unbalance | 1× | 90° between upright and sideways | loose: no multiples |
| Misalignment | 2×, 3× | strong along the shaft | unbalance: 2× is high |
| Loose foot | row of multiples, ½× | differs from foot to foot | misalignment: ½× appears |
| Rubbing | ½×, 1½× | phase wanders, heat | loose: changes with temperature |
| Shaft crack | 2× grows slowly | critical speed falls | misalignment: nobody touched it |
| Outer ring | envelope: BPFO | multiples, no sidebands | gears: not a multiple of the speed |
| Inner ring | envelope: BPFI | sidebands ±1× | outer ring: other address |
| Broken tooth | mesh with sidebands | one hit per turn | wear: sidebands, not only height |
| Electrical | 100 Hz | dies with the power | 4×: does not follow the speed |

## First do the sum

[lab:solved kind=course-detective]

## Now solve cases

Each case is a new, simulated measurement of our machine. Look at all four pictures before you accuse anybody. The small trap: 4× of the motor lies at about 98 Hz, the mains at 100 Hz.

[lab:mystery]

## How to write it down

A good finding has five lines: what was measured and when, what is seen, what it means, how sure you are, what should be done until when. For example:

> *Motor, drive side, 12 March, 1,470 rpm, 60% load. Envelope spectrum with 87.9, 175.8 and 263.7 Hz, not there in February. Pit in the outer ring of the 6205, very probable. RMS still normal. Measure weekly, order a bearing, change at the next planned stop.*

## Common mistakes

- **Falling in love with the first idea.** Ask on purpose: what would I see if I were wrong?
- **Forgetting the simple things.** Was the sensor loose? Did the neighbour machine run?
- **Two faults at once.** They happen, and one often causes the other. Repair the cause, not only the victim.

## What research works on

[lab:newest kind=compound]

## Check yourself

[lab:ask kind=course-detective]

Go deeper: [the same on real recordings](#real-files), [your own file in the workbench](#tools-workbench), [the mission game](mission/).
