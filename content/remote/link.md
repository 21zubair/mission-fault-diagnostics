# Links: radio, satellite, sea

A steel housing is a perfect wall for radio. The sea is another one. So the first question of remote diagnosis is often not "which network?" but "where can I put the antenna?".

[lab:remote kind=link]

## The budget of a link

In decibels everything is only plus and minus:

$$ P_r=P_s+G_s+G_r-L_{way}-L_{walls},\qquad L_{way}=32.4+20\log_{10}d_{km}+20\log_{10}f_{MHz} $$

> **Solved example.** LoRa at 868 MHz, 14 dBm (25 mW), both antennas together 4 dB, 5 km, walls 20 dB. $L_{way}=32.4+14.0+58.8=105.2$ dB. $P_r=14+4-105.2-20=-107$ dBm. The noise in 125 kHz is $-174+51+5=-118$ dBm. The signal stands 11 dB above it: good. At 50 km it would lie 9 dB **below** the noise. LoRa can still read it, because it spreads each bit over a long time, and pays with a very low data rate.

Shannon says what is possible at best: $C=B\log_2(1+S/N)$. No trick goes beyond it.

## Which link for what?

| Link | Data rate | Reach | Good for |
|---|---|---|---|
| Wire, fibre | very high | any | the first choice, wherever it is possible |
| WLAN, Bluetooth | high | 10 to 100 m | halls, reading out by hand |
| 4G, 5G | high | where there is a network | trucks, wind on land |
| LoRaWAN, NB-IoT | very low | kilometres | features, thousands of battery sensors |
| Satellite | low to high | everywhere with sky | ships, deserts, aircraft |
| Sound under water | very low | kilometres | diving robots, tidal turbines |

## Time on the way

> **Solved example.** A satellite in fixed position stands 35,786 km above the equator. Question up and down, answer up and down: $4\cdot35{,}786/299{,}792=0.48$ s. Good for data, useless for protection. Sound in water runs 1,500 m/s: from a turbine at 1.5 km distance the answer takes 2 s.

Low satellites at about 550 km shorten the way to some thousandths of a second, but they move, and the link jumps from one to the next.

## Turning parts

A strain gauge on a rotating shaft sends by radio, by light, or through slip rings. The antenna passes the receiver once per turn: the signal gets stronger and weaker at shaft speed. If you find 1× in **all** channels of such a system, look at the radio first.
