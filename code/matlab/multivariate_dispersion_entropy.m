function H = multivariate_dispersion_entropy(X, m, c, tau, mu, sd)
%MULTIVARIATE_DISPERSION_ENTROPY  One value for all channels together; one column per channel.
%   Azami, Fernandez and Escudero 2019 (mvMDE), doi 10.3390/e21090913: at every moment, all choices of m out of
%   the m*p embedded values are counted as patterns, so relations between channels count too.
X = double(X); p = size(X, 2);
if nargin < 2, m = 2; end
if nargin < 3, c = 4; end
if nargin < 4, tau = 1; end
if nargin < 5, mu = mean(X, 1); sd = std(X, 1, 1); end
n = size(X, 1) - (m - 1) * tau; E = zeros(n, m * p);
for j = 1:p
    z = dispersion_classes(X(:, j), c, mu(j), sd(j)) - 1;
    for i = 1:m, E(:, (j - 1) * m + i) = z((1:n)' + (i - 1) * tau); end
end
C = nchoosek(1:m*p, m); w = (c .^ (m-1:-1:0))'; q = zeros(c^m, 1);
for i = 1:size(C, 1), q = q + accumarray(E(:, C(i, :)) * w + 1, 1, [c^m 1]); end
q = q(q > 0) / sum(q);
H = -sum(q .* log(q)) / log(c^m);
end
