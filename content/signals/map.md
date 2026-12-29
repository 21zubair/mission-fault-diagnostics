# From the sensor to the decision: all steps

Every study walks the same way. At each step there is a usual choice, some others, and some that hardly anybody has tried. This page is the map.

## The way

| Step | Question | Page |
|---|---|---|
| 1. Measure | Which sensor, where, how fast? | [measurement](#measure-idea) |
| 2. Check | Is the recording usable? | [cleaning](#flow-clean) |
| 3. Clean | What does not belong to the fault? | [cleaning](#flow-clean) |
| 4. Transform | Where does the fault show best? | below |
| 5. Extract | Which few numbers describe it? | [features](#features-map) |
| 6. Choose | Which numbers help on a **new** machine? | [selection](#features-selection) |
| 7. Decide | Healthy or not, which fault, how bad? | [learning](#learning-pattern) |
| 8. Explain and trust | Why, and how sure? | [explaining](#ai-explainable), [uncertainty](#prognosis-uncertainty) |
| 9. Predict | How long will it last? | [prognosis](#prognosis-overview) |
| 10. Act | Repair now or later? | [maintenance](#prognosis-maintenance) |

## Used, beginning, open

| Step | Used everywhere | Beginning | Hardly tried |
|---|---|---|---|
| Measure | acceleration, current, sound, temperature, oil | video of vibration, wireless with own energy | event cameras, sensors printed into the bearing |
| Check | clipping, missing values by eye | automatic check of quality | the model reports by itself that a sensor lies |
| Clean | band-pass, averaging, wavelet threshold, EMD, VMD | learned filters, diffusion models | cleaning that promises not to erase weak faults |
| Transform | FFT, envelope, wavelet, STFT, order tracking | synchrosqueezing, cyclic methods in networks | Koopman operators, topology, sparse Fourier for months of data |
| Extract | RMS, kurtosis, fault lines, entropy | multivariate and hierarchical entropy, learned features | features with a guaranteed error for short windows |
| Choose | PCA, mRMR, forest importance | choice by agreement between machines | choice by cause, not by correlation |
| Decide | SVM, forest, CNN, LSTM, transformer | graph networks, few examples, domain generalisation | small table models (TabPFN), hyperdimensional codes |
| Explain | SHAP, attention maps | physics inside the network, conformal prediction | promises that hold when the machine changes |
| Predict | exponential and Wiener models, LSTM | transformers, physics-informed networks | neural operators, one model for many machines |
| Act | limits from standards | reinforcement learning in simulation | learning from old maintenance records |

The [table of 389 methods](#tools-status) counts papers for each one.

## All kinds of signal processing

| Kind | Asks | Methods | Choose it when |
|---|---|---|---|
| Time | how strong, how spiky? | RMS, peak, kurtosis, averaging | first look, trend |
| Frequency | which rhythms? | FFT, power spectrum, cepstrum | speed is constant |
| Envelope | which rhythm do the shocks have? | Hilbert transform, kurtogram, squared envelope | bearings |
| Time and frequency | when does which rhythm appear? | STFT, wavelet, Wigner–Ville, squeezing | speed or load change |
| Angle and order | what happens per turn? | order tracking, angular resampling | changing speed |
| Cyclic | which properties repeat? | spectral correlation and coherence | bearing under gear noise |
| Decomposition | which simple parts? | EMD, VMD, SSA, sparse coding | several sources |
| Deconvolution | what was it before the path? | MED, MCKD, CYCBD | weak shocks |
| Statistics and complexity | how regular? | entropy, fractals, recurrence | nonlinear behaviour, small data |
| Many channels | how do sensors move together? | MEMD, multivariate entropy, ICA, tensors | several sensors |
| Graph | how does it run through the machine? | graph Fourier, graph networks | known drive train |
| Learned | what separates the classes? | CNN filters, contrastive learning | much data |

## Five rules

1. **Speed first.** Without the speed no fault frequency.
2. **Look before you transform.** A plot of the raw signal finds half of all mistakes.
3. **One change at a time.** Otherwise you do not know what helped.
4. **Clean on the training data only**, then use the same settings on the test data.
5. **Compare with something simple.** If envelope and forest reach the same result, take them.

## What new methods have done so far

[lab:progress kind=signal]

All stages on one page: [progress of the methods](#research-progress). What is still missing: [research gaps](#research-gaps). Which setting for which method: [parameter studies](#params-clean).
