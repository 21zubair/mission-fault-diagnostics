// Aircraft that can be flown on the page fly/. Sizes and masses are typical for the kind and rounded.
// kind 'wing': m mass kg, S wing area m², b span m, T thrust N at sea level (all engines) or P shaft power W with Ts thrust when standing, cd0, e, a0 zero-lift angle °, clm largest lift coefficient, flap extra lift, mdd Mach number where drag rises, v start speed m/s, h start height m, n load limit
// kind 'rotor': R rotor radius m, N rotors, P power W, cda flat-plate drag area m²
export const FLY = {
  trainer: { kind: 'wing', m: 1000, S: 16.2, b: 11, P: 120e3, Ts: 2900, cd0: .031, e: .76, a0: -2.5, clm: 1.5, flap: .6, mdd: .6, v: 55, h: 900, n: 3.8, roll: 1.3 },
  uav: { kind: 'wing', m: 1200, S: 11.5, b: 15, P: 86e3, Ts: 2600, cd0: .028, e: .85, a0: -3.5, clm: 1.5, flap: .3, mdd: .55, v: 42, h: 2500, n: 3, roll: 1 },
  gyro: null,
  amphibian: { kind: 'wing', m: 17000, S: 100, b: 28.6, P: 3.5e6, Ts: 56e3, cd0: .036, e: .78, a0: -3, clm: 1.7, flap: .7, mdd: .6, v: 85, h: 1200, n: 3, roll: .7 },
  turboprop: { kind: 'wing', m: 21000, S: 61, b: 27, P: 3.7e6, Ts: 76e3, cd0: .026, e: .8, a0: -3, clm: 1.6, flap: 1.1, mdd: .65, v: 130, h: 5000, n: 2.5, roll: .6 },
  bizjet: { kind: 'wing', m: 13000, S: 47, b: 19.5, T: 62e3, cd0: .021, e: .8, a0: -2, clm: 1.4, flap: .8, mdd: .82, v: 210, h: 10500, n: 2.5, roll: .8 },
  airliner: { kind: 'wing', m: 66000, S: 124, b: 35, T: 240e3, cd0: .02, e: .8, a0: -2, clm: 1.45, flap: 1.1, mdd: .8, v: 225, h: 10500, n: 2.5, roll: .45 },
  cargo: { kind: 'wing', m: 280000, S: 530, b: 64, T: 1.05e6, cd0: .02, e: .8, a0: -2, clm: 1.45, flap: 1.1, mdd: .85, v: 235, h: 9500, n: 2.5, roll: .3 },
  awacs: { kind: 'wing', m: 23000, S: 65, b: 24.5, P: 7.6e6, Ts: 120e3, cd0: .036, e: .78, a0: -2.5, clm: 1.6, flap: .9, mdd: .62, v: 135, h: 7000, n: 3, roll: .6 },
  wing: { kind: 'wing', m: 150000, S: 465, b: 52, T: 300e3, cd0: .0095, e: .85, a0: -1, clm: 1.15, flap: .2, mdd: .82, v: 235, h: 11500, n: 2, roll: .35 },
  fighter: { kind: 'wing', m: 19000, S: 78, b: 13.5, T: 230e3, cd0: .019, e: .75, a0: 0, clm: 1.7, flap: .4, mdd: .95, v: 240, h: 6000, n: 7, roll: 2.6, fast: true },
  sst: { kind: 'wing', m: 130000, S: 358, b: 25.6, T: 620e3, cd0: .0085, wave: .0032, e: .62, a0: 0, clm: 1.05, flap: 0, mdd: 1, v: 300, h: 13000, n: 2.5, roll: .5, fast: true, delta: true },
  heli: { kind: 'rotor', m: 6000, R: 7.3, N: 1, P: 1.9e6, cda: 2.6, h: 120, tilt: 24 },
  tandem: { kind: 'rotor', m: 13000, R: 9.1, N: 2, P: 5.5e6, cda: 5, h: 150, tilt: 20 },
  evtol: { kind: 'rotor', m: 2200, R: 1, N: 8, P: 1.05e6, cda: 1.5, h: 90, tilt: 18 },
  quad: { kind: 'rotor', m: .9, R: .12, N: 4, P: 420, cda: .012, h: 25, tilt: 32 }
};
delete FLY.gyro;
