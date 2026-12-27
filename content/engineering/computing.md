# Computer science for diagnosis

A method that needs an hour for one second of data does not protect a machine. Computer science teaches how work grows with data, where to store them, and how others can repeat what you did.

[lab:eng kind=race]

## How work grows

| Growth | Example | 1,000 samples | 1,000,000 samples |
|---|---|---|---|
| $N$ | RMS, mean | 1,000 steps | 1 million |
| $N\log_2N$ | FFT, sorting | 10,000 | 20 million |
| $N\cdot m$ | filter with $m$ taps, one convolution layer | depends on $m$ | |
| $N^2$ | sample entropy, attention, distance matrix | 1 million | a million million |

> **Solved example.** Sample entropy compares all pairs: $N^2/2$. For 2,048 samples about 2 million comparisons, a few milliseconds. For one minute at 25,600 Hz (1.5 million samples) more than a million million: about 20 minutes at a billion per second. Therefore entropy works on windows, not on whole recordings.

## Data structures you will meet

| Structure | Picture | Use |
|---|---|---|
| Array | numbered boxes | signals |
| Ring buffer | a ring, the oldest is overwritten | the last 10 seconds before an alarm |
| Queue | people in a line | blocks between sensor and analysis |
| Hash table | names on boxes | features by name |
| Tree | branches | decision trees, search by time |
| Graph | points and lines | sensors of a machine, knowledge |

## From a script to a service

| Step | Tool | Question |
|---|---|---|
| Keep versions | git | which code made this figure? |
| Fix the surroundings | environment file, container | does it run elsewhere? |
| Test | unit tests | is the FFT still right? |
| Store | files, time-series database | find it in one second? |
| Speak | MQTT, OPC UA | does the machine talk to me? |
| Watch | logs, drift alarms | does the model still fit? |

## Numbers in the computer are not exact

- `0.1 + 0.2` is not exactly `0.3`. Compare with a small tolerance.
- 32 bits keep about 7 digits, 64 bits about 16. Sums of a million samples need care.
- The same seed gives the same random numbers. Write it down, and still run several seeds.

## Cloud, edge or both?

| Place | Good | Bad |
|---|---|---|
| in the sensor | quick, private, little data | small memory |
| in the turbine | knows all channels | must be updated on site |
| in the cloud | compares the whole fleet | needs a link, sends data away |

A common mix: features in the sensor, alarm in the machine, learning in the cloud.

Try it: [write and run Python here](#code-run). Then [machine learning](#learning-pattern) and [networks](#learning-deep-learning).
