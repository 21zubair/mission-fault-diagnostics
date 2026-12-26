function e = envelope_band(x, fs, band)
%ENVELOPE_BAND  Envelope of the band [low high] in Hz, with soft band edges. No toolbox needed.
x = double(x(:)); n = numel(x);
k = (0:n-1)'; f = min(k, n - k) * fs / n;
lo = band(1); hi = band(2); s = max(4 * fs / n, 0.08 * (hi - lo));
g = ones(n, 1);
a = f < lo; g(a) = 0.5 + 0.5 * cos(pi * min((lo - f(a)) / s, 1));
b = f > hi; g(b) = 0.5 + 0.5 * cos(pi * min((f(b) - hi) / s, 1));
X = fft(x - mean(x)) .* g;
h = zeros(n, 1); h(1) = 1;                        % analytic signal
if mod(n, 2) == 0, h(2:n/2) = 2; h(n/2 + 1) = 1; else, h(2:(n+1)/2) = 2; end
e = abs(ifft(X .* h));
end
