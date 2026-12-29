# Laser

Light has a wavelength of half a thousandth of a millimetre. So it does to nanometres what radar does to micrometres.

[lab:fig kind=sensing-laser]

## Laser Doppler vibrometer

One beam goes to the machine, one stays inside. Where they meet again, they beat. The frequency of the beat is the speed of the surface:

$$ f_d=\frac{2v}{\lambda} $$

> **Solved example.** Helium-neon laser, $\lambda=633$ nm, surface speed 1 mm/s: $f_d=2\cdot0.001/(633\cdot10^{-9})=3{,}160$ Hz. A very calm bearing housing with 0.01 mm/s still gives 32 Hz, easily measured. To know the **direction** as well, one beam is shifted by a fixed frequency, often 40 MHz: movement towards the laser then gives more than 40 MHz, away from it less.

**Good:** no added mass (a small blade weighs less than an accelerometer), very wide frequency range, many points one after the other with a moving mirror. **Bad:** rough surfaces make **speckle**, a grain of light and dark. When the surface moves sideways or turns, the grain passes by and pretends vibration, exactly at the speed of rotation and its multiples. Do not trust the multiples of the shaft speed on a turning target.

## Tip timing

Small light barriers in the housing note when each blade tip passes. A bent or vibrating blade comes early or late:

$$ y=v_{tip}\,\Delta t $$

> **Solved example.** Tip speed 440 m/s, a blade comes 1 µs late: it is bent by 0.44 mm. In a compressor with 38 blades at 14,000 rpm, a tip passes each barrier every $60/(14{,}000\cdot38)=113$ µs, so the clock must be good to some nanoseconds.

It is the only practical way to watch **all** blades of a running engine. But each blade is seen only a few times per turn, far too seldom for its vibration of a kilohertz: the true frequency must be found by combining several barriers.

## Distance and shape

- **Triangulation:** a spot of light seen under an angle; it moves sideways when the surface moves. 1 µm at a few centimetres.
- **Interferometer:** counts half wavelengths, the ruler of machine tools.
- **Alignment laser:** two units on both halves of a coupling show the error to 0.01 mm before the start.
- **Lidar:** measures wind in front of a turbine by the Doppler shift of dust, so that the blades can turn before the gust arrives.

**Safety:** light of a strong laser can blind for ever, also as a reflection. Class 2 counts as safe for a short accidental look, but never stare into it. Classes 3B and 4 need rules, glasses and a trained person.
