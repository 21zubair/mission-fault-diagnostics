# How a sensor works

Every sensor is a translator. It takes a quantity that no computer understands and gives a voltage. Only about a dozen laws of nature do this work.

[lab:sensors]

## The laws behind the sensors

| Effect | In one sentence | Equation | Used in |
|---|---|---|---|
| Piezoelectric | A pressed crystal gives charge | $Q=d\,F$ | accelerometer, acoustic emission, ultrasound |
| Capacitive | Two plates that move store more or less charge | $C=\varepsilon A/d$ | MEMS, microphone, humidity, pressure |
| Resistive | A stretched wire resists more | $\Delta R/R=k\,\varepsilon$ | strain gauge, load cell, torque, pressure |
| Thermoresistive | A warm wire resists more | $R=R_0(1+\alpha T)$ | Pt100, infrared pixels |
| Thermoelectric | Two metals and a difference in heat give a voltage | $U=S\,\Delta T$ | thermocouple |
| Induction | A changing field in a coil gives a voltage | $U=-N\,d\Phi/dt$ | velocity sensor, current clamp, flux coil, flow meter |
| Eddy currents | A field drives currents in metal, and they take energy | $\delta=\sqrt{\rho/(\pi f\mu)}$ | gap probe, crack testing |
| Hall | A field pushes moving electrons aside | $U_H=I B/(n e d)$ | direct current, speed |
| Photoelectric | Light frees charge | $Q=\eta\,q\,N$ | camera, encoder |
| Doppler | A moving mirror changes the frequency | $f_D=2v/\lambda$ | laser vibrometer, radar, lidar, flow |
| Radiation of heat | Warm bodies shine | $M=\varepsilon\sigma T^4$ | infrared camera, pyrometer |
| Interference | Two waves add up or cancel | $\Delta\varphi=4\pi x/\lambda$ | laser, fibre, radar |

## Active or passive

**Active in itself:** piezo crystals, thermocouples and coils make their own voltage. They need no supply, but the signal is weak.

**With a supply:** strain gauges, Pt100, Hall and capacitive sensors change a voltage that you give them. A supply that wanders by 1 % moves the reading by 1 %.

## From the quantity to the number

$$ x\;\to\;\underbrace{U=S\,x}_{\text{sensor}}\;\to\;\underbrace{U'=G\,U}_{\text{amplifier}}\;\to\;\underbrace{n=\operatorname{round}\!\left(\frac{U'}{\Delta}\right)}_{\text{converter}}\;\to\;\hat x=\frac{n\,\Delta}{G\,S} $$

The last step is the one that people forget: divide by everything that you multiplied.

> **Worked example.** Sensor 100 mV/g, amplifier ×10, converter ±5 V with 16 bits. One step is $\Delta=10/65536=0.153$ mV. The computer reads $n=6554$. So $U'=6554\cdot0.153\text{ mV}=1.0$ V, $U=0.1$ V and $\hat x=0.1/0.1=1.0$ g. The smallest step is $0.153/(10\cdot100)=0.00015$ g.

## The sensor changes the machine

A sensor of 50 g on a thin cover of 200 g changes how the cover vibrates. The measured frequency falls:

$$ f'=f\sqrt{\frac{m}{m+m_s}} $$

Here $\sqrt{200/250}=0.89$, 11 % too low. Rule: the sensor should weigh less than a tenth of the part that it sits on. Light and radar weigh nothing.

> Next: [the words of a data sheet](#sensors-metrics).
