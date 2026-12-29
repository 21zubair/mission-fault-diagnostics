# The radar as a machine

The antenna of a weather, harbour or airport radar turns day and night for twenty years, in storm, salt and frost. It is a slow, heavily loaded rotating machine, and it is diagnosed like one.

[lab:fig kind=radar-machine]

## Parts and faults

| Part | What it does | How it fails | What finds it |
|---|---|---|---|
| Slewing bearing | carries antenna and wind load at 3 to 60 rpm | wear, dents, dry grease | motor current per turn, grease particles, clearance, acoustic emission |
| Drive motor and gear | turns against wind and friction | teeth, bearings, seal | vibration, current, oil |
| Encoder | tells the direction | slipped coupling, dirt | north mark compared with the sun or a known tower |
| Rotary joint | leads the radio wave into the turning part | contact wear, moisture | reflected power that changes with the angle |
| Slip rings | power and data | brush wear, dust | resistance, bit errors per angle |
| Fans and pumps | cool the transmitter | bearings, blocked filter | temperature with load, vibration |
| Transmitter | makes the pulse | ageing tubes or transistors | power, shape of the pulse |
| Element modules | thousands of small transmitters | single ones die | test signal from element to element |

The best trick for everything that turns here: plot each value against the **angle of the antenna**, not against time. Wind pushes once per turn, always from the same side. A damaged ball or a worn slip ring stays at its own angle.

> **Solved example.** An antenna turns with 12 rpm (0.2 Hz). A ring gear of 180 teeth meshes with $180\cdot0.2=36$ Hz. An FFT of 5 s has lines 0.2 Hz apart, just enough to separate the turn. For the bearing, whose balls pass perhaps twice a second, record at least ten turns: 50 s.

## Dying gracefully

A radar with a thousand small modules does not stop when some of them fail. It gets a little shorter-sighted.

> **Solved example.** 10 percent of the modules are dead, and each dead one neither sends nor receives. The sent power falls to 0.9, the gain of the sending beam to 0.9 and of the receiving beam to 0.9. The echo falls to $0.9^3=0.73$ and the range to $0.73^{1/4}=0.92$. **8 percent less range** for 10 percent dead modules. So repair can wait for a good day, and that is condition-based maintenance in its purest form.

## Is it the machine or the weather?

A radar has its own standard candle: a hill or a tower that never moves. If the echo of the tower gets weaker on a dry day, the radar is ill. If only the far echoes get weaker, it rains. The same idea, comparing with something that surely has not changed, helps in every diagnosis.

See the [early-warning aircraft](#manual-awacs) for a radar whose dome turns in flight, and [slowly turning bearings](#machines-bearing).
