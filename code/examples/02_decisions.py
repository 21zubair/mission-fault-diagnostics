# First steps | Decisions | if, elif and else turn a measurement into an action.
def zone(speed_mm_s):
    """Example limits only. Real limits come from the standard and the maker of your machine."""
    if speed_mm_s < 1.4:
        return "A: like new"
    elif speed_mm_s < 2.8:
        return "B: fine for long operation"
    elif speed_mm_s < 4.5:
        return "C: plan a repair"
    else:
        return "D: danger, stop soon"

for v in [0.9, 2.1, 3.7, 6.0]:
    print(v, "mm/s ->", zone(v))

# Try it: what does zone(2.8) return? Read the conditions before you run it.
