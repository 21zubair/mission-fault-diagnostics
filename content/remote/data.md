# How much data, which data

> **Solved example.** A gearbox has 8 accelerometers, 25,600 samples a second, 24 bits each. That is $8\cdot25{,}600\cdot24=4.9$ million bits a second, or **53 GB a day**. A wind park of 100 turbines makes 5 TB a day. A small satellite link carries some megabytes.

[lab:fig kind=remote-data]

## Send less without losing the fault

| Way | Factor | What you lose |
|---|---|---|
| Record 10 s an hour instead of always | 360 | short events between |
| Envelope, then fewer samples (5 kHz → 500 Hz) | 50 | everything outside the band |
| Average over 50 turns ([order tracking](#signals-order-tracking)) | 50 | what is not locked to the shaft: bearings |
| Only the 200 largest lines of a spectrum | 100 | the floor between the lines |
| 20 features | 10,000 and more | the possibility to look again |

Each step throws something away for ever. So write down **which** band, which average, which window. A number without its recipe is worthless after five years.

## How many bits?

An ideal converter with $b$ bits has a dynamic range of

$$ SNR=6.02\,b+1.76\ \mathrm{dB} $$

> **Solved example.** The gear mesh has 10 g, the bearing fault you look for 0.001 g: 80 dB apart. With a reserve of 20 dB you need 100 dB, that is $(100-1.76)/6.02=16.3$ bits. So 16 bits are not quite enough and 24 bits are chosen, though the last few are only noise.

## Features that travel well

- **Do** send effective value, peak, kurtosis, the amplitudes at 1×, 2×, mesh, sidebands and bearing frequencies, the level of the noise floor, and speed and load at that moment.
- **Do not** send only one "health index from 0 to 100". Nobody can check it, and nobody can improve it later.

See what each one means in [features](#features-statistical), and which ones to keep in [selection](#features-selection).

## When should the machine speak?

Send at fixed times **and** at change. The simplest good rule: send at once if a value has moved by more than three times its usual scatter at the **same** speed and load, and send at least once a day even if nothing happens. A machine that is silent for two days is either healthy or dead, and you must be able to tell.
