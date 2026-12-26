function [f, a] = amplitude_spectrum(x, fs)
%AMPLITUDE_SPECTRUM  Single-sided amplitude, mean removed, Hann window.
%   A sine of amplitude 1 gives a line of height 1.
x = double(x(:)); n = numel(x);
w = 0.5 - 0.5 * cos(2 * pi * (0:n-1)' / n);
X = abs(fft((x - mean(x)) .* w));
h = floor(n / 2);
a = X(1:h) * 2 / sum(w);
f = (0:h-1)' * fs / n;
end
