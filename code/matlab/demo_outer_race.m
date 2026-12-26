%DEMO_OUTER_RACE  One real recording, from file to fault. Run it inside code/matlab of the website folder.
[x, fs] = audioread('../../data/real/mfpt/o1.wav');          % outer race fault, MFPT rig, 1500 rpm
b = bearing_frequencies(8, 0.235, 1.245, 0, 25);
[f, a] = envelope_spectrum(x, fs, [2000 6000]);
k = f > 10 & f < 400; [~, i] = max(a .* k);
fprintf('Highest line at %.1f Hz. Outer race fault expected at %.1f Hz.\n', f(i), b.BPFO);
F = signal_features(x(1:4096), fs, b.BPFO, b.BPFI, [2000 6000]);
disp(F)
% plot(f, a), xlim([0 400]), xlabel('Frequency (Hz)'), title('Envelope spectrum')
