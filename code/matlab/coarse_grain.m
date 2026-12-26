function y = coarse_grain(X, s)
%COARSE_GRAIN  Mean of every s samples in each column, without overlap (Costa et al. 2002, doi 10.1103/PhysRevLett.89.068102).
n = floor(size(X, 1) / s); y = zeros(n, size(X, 2));
for j = 1:size(X, 2), y(:, j) = mean(reshape(X(1:n*s, j), s, n), 1)'; end
end
