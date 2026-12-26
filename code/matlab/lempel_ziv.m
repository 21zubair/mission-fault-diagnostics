function C = lempel_ziv(x)
%LEMPEL_ZIV  Lempel-Ziv 1976 complexity of the signal, read as 0 and 1 around its median: c(N) log2(N) / N.
x = double(x(:)); b = char('0' + (x > median(x)))'; n = numel(b); i = 0; c = 0;
while i < n
    k = 1;
    while i + k <= n && ~isempty(strfind(b(1:i+k-1), b(i+1:i+k))), k = k + 1; end %#ok<STREMP>
    c = c + 1; i = i + k;
end
C = c * log2(n) / n;
end
