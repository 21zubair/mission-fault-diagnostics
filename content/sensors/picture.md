# Light, picture and radar sensors

No glue, no cable, no contact. These sensors see a machine from outside, thousands of points at once.

[lab:sensorbook kind=picture]

## Pixels that measure vibration

A camera can see movement much smaller than a pixel, because an edge that moves by a hundredth of a pixel changes the grey value by about 1 %:

$$ \Delta I\approx-\frac{\partial I}{\partial x}\,\Delta x $$

Averaged over $n$ edge pixels the error falls with $1/\sqrt n$.

> **Worked example.** 500 mm wide picture, 2,000 pixels: 0.25 mm per pixel. With 0.01 pixel you see 2.5 µm. At 25 Hz this is 0.4 mm/s: enough to see unbalance, not enough for a bearing.

## Fast parts

The number of pictures per second must be more than twice the frequency, as with every sensor. A lamp that flashes in step with the shaft makes a turning wheel stand still. If it flashes a little slower, the wheel seems to creep.

## Which one through what?

| | Dark | Dust, steam | Through plastic | Through metal |
|---|---|---|---|---|
| Camera | no | no | clear only | no |
| Event camera | needs some light | no | clear only | no |
| Infrared | yes | partly | thin films | no |
| Radar | yes | yes | yes | no |
| Borescope | brings its light | no | no | goes through a hole |

## From a picture to a diagnosis

1. Same place, same light, same distance, with a scale.
2. Cut out the part.
3. Compare with the last picture: what is new?
4. Measure length and area of the damage in millimetres.
5. Follow the size over time. This is the input for [prognosis](#prognosis-indicator).

Networks for pictures: [CNN](#nets-cnn). Methods without touching: [laser](#sensing-laser), [video](#sensing-video), [radar](#radar-vibration).
