function F = signal_features(x, fs, bpfo, bpfi, band)
%SIGNAL_FEATURES  The 29 features of the website for one window.
%   F = signal_features(x(1:4096), fs, 81.1, 118.9, [2000 6000])
%   Leave out bpfo, bpfi and band to get the 25 features that need no machine data.
x = double(x(:)); n = numel(x); a = abs(x); z = (x - mean(x)) / std(x, 1); v = @(y) mean((y - mean(y)).^2);
F.mav = mean(a); F.rms = sqrt(mean(x.^2)); F.peak = max(a); F.p2p = max(x) - min(x); F.sra = mean(sqrt(a))^2;
F.skew = mean(z.^3); F.kurt = mean(z.^4); F.crest = F.peak / F.rms; F.shape = F.rms / F.mav; F.impulse = F.peak / F.mav; F.clear = F.peak / F.sra;
F.zcr = sum(x(2:end) .* x(1:end-1) < 0) * fs / (n - 1);
d1 = diff(x); d2 = diff(d1); F.mob = sqrt(v(d1) / v(x)); F.comp = sqrt(v(d2) / v(d1)) / F.mob;
[f, s] = amplitude_spectrum(x, fs); p = s.^2 / sum(s.^2); q = p(2:end);
F.fc = sum(p .* f); F.stdf = sqrt(sum(p .* (f - F.fc).^2)); F.rmsf = hypot(F.fc, F.stdf); F.sk4 = sum(p .* (f - F.fc).^4) / F.stdf^4;
F.flat = exp(mean(log(q + 1e-300))) / mean(q); F.low = sum(p(f < 1000)); F.high = sum(p(f >= 5000));
u = p(p > 0); F.se = -sum(u .* log(u)) / log(numel(p)); F.pe = permutation_entropy(x, 4); F.de = dispersion_entropy(x, 3, 4); F.lzc = lempel_ziv(x);
if nargin > 4
    e = envelope_band(x, fs, band); y = (e - mean(e)) / std(e, 1); F.ek = mean(y.^4);
    [g, b] = amplitude_spectrum(e, fs); b = b / mean(e); top = @(t) max(b(abs(g - t) <= max(2.5, g(2))));
    F.bpfo = top(bpfo); F.bpfi = top(bpfi); F.hio = top(bpfo) + top(2 * bpfo) + top(3 * bpfo);
end
end
