# How radar works

A radar shouts and listens. It sends a short radio wave, and what comes back tells the **distance** (how long it took), the **speed** (how the tone has changed) and, very finely, the **vibration** (how the phase swings).

[lab:remote kind=reach]

## Distance is time

The wave travels there and back with the speed of light:

$$ R=\frac{c\,t}{2} $$

One microsecond means 150 m. Two things can be told apart if they are $\Delta R=c/(2B)$ apart, where $B$ is the bandwidth. 1 GHz gives 15 cm, and 4 GHz gives 4 cm.

## The radar equation, step by step

1. The power $P$ spreads over a sphere. At distance $R$ each square metre gets $P/(4\pi R^2)$.
2. The antenna collects it into a beam: times the gain $G$.
3. The target catches some of it and throws it back in all directions. How much, says its echo area $\sigma$.
4. On the way back it spreads again: $1/(4\pi R^2)$ once more.
5. The antenna catches it with its area $A=G\lambda^2/(4\pi)$.

Together:

$$ P_r=\frac{P\,G^2\lambda^2\,\sigma}{(4\pi)^3R^4},\qquad N=k\,T_0\,B\,F $$

$N$ is the noise of the receiver, with $kT_0=4\cdot10^{-21}$ W per Hz. The distance stands there with its **fourth** power. That is the hard law of radar.

> **Solved example.** $P=1$ kW, gain 34 dB ($G=2{,}512$), 10 GHz ($\lambda=3$ cm), a person ($\sigma=1$ m²) at 10 km, bandwidth 1 MHz, noise figure 3 dB.
> $P_r=1000\cdot2512^2\cdot0.03^2\cdot1/(1984\cdot10^{16})=2.9\cdot10^{-13}$ W, and $N=4\cdot10^{-21}\cdot10^6\cdot2=8\cdot10^{-15}$ W. The echo is 36 times (15.5 dB) above the noise. For a safe detection with one pulse about 13 dB are needed, so the person is just seen.

## Bands

| Band | Frequency | Good at | Typical civil use |
|---|---|---|---|
| L | 1 to 2 GHz | far, through rain | air routes, satellites for forests |
| S | 2 to 4 GHz | rain itself | weather, ships |
| C | 4 to 8 GHz | good compromise | weather, ground movement from space |
| X | 8 to 12 GHz | fine detail, small antennas | harbours, ground radar at dams |
| K | 24 GHz | small and cheap | tank level, door openers, vibration |
| W | 76 to 81 GHz | very fine, short range | cars, vibration of machines |

## What radar does for machines

- It measures **vibration without contact**, through dust, steam, plastic covers and darkness: [vibration by radar](#radar-vibration).
- It sees **blades** turn, one by one: [micro-Doppler](#radar-micro).
- From space it sees **foundations and dams** sink by millimetres: [satellites](#sensing-satellite).
- And a radar is itself a [rotating machine that can fail](#radar-machine).
