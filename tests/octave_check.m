% Runs every MATLAB function on real windows and writes the results, to be compared with Python by octave_check.py.
addpath(fullfile(fileparts(mfilename('fullpath')), '..', 'code', 'matlab'));
S = load(fullfile(tempdir, 'octave_in.mat')); R = struct();
for i = 1:size(S.X, 2)
    x = S.X(:, i); F = signal_features(x, S.fs, S.bpfo, S.bpfi, S.band); R.(sprintf('f%d', i)) = struct2cell(F);
    R.(sprintf('e%d', i)) = [sample_entropy(x(1:1500)), dispersion_entropy(x), permutation_entropy(x, 5, 2), multiscale_dispersion_entropy(x, 6, 2, 5)];
    [f, A] = envelope_spectrum(x, S.fs, S.band); R.(sprintf('s%d', i)) = A;
end
R.names = strjoin(fieldnames(F)', ' '); R.mv = arrayfun(@(s) multivariate_dispersion_entropy(coarse_grain(S.X, s), 2, 4, 1, mean(S.X, 1), std(S.X, 1, 1)), 1:4);
b = bearing_frequencies(9, 7.94, 39.04, 10, 29.5); R.b = [b.BPFO b.BPFI b.BSF b.FTF];
save('-v7', fullfile(tempdir, 'octave_out.mat'), '-struct', 'R');
