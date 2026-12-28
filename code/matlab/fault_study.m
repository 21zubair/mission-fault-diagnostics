function R = fault_study(folder, fs, varargin)
%FAULT_STUDY  A complete fault diagnosis study: features of four domains, features in sequence, honest test, ablation.
%   The same steps as the Workbench of the website and as fault_study.py, with the same numbers. No toolbox is needed.
%
%   fault_study                          the real bearing recordings of the repository (about 3 minutes)
%   fault_study('my_data', 12000)        your own data: one sub-folder for each class, files .mat, .csv, .txt or .wav
%   fault_study('my_data', 12000, 'win', 1024, 'overlap', 0.5, 'per_file', 60, 'views', {'scale','hier'}, 'most', 10, 'channels', [1 2])
%
%   views: 'scale' averages of 2 to 5 samples, 'hier' low and high branches, 'band' four frequency bands, 'env' envelope
%   The tables go to the folder "results": features.csv, sequence.csv, ablation.csv. R holds everything.
%   Your own filters go into the function PREPARE below.
if nargin < 1, folder = ''; end
if nargin < 2, fs = []; end
o = struct('win', 2048, 'overlap', 0, 'per_file', 30, 'views', {{'scale', 'band'}}, 'most', 15, 'channels', 1, 'folds', 5, 'out', 'results');
if nargin < 1, o.per_file = 15; end
for i = 1:2:numel(varargin), o.(varargin{i}) = varargin{i + 1}; end
if isempty(folder), S = demo_data(); else, S = read_folder(folder, fs, o.channels); end
if ~exist(o.out, 'dir'), mkdir(o.out); end

fprintf('1. Windows and features\n'); [X, names, dom, view, cls, rec] = build(S, o);
classes = sort(unique(cls)); [~, y] = ismember(cls, classes); y = y(:); K = numel(classes);
if K < 2, error('At least two classes are needed.'); end
F = recording_folds(y, rec, o.folds); how = 'whole recordings are kept apart';
if isempty(F), F = time_folds(rec, o.folds); how = 'other parts of time of the same recordings'; end
fprintf('   %d windows, %d features, %d classes, %d tests: %s\n', size(X, 1), numel(names), K, size(F, 2), how);
write_table(fullfile(o.out, 'features.csv'), [names {'recording', 'class'}], [num2cell(X) arrayfun(@(r) sprintf('R%d', r), rec, 'UniformOutput', false) cls(:)]);

