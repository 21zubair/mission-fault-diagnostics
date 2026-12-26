# Contact and non-contact sensors

A contact sensor sits on the machine and moves with it. A non-contact sensor watches from outside. Choose one, look inside it, and compare a healthy with a damaged bearing. Movements are enlarged and slowed down.

[lab:sensors]

## Which one, and when?

| Question | Good choice | Why |
|---|---|---|
| Is a rolling bearing damaged? | Accelerometer | Impacts ring at kHz |
| Is it damaged very early, or very slow? | Acoustic emission | Reacts to stress waves, not to movement |
| Does the shaft move in its oil film? | Two eddy current probes at 90° | They see the shaft, the housing hardly moves |
| Does a gear tooth crack? | Accelerometer, encoder, oil debris | Three independent hints |
| Does a rotor bar break in a motor? | Current clamp | No access to the motor needed |
| Is a joint or bearing too hot? | Thermocouple, thermal camera | Direct, but late |
| Does a blade vibrate? | Strain gauge, laser, camera | An accelerometer would change a light blade |

## Displacement, velocity, acceleration

The same vibration can be described in three ways. For a movement $d$ to each side at frequency $f$:

$$ v=2\pi f\,d,\qquad a=(2\pi f)^2 d $$

> **Worked example.** A shaft at 25 Hz moves 10 µm: $v=2\pi\cdot25\cdot10^{-5}=1.57$ mm/s and $a=0.247$ m/s², which is 0.025 g. A sensor with 100 mV/g gives only 2.5 mV. Now a bearing rings at 5000 Hz with a movement of 0.1 µm, a hundred times less: $a=98.7$ m/s², which is 10 g, and the sensor gives 1.0 V.

So slow machines are watched with displacement, the overall condition with velocity, and bearings and gears with acceleration.

```python
import numpy as np

def show(d_um, f):
    w = 2 * np.pi * f
    a = w**2 * d_um * 1e-6
    print(f"{d_um} um at {f} Hz: {w * d_um * 1e-3:.2f} mm/s, {a:.3g} m/s2, {a / 9.80665 * 100:.1f} mV at 100 mV/g")

show(10, 25)       # imbalance
show(0.1, 5000)    # a bearing that rings
```

## Four more formulas

| Sensor | Formula | Example |
|---|---|---|
| Strain gauge, one arm of a bridge | $U=U_0\,k\,\varepsilon/4$ | 5 V, $k=2$, 100 µm/m: 0.25 mV |
| Torque in a solid shaft | $\tau=16T/(\pi d^3)$ | 100 N·m, 40 mm: 7.96 MPa |
| Laser vibrometer | $\Delta f=2v/\lambda$ | 1 mm/s, 632.8 nm: 3.16 kHz |
| Encoder | $f=N\cdot n/60$ | 1024 pulses, 1500 rpm: 25.6 kHz |

## Limits

The pictures show the principle, not a real product. The ranges in the text are usual values; for a real sensor the data sheet counts. Two sensors that disagree are not a nuisance. They are information: either one is broken, or the fault shows itself in only one physical quantity. See [sensor fusion](#multi-fusion).
