# First steps | Numbers and names | Calculate the fault frequencies of a bearing, like on paper.
n = 8            # rolling elements
d = 0.235        # their diameter (inch)
D = 1.245        # pitch diameter (inch)
rpm = 1500       # shaft speed

shaft = rpm / 60                       # turns per second
ratio = d / D
bpfo = n / 2 * shaft * (1 - ratio)     # outer race
bpfi = n / 2 * shaft * (1 + ratio)     # inner race

print("shaft speed:", shaft, "Hz")
print("outer race fault:", round(bpfo, 1), "Hz")
print("inner race fault:", round(bpfi, 1), "Hz")
print("check, both add up to n times shaft:", round(bpfo + bpfi, 1), "=", n * shaft)

# Try it: change rpm to 3000. What happens to all three lines?
