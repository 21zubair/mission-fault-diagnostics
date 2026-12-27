/* Runs the workbench beside the page, so that the page stays quick. */
importScripts('dsp.js', 'metrics.js', 'feat.js', 'featx.js', 'featy.js', 'classify.js', 'nn.js', 'sensors.js', 'bench.js');
onmessage = e => Bench.handle(e.data, m => postMessage(m));
