function [f, A, env] = envelope_spectrum(x, fs, band)
%ENVELOPE_SPECTRUM  Band-pass, envelope and spectrum of a vibration signal.
%   [f, A] = envelope_spectrum(x, fs, [2200 4200])
%   Needs the Signal Processing Toolbox (butter, filtfilt, hilbert).
x = x(:) - mean(x);
[z, p, k] = butter(4, band / (fs/2), 'bandpass');
[sos, g] = zp2sos(z, p, k);
env = abs(hilbert(filtfilt(sos, g, x)));
e = env - mean(env);
N = numel(e);
w = 0.5 - 0.5*cos(2*pi*(0:N-1)'/N);          % Hann window
S = 2*abs(fft(e .* w)) / sum(w);
half = 1:floor(N/2);
f = (half - 1)' * fs / N;
A = S(half);
if nargout == 0
    plot(f, A), xlim([0 600]), grid on
    xlabel('Frequency (Hz)'), ylabel('Envelope amplitude')
end
end
