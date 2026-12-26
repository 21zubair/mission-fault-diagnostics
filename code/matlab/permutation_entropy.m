function H = permutation_entropy(x, m, tau)
%PERMUTATION_ENTROPY  Bandt and Pompe 2002, doi 10.1103/PhysRevLett.88.174102. 0 order, 1 disorder.
if nargin < 2, m = 4; end
if nargin < 3, tau = 1; end
x = double(x(:)); n = numel(x) - (m - 1) * tau;
Y = zeros(n, m);
for i = 1:m, Y(:, i) = x((1:n) + (i - 1) * tau); end
[~, o] = sort(Y, 2);                              % equal values keep their order in time
k = (o - 1) * (m .^ (0:m-1))';
c = accumarray(k + 1, 1); p = c(c > 0) / n;
H = -sum(p .* log(p)) / log(factorial(m));
end
