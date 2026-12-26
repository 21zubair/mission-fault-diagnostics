function H = multiscale_dispersion_entropy(x, scales, m, c)
%MULTISCALE_DISPERSION_ENTROPY  One value for every scale 1 to scales. Azami et al. 2017, doi 10.1109/TBME.2017.2679136.
if nargin < 2, scales = 10; end
if nargin < 3, m = 3; end
if nargin < 4, c = 4; end
x = double(x(:)); mu = mean(x); sd = std(x, 1); H = zeros(1, scales);
for s = 1:scales, H(s) = dispersion_entropy(coarse_grain(x, s), m, c, 1, mu, sd); end
end
