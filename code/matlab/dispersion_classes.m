function z = dispersion_classes(x, c, mu, sd)
%DISPERSION_CLASSES  Map values to the classes 1 to c with the normal distribution function.
if sd == 0, sd = 1; end
y = 0.5 * erfc(-(x - mu) / (sd * sqrt(2)));
z = min(max(floor(c * y + 1), 1), c);
end
