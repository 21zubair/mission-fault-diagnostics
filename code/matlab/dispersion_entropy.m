function [H, p] = dispersion_entropy(x, m, c, tau)
%DISPERSION_ENTROPY  Normalised dispersion entropy (Rostaghi and Azami, 2016).
%   H = dispersion_entropy(x, 2, 6, 1)
if nargin < 2, m = 2; end
if nargin < 3, c = 6; end
if nargin < 4, tau = 1; end
x = x(:);
y = 0.5 * erfc(-(x - mean(x)) / (std(x, 1) * sqrt(2)));   % normal distribution curve
z = min(max(round(c*y + 0.5), 1), c);                    % classes 1..c
n = numel(z) - (m-1)*tau;
code = zeros(n, 1);
for k = 0:m-1
    code = code*c + z((1:n)' + k*tau) - 1;               % pattern number
end
p = accumarray(code + 1, 1, [c^m 1]) / n;
q = p(p > 0);
H = -sum(q .* log(q)) / log(c^m);
end