fprintf('2. Features in sequence\n'); [m, s] = scaling(X); Z = (X - m) ./ s; keep = [];
for j = find(std(X, 1, 1) > 1e-12 * (abs(mean(X, 1)) + 1e-12))                       % throw out constants and copies
    if isempty(keep) || max(abs(Z(:, keep)' * Z(:, j) / size(Z, 1))) <= .99, keep(end + 1) = j; end %#ok<AGROW>
end
[~, votes] = honest_test(X, y, rec, K, F, o.most, keep); [n, order, hist] = add_in_sequence(Z(:, keep), y, rec, K, o.most); order = keep(order);
T = cell(numel(order), 6);
for i = 1:numel(order)
    T(i, :) = {i, names{order(i)}, dom{order(i)}, hist(i), votes(order(i)), i <= n}; fprintf('   %2d. %-52s inner macro F1 %.3f%s\n', i, names{order(i)}, hist(i), repmat('   (no gain)', 1, i > n));
end
write_table(fullfile(o.out, 'sequence.csv'), {'order', 'feature', 'domain', 'inner_macro_f1', 'share_of_tests', 'kept'}, T);

fprintf('3. Result and ablation\n'); D = {'time', 'freq', 'tf', 'cx'; 'Time', 'Frequency', 'Time-frequency', 'Entropy and complexity'}; D = D(:, ismember(D(1, :), dom)); all_ = 1:numel(names); G = size(D, 2);
V = {'Your choice', 'Everything', all_, o.most};
for d = D, V(end + 1, :) = {'One domain alone', ['Only: ' d{2}], find(strcmp(dom, d{1})), o.most}; end %#ok<AGROW>
for d = D, V(end + 1, :) = {'One domain taken away', ['Without: ' d{2}], find(~strcmp(dom, d{1})), o.most}; end %#ok<AGROW>
for g = 1:G - 1, V(end + 1, :) = {'Domains added one after the other', strjoin(D(2, 1:g), ' + '), find(ismember(dom, D(1, 1:g))), o.most}; end %#ok<AGROW>
VN = struct('scale', 'Scales 2 to 5', 'hier', 'Hierarchy', 'band', 'Four frequency bands', 'env', 'Envelope');
for v = o.views, V(end + 1, :) = {'Other versions of the window', ['Without: ' VN.(v{1})], find(~strcmp(view, v{1})), o.most}; end %#ok<AGROW>
if ~isempty(o.views), V(end + 1, :) = {'Other versions of the window', 'Only the window itself', find(strcmp(view, '')), o.most}; end
for k = setdiff([2 5 10 20], o.most), V(end + 1, :) = {'Number of features', sprintf('At most %d features', k), all_, k}; end %#ok<AGROW>
A = zeros(size(V, 1), size(F, 2)); T = cell(size(V, 1), 7);
for i = 1:size(V, 1)
    A(i, :) = honest_test(X, y, rec, K, F, V{i, 4}, V{i, 3}); T(i, :) = {V{i, 1}, V{i, 2}, numel(V{i, 3}), mean(A(i, :)), std(A(i, :), 1), mean(A(i, :)) - mean(A(1, :)), sum(A(i, :) < A(1, :) - 1e-9)};
    fprintf('   %-46s %5.1f %% (%4.1f)   %+5.1f   worse in %d of %d tests\n', V{i, 2}, 100 * T{i, 4}, 100 * T{i, 5}, 100 * T{i, 6}, T{i, 7}, size(F, 2));
end
write_table(fullfile(o.out, 'ablation.csv'), {'group', 'variant', 'features', 'macro_f1', 'spread', 'change', 'worse_in_tests'}, T);
R = struct('classes', {classes}, 'names', {names}, 'X', X, 'y', y, 'rec', rec, 'order', {names(order)}, 'kept', n, 'variants', {V(:, 2)'}, 'ablation', A);
fprintf('Done. Look into the folder %s\n', o.out);
end

% ------------------------------------------------------------------ your own steps
function [y, fs] = prepare(x, fs)
y = x - mean(x);
end

% ------------------------------------------------------------------ data
function S = demo_data()
here = fileparts(mfilename('fullpath')); p = fullfile(here, '..', '..', 'data', 'real'); J = fileread(fullfile(p, 'mfpt.json')); S = struct('name', {}, 'cls', {}, 'fs', {}, 'x', {});
for id = {'h1', 'h2', 'h3', 'o1', 'o2', 'o3', 'ov4', 'iv1', 'iv4', 'iv6'}
    t = regexp(J, ['"id":\s*"' id{1} '"[^}]*?"scale":\s*([-+.\deE]+)'], 'tokens', 'once'); x = read_wav(fullfile(p, 'mfpt', [id{1} '.wav'])) * str2double(t{1});
    c = struct('h', 'healthy', 'o', 'outer race', 'i', 'inner race'); S(end + 1) = struct('name', id{1}, 'cls', c.(id{1}(1)), 'fs', 24414, 'x', {{x}}); %#ok<AGROW>
end
end

function [x, fs] = read_wav(f)
h = fopen(f, 'r', 'l'); fseek(h, 24, -1); fs = fread(h, 1, 'uint32'); fseek(h, 44, -1); x = fread(h, inf, 'int16'); fclose(h);
end

function S = read_folder(folder, fs, channels)
S = struct('name', {}, 'cls', {}, 'fs', {}, 'x', {}); L = dir(folder); L = L([L.isdir] & ~ismember({L.name}, {'.', '..'}));
for d = sort({L.name})
    Q = dir(fullfile(folder, d{1}));
    for f = sort({Q(~[Q.isdir]).name})
        p = fullfile(folder, d{1}, f{1}); [~, ~, e] = fileparts(p); r = fs;
        switch lower(e)
            case '.wav', [M, r] = audioread(p);
            case '.mat', q = load(p); M = biggest(q);
            case {'.csv', '.txt'}, M = dlmread(p); %#ok<DLMRD>  a file with only numbers
            otherwise, continue
        end
        if isempty(r), error('%s does not tell its sampling rate. Call fault_study(folder, fs).', f{1}); end
        if size(M, 1) < size(M, 2), M = M'; end
        S(end + 1) = struct('name', f{1}, 'cls', d{1}, 'fs', r, 'x', {num2cell(double(M(:, channels)), 1)}); %#ok<AGROW>
    end
end
if isempty(S), error('No recordings found. Make one sub-folder for each class in %s.', folder); end
end

function M = biggest(q)
M = []; 
for f = fieldnames(q)'
    v = q.(f{1}); if isstruct(v) && isscalar(v), v = biggest(v); end
    if isnumeric(v) && numel(v) > numel(M), M = v; end
end
end

function [X, names, dom, view, cls, rec] = build(S, o)
X = []; cls = {}; rec = [];
for r = 1:numel(S)
    Y = cell(size(S(r).x)); for c = 1:numel(Y), [Y{c}, g] = prepare(S(r).x{c}(:), S(r).fs); end
    n = min(cellfun(@numel, Y)); hop = max(1, round(o.win * (1 - o.overlap))); every = floor((n - o.win) / hop) + 1; k = min(max(every, 0), o.per_file);
    for i = 0:k - 1
        a = floor(i * every / k) * hop; row = []; names = {}; dom = {}; view = {};
        for c = 1:numel(Y)
            [v, nn, dd, ww] = window_features(Y{c}(a + (1:o.win)), g, o.views); if numel(Y) > 1, nn = strcat(sprintf('channel %d:_', c), nn); nn = strrep(nn, ':_', ': '); end
            row = [row v]; names = [names nn]; dom = [dom dd]; view = [view ww]; %#ok<AGROW>
        end
        X = [X; row]; cls{end + 1} = S(r).cls; rec(end + 1, 1) = r; %#ok<AGROW>
    end
    fprintf('  %s: %d windows, class %s\n', S(r).name, k, S(r).cls);
end
if isempty(X), error('The recordings are shorter than one window.'); end
end

% ------------------------------------------------------------------ features
function [v, names, dom, view] = window_features(x, fs, chosen)
    names = {'Mean absolute value', 'Root mean square', 'Peak', 'Peak to peak', 'Square root amplitude', 'Skewness', 'Kurtosis', ...
        'Crest factor', 'Shape factor', 'Impulse factor', 'Clearance factor', 'Zero crossing rate', 'Hjorth mobility', 'Hjorth complexity', ...
        'Frequency centre', 'RMS frequency', 'Frequency spread', 'Spectral kurtosis (shape)', 'Spectral flatness', 'Share below 1 kHz', ...
        'Share above 5 kHz', 'Spectral entropy', 'Permutation entropy', 'Dispersion entropy', 'Lempel-Ziv complexity', ...
        'Sixth moment (hyperflatness)', 'Mean step length', 'Slope sign changes', 'Willison amplitude', ...
        'Entropy of the time-frequency map', 'Flatness of the time-frequency map', 'Kurtosis of the power over time', ...
        'Largest spectral kurtosis', 'Frequency of the largest spectral kurtosis', 'Movement of the spectral centre', ...
        'Wavelet packet energy, band 1', 'Wavelet packet energy, band 2', 'Wavelet packet energy, band 3', 'Wavelet packet energy, band 4', ...
        'Wavelet packet energy, band 5', 'Wavelet packet energy, band 6', 'Wavelet packet energy, band 7', 'Wavelet packet energy, band 8', ...
        'Wavelet packet energy entropy', 'Sample entropy', 'Multiscale dispersion entropy', 'Multiscale permutation entropy', ...
        'Slope entropy', 'Increment entropy', 'Higuchi fractal dimension', 'Katz fractal dimension', 'Petrosian fractal dimension'};
f = merge(merge(time_features(x, fs), frequency_features(x, fs)), merge(time_frequency_features(x, fs), entropy_features(x, fs, true)));
v = zeros(1, numel(names)); dom = cell(1, numel(names)); view = repmat({''}, 1, numel(names));
for i = 1:numel(names), q = f(names{i}); v(i) = q{1}; dom{i} = q{2}; end
W = versions(x, fs, chosen); order = names;
for k = 1:size(W, 1)
    if numel(W{k, 3}) < 64, continue, end
    f = merge(time_features(W{k, 3}, W{k, 4}), entropy_features(W{k, 3}, W{k, 4}, false));
    for i = 1:numel(order)
        if ~isKey(f, order{i}), continue, end
        q = f(order{i}); v(end + 1) = q{1}; names{end + 1} = [order{i} ', ' W{k, 2}]; view{end + 1} = W{k, 1}; %#ok<AGROW>
        if strcmp(W{k, 1}, 'band'), dom{end + 1} = 'tf'; else, dom{end + 1} = q{2}; end %#ok<AGROW>
    end
end
v(~isfinite(v)) = 0;
end

function W = versions(x, fs, chosen)                                                 % the same window, seen in another way
W = {}; low = @(u) (u(1:end-1) + u(2:end)) / 2; high = @(u) (u(1:end-1) - u(2:end)) / 2;
if any(strcmp(chosen, 'scale')), for s = 2:5, W(end + 1, :) = {'scale', sprintf('scale %d', s), tidy(coarse_grain(x, s)), fs / s}; end, end %#ok<AGROW>
if any(strcmp(chosen, 'hier'))
    for b = {'low', 'high', 'low-low', 'low-high', 'high-low', 'high-high'}
        u = x; for p = strsplit(b{1}, '-'), if strcmp(p{1}, 'low'), u = low(u); else, u = high(u); end, end
        W(end + 1, :) = {'hier', ['branch ' b{1}], tidy(u), fs}; %#ok<AGROW>
    end
end
if any(strcmp(chosen, 'band')), P = wavelet_packets(x, 2); for i = 1:4, W(end + 1, :) = {'band', sprintf('band %d of 4', i), P{i}, fs / 4}; end, end %#ok<AGROW>
if any(strcmp(chosen, 'env'))
    n = 2^nextpow2(numel(x)); g = zeros(n, 1); g([1 n/2+1]) = 1; g(2:n/2) = 2; e = abs(ifft(fft(x, n) .* g)); e = e(1:numel(x)); W(end + 1, :) = {'env', 'of the envelope', e - mean(e), fs};
end
end

function y = tidy(y)                                                                % equal values stay equal in spite of rounding
q = max(abs(y)) * 1e-12; if q == 0, q = 1; end
y = floor(y / q + .5) * q;
end

function f = pack(dom, varargin)
f = containers.Map(); for i = 1:2:numel(varargin), f(varargin{i}) = {varargin{i + 1}, dom}; end
end

function a = merge(a, b)
for k = keys(b), a(k{1}) = b(k{1}); end
end

function f = time_features(x, fs)
a = abs(x); d = diff(x); s = std(x, 1); n = numel(x); r = sqrt(mean(x.^2)); p = max(a); m = mean(a); q = mean(sqrt(a))^2; if s == 0, z = x - mean(x); else, z = (x - mean(x)) / s; end
mob = sqrt(var(d, 1) / var(x, 1)); u = d(1:end-1) .* d(2:end);
f = pack('time', 'Mean absolute value', m, 'Root mean square', r, 'Peak', p, 'Peak to peak', max(x) - min(x), 'Square root amplitude', q, 'Zero crossing rate', sum(x(2:end) .* x(1:end-1) < 0) * fs / (n - 1), ...
    'Hjorth mobility', mob, 'Mean step length', sum(abs(d)) / (n - 1), 'Slope sign changes', sum(u < 0) / (n - 2), 'Willison amplitude', sum(abs(d) > s) / (n - 1), 'Skewness', mean(z.^3), 'Kurtosis', mean(z.^4), ...
    'Crest factor', p / r, 'Shape factor', r / m, 'Impulse factor', p / m, 'Clearance factor', p / q, 'Hjorth complexity', sqrt(var(diff(d), 1) / var(d, 1)) / mob, 'Sixth moment (hyperflatness)', mean(z.^6));
end

function f = frequency_features(x, fs)
[g, a] = amplitude_spectrum(x, fs); g = g(:); p = a(:).^2 / sum(a.^2); c = sum(p .* g); s = sqrt(sum(p .* (g - c).^2)); q = p(2:end);
f = pack('freq', 'Frequency centre', c, 'RMS frequency', hypot(c, s), 'Frequency spread', s, 'Spectral kurtosis (shape)', sum(p .* (g - c).^4) / s^4, 'Spectral flatness', exp(mean(log(q + 1e-300))) / mean(q), ...
    'Share below 1 kHz', sum(p(g < 1000)), 'Share above 5 kHz', sum(p(g >= 5000)), 'Spectral entropy', disorder(p, numel(p)));
end

function f = time_frequency_features(x, fs)
n = 128; h = 32; w = .5 - .5 * cos(2 * pi * (0:n-1)' / n); k = floor((numel(x) - n) / h) + 1; T = zeros(64, k);
for i = 1:k, u = abs(fft(x((i - 1) * h + (1:n)') .* w)).^2; T(:, i) = u(1:64); end
P = T / sum(T(:)); q = P(2:end, :); q = q(:); sk = mean(T.^2, 2) ./ max(mean(T, 2).^2, 1e-300) - 2; [t, j] = max(sk(3:63)); c = ((0:63) * T) ./ sum(T, 1) * fs / n;
e = cellfun(@(b) sum(b.^2), wavelet_packets(x, 3)); e = e / sum(e);
f = pack('tf', 'Entropy of the time-frequency map', disorder(P(:), numel(P)), 'Flatness of the time-frequency map', exp(mean(log(q + 1e-300))) / mean(q), 'Kurtosis of the power over time', kurt(sum(T, 1)), ...
    'Largest spectral kurtosis', t, 'Frequency of the largest spectral kurtosis', (j + 1) * fs / n, 'Movement of the spectral centre', std(c, 1), 'Wavelet packet energy entropy', disorder(e, 8));
for i = 1:8, f(sprintf('Wavelet packet energy, band %d', i)) = {e(i), 'tf'}; end
end

function f = entropy_features(x, ~, whole)
d = diff(x); s = std(x, 1); n = numel(x); k = zeros(size(d)); k(d > .001 * s) = 1; k(d > s) = 2; k(d < -.001 * s) = -1; k(d < -s) = -2; g = sign(d) .* min(4, floor(abs(d) * 4 / std(d, 1)));
lk = zeros(1, 10); ll = lk;                                                          % Higuchi
for j = 1:10
    L = 0; for m = 0:j - 1, q = floor((n - 1 - m) / j); L = L + sum(abs(diff(x(m + 1 + (0:q) * j)))) * (n - 1) / (q * j) / j; end
    lk(j) = log(1 / j); ll(j) = log(L / j);
end
L = sum(abs(d)); far = max(abs(x - x(1))); l = log10(n - 1); p = log10(n); turns = sum(d(2:end) .* d(1:end-1) < 0); lk = lk - mean(lk);
f = pack('cx', 'Permutation entropy', permutation_entropy(x, 4), 'Dispersion entropy', dispersion_entropy(x, 3, 4), 'Lempel-Ziv complexity', lempel_ziv(x), 'Sample entropy', sampen(x(1:min(end, 1024))), ...
    'Slope entropy', disorder(accumarray((k(1:n-3) + 2) * 25 + (k(2:n-2) + 2) * 5 + k(3:n-1) + 3, 1), 125), 'Increment entropy', disorder(accumarray((g(1:end-1) + 4) * 9 + g(2:end) + 5, 1), 81), ...
    'Higuchi fractal dimension', sum(lk .* (ll - mean(ll))) / sum(lk.^2), 'Katz fractal dimension', l / (l + log10(far / L)), 'Petrosian fractal dimension', p / (p + log10(n / (n + .4 * turns))));
if whole
    f('Multiscale dispersion entropy') = {mean(arrayfun(@(q) dispersion_entropy(coarse_grain(x, q), 2, 6), 1:5)), 'cx'}; f('Multiscale permutation entropy') = {mean(arrayfun(@(q) permutation_entropy(coarse_grain(x, q), 4), 1:5)), 'cx'};
end
end

function h = sampen(x)
r = .2 * std(x, 1); n = numel(x); a = 0; b = 0;
for k = 1:n - 3
    c = abs(x(1:n-k) - x(1+k:n)) <= r; m = c(1:end-2) & c(2:end-1); a = a + sum(m); b = b + sum(m & c(3:end));
end
if b, h = log(a / b); else, h = log(max(a, 1)); end
end

function h = disorder(p, most)
p = p(p > 0); p = p / sum(p); h = -sum(p .* log(p)) / log(most);
end

function k = kurt(a)
a = a(:) - mean(a); k = numel(a) * sum(a.^4) / max(sum(a.^2)^2, 1e-300);
end

function B = wavelet_packets(x, levels)                                              % Daubechies 4, bands in order of frequency
lo = [-0.010597401785069032 0.0328830116668852 0.030841381835560764 -0.18703481171909309 -0.027983769416859854 0.6308807679298589 0.7148465705529157 0.2303778133088965]; hi = fliplr(lo) .* [-1 1 -1 1 -1 1 -1 1]; B = {x(:)};
for l = 1:levels
    C = {}; for i = 1:numel(B), a = half(B{i}, lo); d = half(B{i}, hi); if mod(i, 2), C = [C {a d}]; else, C = [C {d a}]; end, end, B = C; %#ok<AGROW>
end
end

function y = half(x, f)
n = numel(x); y = zeros(floor(n / 2), 1); i = (0:numel(y) - 1)';
for j = 0:7, y = y + f(j + 1) * x(mod(2 * i + 4 - j, n) + 1); end
end

% ------------------------------------------------------------------ learning, written out so that you can read it
function [m, s] = scaling(A)
m = mean(A, 1); s = std(A, 1, 1); s(s == 0) = 1;
end

function P = lda(X, y, K, Z)                                                         % linear discriminant with a small ridge
d = size(X, 2); M = zeros(K, d); n = zeros(1, K); for k = 1:K, M(k, :) = mean(X(y == k, :), 1); n(k) = sum(y == k); end
R = X - M(y, :); W = (R' * R / (size(X, 1) - K) + .05 * eye(d)) \ M'; T = Z * W + log(n / size(X, 1)) - .5 * sum(M' .* W, 1); T = exp(T - max(T, [], 2)); P = T ./ sum(T, 2);
end

function f = macro_f1(y, p, K)
f = 0; for k = 1:K, n = sum(y == k) + sum(p == k); if n, f = f + 2 * sum(y == k & p == k) / n / K; end, end
end

function S = mrmr(X, y, top)                                                         % useful and not repeated
[n, p] = size(X); C = zeros(n, p); for j = 1:p, s = sort(X(:, j)); C(:, j) = sum(cumprod(double(X(:, j) >= s(floor((1:7) * n / 8) + 1)'), 2), 2) + 1; end
rel = zeros(1, p); for j = 1:p, rel(j) = mutual(C(:, j), y); end
red = zeros(1, p); S = []; free = true(1, p);
while any(free) && numel(S) < top
    v = rel - red / max(1, numel(S)); v(~free) = -inf; j = find(v >= max(v) - 1e-12, 1); S(end + 1) = j; free(j) = false; %#ok<AGROW>
    if numel(S) < top, for i = find(free), red(i) = red(i) + mutual(C(:, i), C(:, j)); end, end
end
end

function m = mutual(a, b)
J = accumarray([a b], 1); n = numel(a); E = sum(J, 2) * sum(J, 1); k = J > 0; m = sum(J(k) / n .* log(J(k) * n ./ E(k)));
end

function F = recording_folds(y, rec, n)                                              % one column for each test, true = test window
F = []; K = max(y); by = cell(1, K); for k = 1:K, by{k} = unique(rec(y == k), 'stable'); end
m = min(n, min(cellfun(@numel, by))); if m < 2, return, end
F = false(numel(y), m); for k = 1:K, for j = 1:numel(by{k}), F(rec == by{k}(j), mod(j - 1, m) + 1) = true; end, end
end

function F = time_folds(rec, n)
F = false(numel(rec), n); for r = unique(rec)', i = find(rec == r); p = floor((0:numel(i) - 1) * n / numel(i)) + 1; F(sub2ind(size(F), i(:), p(:))) = true; end
end

function [n, order, hist] = add_in_sequence(Z, y, rec, K, most)                      % sequential forward selection, training rows only
pool = mrmr(Z, y, 40); F = recording_folds(y, rec, 3); order = []; hist = []; soft = []; n = 0;
if isempty(F), F = false(numel(y), 3); for k = 1:K, i = find(y == k); F(sub2ind(size(F), i(:), (floor((0:numel(i) - 1) * 3 / numel(i)) + 1)')) = true; end, end
while numel(order) < min(most, numel(pool))
    best = 0; top = [0 -1];
    for j = pool(~ismember(pool, order))
        u = [order j]; a = 0; b = 0;
        for f = 1:size(F, 2), te = F(:, f); P = lda(Z(~te, u), y(~te), K, Z(te, u)); t = y(te); [~, p] = max(P, [], 2); a = a + macro_f1(t, p, K); b = b + mean(P(sub2ind(size(P), (1:numel(t))', t))); end
        v = [a, a + .1 * b] / size(F, 2); if v(2) > top(2) + 1e-9, best = j; top = v; end
    end
    order(end + 1) = best; hist(end + 1) = top(1); soft(end + 1) = top(2); n = max(min(3, numel(soft)), find(soft >= max(soft) - .004, 1)); %#ok<AGROW>
    if numel(order) - n >= 3, break, end
end
end

function [s, votes] = honest_test(X, y, rec, K, F, most, cols)                       % scale, choose and learn again inside every test
s = zeros(1, size(F, 2)); votes = zeros(1, size(X, 2));
for f = 1:size(F, 2)
    te = F(:, f); A = X(~te, cols); [m, d] = scaling(A); Z = (A - m) ./ d; [n, o] = add_in_sequence(Z, y(~te), rec(~te), K, most); o = o(1:n); votes(cols(o)) = votes(cols(o)) + 1 / size(F, 2);
    B = (X(te, cols) - m) ./ d; [~, p] = max(lda(Z(:, o), y(~te), K, B(:, o)), [], 2); s(f) = macro_f1(y(te), p, K);
end
end

function write_table(file, head, T)
h = fopen(file, 'w'); q = @(v) ['"' v '"']; fprintf(h, '%s\n', strjoin(cellfun(q, head, 'UniformOutput', false), ','));
for i = 1:size(T, 1)
    c = cell(1, size(T, 2)); for j = 1:numel(c), v = T{i, j}; if ischar(v), c{j} = q(v); else, c{j} = sprintf('%.12g', v); end, end, fprintf(h, '%s\n', strjoin(c, ','));
end
fclose(h);
end
