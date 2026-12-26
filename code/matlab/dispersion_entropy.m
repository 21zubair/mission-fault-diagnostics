function [H, p] = dispersion_entropy(x, m, c, tau, mu, sd)
%DISPERSION_ENTROPY  Rostaghi and Azami 2016, doi 10.1109/LSP.2016.2542881. 0 order, 1 disorder.
%   mu and sd are only needed for multiscale use, where those of the original signal are kept.
x = double(x(:));
if nargin < 2, m = 2; end
if nargin < 3, c = 6; end
if nargin < 4, tau = 1; end
if nargin < 5, mu = mean(x); sd = std(x, 1); end
z = dispersion_classes(x, c, mu, sd); n = numel(z) - (m - 1) * tau; k = zeros(n, 1);
for i = 1:m, k = k * c + z((1:n)' + (i - 1) * tau) - 1; end
p = accumarray(k + 1, 1, [c^m 1]) / n;
q = p(p > 0);
H = -sum(q .* log(q)) / log(c^m);
end
