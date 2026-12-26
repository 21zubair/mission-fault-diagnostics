# First steps | Logic of an alarm | "3 of the last 5" stops false alarms from single spikes.
values = [1, 1, 5, 1, 1, 1, 4, 5, 1, 5, 6, 5, 7]
limit = 3
history = []

for t, v in enumerate(values):
    history.append(v > limit)
    last = history[-5:]
    simple = v > limit
    careful = last.count(True) >= 3
    print(t, v, "simple alarm" if simple else "", "| careful alarm" if careful else "|")

# Press "Step through it" to watch history grow.
