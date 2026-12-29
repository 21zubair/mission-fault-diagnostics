# Feature engineering

Feature engineering is the craft of building numbers that make the problem easy. A good feature with a simple classifier often beats a poor feature with a deep network.

[lab:fig kind=features-engineering]

## Five steps

| Step | What you do | Example |
|---|---|---|
| 1. Clean | remove what is not the fault | offset, spikes, gear tones |
| 2. Transform | go to the domain where the fault is visible | envelope, order spectrum, wavelet |
| 3. Extract | calculate numbers | line at BPFO, kurtosis, entropy |
| 4. Normalise | remove load, speed and units | divide by RMS, compare within one condition |
| 5. Select | keep the few that matter | [feature selection](#features-selection) |

## Choosing the window

A window must be long enough to contain the event several times:

$$ T_w\ \ge\ \frac{k}{f_{fault}},\qquad N=T_w f_s,\qquad \Delta f=\frac{1}{T_w} $$

For at least $k=5$ impacts at BPFO = 81 Hz you need 62 ms. To separate two lines that are 2 Hz apart you need 500 ms. For a slow main bearing with BPFO = 2 Hz, five impacts already take 2.5 seconds.

**Overlap** gives more windows, but not more information. Neighbouring windows must never be split between training and test.

## Making features independent of load and speed

**Order domain.** Resample to equal shaft angles, $x(t)\rightarrow x(\theta)$. A fault line then stays at the same order when speed changes. See [order tracking](#signals-order-tracking).

**Ratios.** Kurtosis, crest factor and $A(f_{fault})/\bar e$ have no unit.

**Regression.** Learn how the feature depends on the load $P$ and speed $n$ while the machine is healthy, and keep the rest:

$$ r=\phi-\left(\beta_0+\beta_1P+\beta_2n+\beta_3Pn\right) $$

**Per condition.** Subtract the mean of the same operating condition. [Operating conditions](#multi-regimes) shows this on turbofan engines.

## Scaling

$$ z=\frac{\phi-\mu}{\sigma}\qquad\text{or}\qquad z=\frac{\phi-\phi_{min}}{\phi_{max}-\phi_{min}} $$

Distance-based methods (kNN, SVM) and neural networks need scaling; trees do not. Calculate $\mu$ and $\sigma$ **from the training data only**.

## Learned features

Principal component analysis finds the directions with the largest variance: $\Sigma v=\lambda v$. An autoencoder does the same with curves instead of straight lines. A convolutional network learns filters that often look like band-pass filters. These save work, but they also learn anything else that differs between your classes, such as another sensor or another day.

## Feature engineering or deep learning?

| | Hand-made features | Learned features |
|---|---|---|
| Data needed | tens to hundreds of units | thousands of varied examples |
| Physics | you put it in | it must be found |
| Explaining | easy | hard |
| New machine | recalculate the frequencies | train again or adapt |

In the published comparison on [this page](#learning-comparison), a random forest with simple inputs beats the deep networks on one of three data sets when the test is fair.
