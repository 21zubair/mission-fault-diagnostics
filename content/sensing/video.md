# Video that sees vibration

An ordinary camera can measure movements a hundred times smaller than a pixel. They are in the **brightness**: when an edge moves by a small bit, the pixels on the edge get slightly brighter or darker.

[lab:remote kind=motion]

## Why it works

If a picture $I(x)$ moves by a small $d$, then

$$ I(x-d)\approx I(x)-d\,\frac{\partial I}{\partial x}\quad\Rightarrow\quad d\approx-\frac{\Delta I}{\partial I/\partial x} $$

Each pixel gives a poor answer. A thousand pixels along the edge give a good one, because the noise falls with $\sqrt{1000}\approx32$. Where the picture has no edge, $\partial I/\partial x=0$ and nothing can be measured: that is why people stick patterns or dots on smooth machines.

> **Solved example.** A camera with 1,920 pixels looks at a pump frame 1 m wide: one pixel is 0.52 mm. With 0.01 pixel the finest movement is 5 µm. A frame that shakes with 4.5 mm/s at 25 Hz moves by $4.5\cdot\sqrt2/(2\pi\cdot25)=0.04$ mm $=40$ µm: visible to the computer, not to you.

## Motion magnification

Split the picture into waves of different size and direction. A movement is a change of their **phase**. Filter the phase around one frequency, multiply it by 50, and build the picture again: the pump now dances like rubber, and you see at once which foot is loose. The method comes from image research (Wu and others 2012, Wadhwa and others 2013) and is now sold in tools for maintenance.

## Rules

- **Frames a second** must be more than twice the highest frequency. 120 frames give 60 Hz. Bearings are far beyond that.
- A short exposure freezes the movement, but it needs much light. Lamps flicker at 100 or 120 Hz and pretend vibration.
- The camera shakes too. Keep something that surely stands still in the picture, and subtract its movement.
- Magnify only one band of frequencies. Otherwise you magnify noise and people walking by.

**Event cameras** go another way: each pixel reports only when its brightness changes, with a time stamp to a millionth of a second. That gives thousands of hertz from little data, and work on machine diagnosis with them has started.

Good for: loose feet, soft frames, pipes, cable trays, towers. A complete picture of the movement in ten minutes, where a hammer test would take a day. See [vibration of structures](#engineering-mechanics).
