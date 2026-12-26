function H = sample_entropy(x, m, r)
%SAMPLE_ENTROPY  Richman and Moorman 2000, doi 10.1152/ajpheart.2000.278.6.H2039. r is a fraction of the standard deviation.
if nargin < 2, m = 2; end
if nargin < 3, r = 0.2; end
x = double(x(:)); tol = r * std(x, 1); n = numel(x) - m; A = 0; B = 0;
for i = 1:n-1
    j = (i+1:n)'; d = zeros(numel(j), 1);
    for k = 0:m-1, d = max(d, abs(x(j + k) - x(i + k))); end
    b = d <= tol; B = B + sum(b); A = A + sum(b & abs(x(j + m) - x(i + m)) <= tol);
end
H = -log(A / B);
end
