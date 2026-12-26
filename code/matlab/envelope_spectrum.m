function [f, A, env] = envelope_spectrum(x, fs, band)
%ENVELOPE_SPECTRUM  Band-pass, envelope and spectrum of a vibration signal. No toolbox needed.
%   [f, A] = envelope_spectrum(x, fs, [2200 4200])
%   Without outputs it draws the result.
env = envelope_band(x, fs, band);
[f, A] = amplitude_spectrum(env, fs);
if nargout == 0
    plot(f, A), xlim([0 600]), grid on
    xlabel('Frequency (Hz)'), ylabel('Envelope amplitude')
end
end
