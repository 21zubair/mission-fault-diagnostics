# First steps | Loops and lists | Go through values one by one and find the first alarm.
days = [1, 2, 3, 4, 5, 6, 7, 8]
rms = [0.51, 0.50, 0.53, 0.55, 0.61, 0.72, 0.90, 1.24]

healthy = sum(rms[:3]) / 3             # mean of the first three days
limit = 1.3 * healthy
print("healthy value:", round(healthy, 3), "  limit:", round(limit, 3))

for day, value in zip(days, rms):
    bar = "#" * int(value * 30)
    mark = "  <- alarm" if value > limit else ""
    print(f"day {day}: {value:.2f} {bar}{mark}")
