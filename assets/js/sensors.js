/* All kinds of sensors for condition monitoring: what they measure, usual sampling, how to treat the signal, and words that give them away in file names.
   [id, name, family, measures, unit, usual sampling (Hz) from, to, touches the machine, finds, suggested steps, pattern] */
(function (root) {
  'use strict';
  const L = [
    ['acc', 'Accelerometer, piezoelectric (IEPE)', 'Vibration', 'acceleration of the housing', 'g', 10000, 100000, 1, 'bearings, gears, looseness: the first choice for fast machines', ['unmean'], /acc|vib|(^|[^a-z])a[xyz123]?\d?$|_de_|_fe_|_ba_|\bde\b|\bfe\b|drive.?end|fan.?end|beschl|time$|gear.*g\b|bearing|\bg\b/i],
    ['mems', 'Accelerometer, MEMS', 'Vibration', 'acceleration, down to 0 Hz', 'g', 100, 20000, 1, 'slow machines, wireless nodes, drones', ['unmean', 'detrend'], /mems|imu.*acc|adxl/i],
    ['vel', 'Velocity sensor (geophone)', 'Vibration', 'vibration velocity', 'mm/s', 1000, 5000, 1, 'overall condition after ISO 20816, unbalance, misalignment', ['unmean'], /vel(o|_|$)|mm.?s|geoph/i],
    ['ldv', 'Laser vibrometer', 'Vibration', 'surface velocity from a distance', 'mm/s', 10000, 200000, 0, 'hot, light or turning parts', ['unmean', 'despike'], /ldv|vibrom|laser/i],
    ['prox', 'Eddy current proximity probe', 'Movement', 'gap between shaft and bearing', 'µm', 1000, 20000, 0, 'orbits: rubs, oil whirl, bent shafts', ['unmean'], /prox|disp|gap|orbit|shaft.?[xy]/i],
    ['lvdt', 'Displacement transducer (LVDT)', 'Movement', 'position', 'mm', 10, 2000, 1, 'expansion, valve and blade position', ['detrend'], /lvdt|position|weg/i],
    ['tip', 'Blade tip timing', 'Movement', 'arrival time of each blade', 'µs', 1000000, 50000000, 0, 'cracked or vibrating blades', ['despike'], /tip.?tim|btt/i],
    ['enc', 'Encoder', 'Speed and angle', 'shaft angle', 'pulses', 1000, 200000, 0, 'speed ripple, transmission error', ['detrend'], /encod|angle|winkel/i],
    ['tach', 'Tachometer, key phasor', 'Speed and angle', 'one or more pulses per turn', 'rpm', 1000, 100000, 0, 'reference for order tracking and averaging', [], /tach|speed|rpm|keyph|drehz|puls/i],
    ['gyro', 'Gyroscope', 'Speed and angle', 'turning rate', '°/s', 100, 8000, 1, 'drones, robots, torsion', ['unmean'], /gyr|omega/i],
    ['ae', 'Acoustic emission sensor', 'Sound', 'elastic waves above 100 kHz', 'mV', 500000, 5000000, 1, 'cracks growing, poor lubrication, very slow bearings', ['highpass', 'envelope'], /(^|[^a-z])ae\d?([^a-z]|$)|acoustic.?em|emission/i],
    ['mic', 'Microphone', 'Sound', 'sound in air', 'Pa', 16000, 96000, 0, 'fans, engines, everything that cannot be touched', ['unmean', 'highpass'], /mic|sound|audio|akust|channel|noise|\bpa\b/i],
    ['array', 'Microphone array (acoustic camera)', 'Sound', 'direction of sound', 'Pa', 48000, 192000, 0, 'where the noise comes from', ['unmean', 'highpass'], /mic.*array|beamf/i],
    ['us', 'Ultrasound probe', 'Sound', 'sound from 20 to 100 kHz', 'dB', 80000, 400000, 0, 'leaks, lubrication, electrical discharge', ['highpass', 'envelope'], /ultra/i],
    ['tc', 'Thermocouple', 'Heat', 'temperature by contact', '°C', .1, 10, 1, 'bearings, exhaust gas, windings', ['despike', 'detrend'], /temp|therm|°c|egt|t\d{1,2}$/i],
    ['pt', 'Resistance thermometer (Pt100)', 'Heat', 'temperature by contact', '°C', .1, 10, 1, 'bearing and oil temperature', ['despike', 'detrend'], /pt.?100|rtd/i],
    ['ir', 'Infrared camera', 'Heat', 'heat picture of the surface', '°C', 1, 200, 0, 'loose contacts, hot bearings, blocked cooling', ['despike'], /infra|ir.?cam|thermo.?gra/i],
    ['pyro', 'Pyrometer', 'Heat', 'temperature from a distance', '°C', 1, 1000, 0, 'turbine blades, kilns', ['despike'], /pyro/i],
    ['cur', 'Current clamp', 'Electrical', 'motor current', 'A', 5000, 50000, 0, 'broken rotor bars, eccentricity, load changes', ['notch'], /curr|strom|amp|phase.?[123uvw]|(^|_)i[abcuvw]?$/i],
    ['volt', 'Voltage probe', 'Electrical', 'supply voltage', 'V', 5000, 50000, 1, 'supply faults, inverter faults', ['notch'], /volt|spann|(^|_)v[abcuvw]?$/i],
    ['flux', 'Stray flux coil', 'Electrical', 'magnetic field outside the motor', 'mT', 5000, 50000, 0, 'winding and rotor faults without opening the cabinet', ['notch'], /flux|magnet/i],
    ['pd', 'Partial discharge sensor', 'Electrical', 'small sparks in insulation', 'pC', 1000000, 100000000, 0, 'generators, cables, transformers', ['highpass'], /partial.?dis|\bpd\b/i],
    ['sv', 'Shaft voltage and bearing current', 'Electrical', 'current through the bearing', 'mA', 100000, 5000000, 1, 'electric erosion with inverters', ['highpass'], /shaft.?volt|bearing.?curr/i],
    ['torque', 'Torque transducer', 'Force', 'shaft torque', 'N m', 100, 10000, 1, 'tooth cracks, load, transmission errors', ['unmean'], /torq|dreh?mom|nm$/i],
    ['strain', 'Strain gauge', 'Force', 'stretching of the surface', 'µm/m', 100, 10000, 1, 'tooth root stress, blades, towers', ['unmean', 'detrend'], /strain|dehn|stress/i],
    ['fbg', 'Optical fibre (Bragg grating)', 'Force', 'strain and heat along a fibre', 'pm', 10, 5000, 1, 'blades, ring gears, strong magnetic fields', ['detrend'], /fbg|bragg|fib(er|re)/i],
    ['load', 'Load cell', 'Force', 'force', 'N', 10, 5000, 1, 'cutting force, bearing load', ['unmean'], /force|load|kraft|(^|_)f[xyz]$/i],
    ['press', 'Pressure sensor', 'Flow', 'static or changing pressure', 'bar', 10, 50000, 1, 'pumps, cylinders, compressors, combustion', ['unmean'], /press|druck|bar$|p\d{1,2}$|ps\d/i],
    ['flow', 'Flow meter', 'Flow', 'volume or mass per time', 'm³/h', 1, 100, 1, 'pump wear, leaks', ['despike'], /flow|durchfl|fs\d/i],
    ['wind', 'Anemometer, lidar', 'Flow', 'wind speed and direction', 'm/s', 1, 50, 0, 'expected power of a wind turbine', ['despike'], /wind|anemo/i],
    ['debris', 'Oil debris counter', 'Oil', 'metal particles by size', 'count', .01, 1, 1, 'gear and bearing spalls: counts before vibration rises', ['despike'], /debris|partic|partik|fe.?ppm/i],
    ['visc', 'Viscosity and water in oil', 'Oil', 'state of the lubricant', 'cSt', .01, 1, 1, 'ageing oil, water, dilution', ['despike'], /visc|water|moist|oil/i],
    ['chip', 'Chip detector (magnetic plug)', 'Oil', 'metal chips', 'yes or no', .01, 1, 1, 'last warning in helicopters and engines', [], /chip/i],
    ['gas', 'Gas and exhaust sensor', 'Chemistry', 'gases from combustion or insulation', 'ppm', .1, 10, 0, 'engines, transformers', ['despike'], /gas|nox|co2|\bppm/i],
    ['hum', 'Humidity sensor', 'Chemistry', 'water in air', '%', .1, 1, 0, 'corrosion risk during storage', ['despike'], /humid|feucht/i],
    ['cam', 'Camera', 'Pictures', 'visible light', 'pixel', 1, 1000, 0, 'wear, cracks, leaks', [], /cam|image|video/i],
    ['bor', 'Borescope', 'Pictures', 'pictures from inside', 'pixel', 1, 60, 1, 'turbine blades, cylinders, gearbox teeth', [], /bores|endos/i],
    ['radar', 'Radar', 'Pictures', 'distance and vibration with radio waves', 'µm', 1000, 10000, 0, 'vibration through dust and steam', ['unmean'], /radar|mmwave/i],
    ['event', 'Event camera', 'Pictures', 'only changing pixels', 'events', 1000, 1000000, 0, 'fast vibration of light parts', [], /event|dvs/i],
    ['pow', 'Power meter', 'Process', 'electric power', 'kW', .1, 1000, 0, 'load and efficiency', ['despike'], /power|leist|kw$|eps/i],
    ['scada', 'Control system data (SCADA)', 'Process', 'slow mean values of everything', 'mixed', .001, 1, 0, 'long trends, comparison with sister machines', ['despike'], /scada|avg|mean/i],
    ['gps', 'GPS and altitude', 'Process', 'position, height', 'm', 1, 20, 0, 'flight state of drones and aircraft', ['detrend'], /gps|alt(itude)?$|lat$|lon$/i],
    ['fuel', 'Fuel flow and engine data', 'Process', 'fuel, shaft speeds, ratios', 'mixed', .1, 100, 0, 'engine performance and remaining life', ['despike'], /fuel|n1|n2|epr|phi/i],
    ['humn', 'Operator notes and work orders', 'Knowledge', 'words', 'text', 0, 0, 0, 'history, causes, repairs', [], /note|comment|text|remark/i],
    ['other', 'Something else', 'Other', 'not known', '', 0, 0, 0, '', ['unmean'], /$^/]
  ].map(([id, name, family, what, unit, lo, hi, touch, finds, steps, re]) => ({ id, name, family, what, unit, lo, hi, touch: !!touch, finds, steps, re }));
  /* a guess from the name of the channel, then from the sampling rate */
  function guess(name, fs, file = '') { const order = ['tach', 'mems', 'ae', 'pt', 'tc', 'debris', 'sv', 'pd', 'ldv', 'tip', 'us', 'array', 'ir', 'fbg', ...L.map(s => s.id)]; const plain = String(name).replace(/\[\d+\]$/, '').trim(), S = Object.fromEntries(L.map(s => [s.id, s])); for (const q of [plain, file]) for (const id of order) if (q && S[id].re.test(q) && !(q === file && /^(acc|tc|cur|volt|press|load|mic)$/.test(id) && !/vib|acc|curr|temp|press|sound|audio|torq/i.test(q))) return { id, sure: q === plain && !/^(column|channel|array|sound|ch)\b/i.test(plain) }; return { id: fs >= 3000 || !fs ? 'acc' : fs < 20 ? 'scada' : 'mems', sure: false }; }
  root.Sensors = { LIST: L, by: Object.fromEntries(L.map(s => [s.id, s])), guess, families: [...new Set(L.map(s => s.family))] }; if (typeof module !== 'undefined') module.exports = root.Sensors;
})(typeof window !== 'undefined' ? window : globalThis);
