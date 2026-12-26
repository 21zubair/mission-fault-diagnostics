function b = bearing_frequencies(n, d, D, phi_deg, fr)
%BEARING_FREQUENCIES  Fault frequencies in Hz.
%   n rolling elements of diameter d on pitch diameter D, contact angle in degrees, fr shaft speed in Hz.
%   b = bearing_frequencies(8, 0.235, 1.245, 0, 25)    % MFPT rig at 1500 rpm
if nargin < 4, phi_deg = 0; end
if nargin < 5, fr = 1; end
g = d / D * cos(phi_deg * pi / 180);
b.BPFO = n * fr / 2 * (1 - g);
b.BPFI = n * fr / 2 * (1 + g);
b.BSF  = D * fr / (2 * d) * (1 - g^2);
b.FTF  = fr / 2 * (1 - g);
end
