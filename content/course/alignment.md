# 13. Misalignment and couplings

Two machines, one shaft line. If it is not straight, the coupling, the bearings and the seals pay for it, every day.

[lab:concept kind=course-alignment]

## The idea

There are two kinds, and mostly both together: **offset**, the shafts are parallel but beside each other, and **angle**, they meet at an angle. A coupling between them is bent to and fro as it turns. Because it gives way in both directions, it pushes **twice per turn**.

| Sign | Points to |
|---|---|
| strong 2×, often 3× | bending of the coupling |
| vibration along the shaft | angle |
| opposite movement on both sides of the coupling | misalignment and not unbalance |
| warm coupling, dust of rubber | it is worn by the bending |

## On our machine

We look at 24.5, 49.0 and 73.5 Hz at the motor. If 49 Hz is higher than 24.5 Hz, the coupling is the first suspect. Measure on both sides: if the motor bearing goes left while the gearbox bearing goes right, the case is clear.

## Heat moves machines

Steel grows by about 0.012 mm for each metre and kelvin. A pump whose feet stand half a metre below the shaft and warm up by 60 K lifts it by $0.012\cdot0.5\cdot60=0.36$ mm. That is several times more than a good coupling at 3,000 rpm should bear. So the cold machine is set too low on purpose, and becomes straight when it is warm.

## The universal joint

A joint at an angle $\beta$ passes the speed on unevenly:

$$ \frac{\omega_2}{\omega_1}=\frac{\cos\beta}{1-\sin^2\beta\,\cos^2\theta} $$

It also swings twice per turn. A second joint at the same angle cancels it, which is why drive shafts of cars have two.

## Worked example

[lab:solved kind=course-alignment]

## In practice

1. Check for a **soft foot** first: loosen one bolt after the other. If a gauge shows that the foot rises, put a thin sheet under it. Otherwise you bend the machine when you tighten it.
2. Align with a laser, not with a ruler.
3. Measure again after a day of running, when all is warm.

## Common mistakes

- "The coupling is flexible, so alignment does not matter." It saves the coupling, not the bearings.
- Calling every 2× a misalignment. A cracked shaft shows 2× as well, see the [next chapter](#course-loose).

## Check yourself

[lab:ask kind=course-alignment]

Go deeper: [mechanisms in 3D](#machines-rotor), [couplings in the operating manual](#manual-m-coupling).
