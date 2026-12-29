# 27. Deep learning

In machine learning a person chooses the features. In deep learning the program finds them itself. This needs more data and more care, and it is not always better.

[lab:concept kind=course-deep]

## The idea

A small **window with weights** slides over the wave. At each place it multiplies and adds. Where the wave looks like the window, the answer is large. This is a **convolution**, and it is nothing new for you: a filter in chapter [8](#course-envelope) does the same. The only difference is that nobody writes down the weights. They are **learned**.

$$ y_i=\sum_{k} w_k\,x_{i+k}+b $$

A first layer has perhaps sixteen such windows. A second one looks at the answers of the first, and so on. Early layers find hits and ringing, later ones their rhythm, the last one names the fault.

## How it learns

1. Begin with random weights. The answer is nonsense.
2. Measure how wrong it is: the **loss**.
3. Calculate for each weight whether it should become larger or smaller (backpropagation).
4. Change all weights a little. Take the next records. Repeat some thousand times.

## Try it

[lab:conv]

## Worked example: the size of a layer

[lab:solved kind=course-deep]

## Which network for what?

| Network | Its idea | Used for |
|---|---|---|
| CNN | windows that slide | vibration, spectra |
| LSTM, GRU | a memory from step to step | long readings, remaining life |
| Transformer | each part looks at every other part | long records, large data |
| Autoencoder | squeezes and rebuilds; what it cannot rebuild is strange | only healthy data |
| Graph network | sensors as knots, relations as lines | many sensors |

All of them can be trained live in your browser in the part [Networks](#nets-map).

## When not to use it

- You have thirty records. Take features and nearest neighbours.
- You know the bearing and the speed. The envelope spectrum gives the name **and** the reason.
- Somebody must sign for the decision and asks why. A network can show where it looked, but not explain itself like physics does.

## In Python

[code:deep.py#WideCNN]

## Common mistakes

- Judging by the training error.
- Comparing a network that was tuned for weeks with an old method at its first setting.
- Forgetting the first filter: a wide first window works better on vibration, because it can learn a band.

## What research works on

[lab:newest kind=deep]

## Check yourself

[lab:ask kind=course-deep]

Go deeper: [the family tree of networks](#nets-map), [deep learning, page by page](#learning-deep-learning).
