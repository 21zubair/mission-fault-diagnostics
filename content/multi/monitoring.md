# T² and SPE monitoring

You have many sensors and only healthy data. Learn the pattern of health, then measure how far each new sample is away from it.

[lab:t2]

## Step 1: Learn the healthy pattern

Scale each sensor to mean 0 and standard deviation 1. Find the main directions of the healthy data by principal component analysis:

$$ \Sigma=P\Lambda P^\top,\qquad \lambda_1\ge\lambda_2\ge\dots\ge\lambda_D $$

Keep the first $k$ columns $P_k$. They span the plane in which a healthy machine moves when load and weather change.

## Step 2: Two distances

The scores are $t=P_k^\top z$. **Hotelling's T²** measures how far the sample is from the centre, inside the plane:

$$ T^2=\sum_{a=1}^k\frac{t_a^2}{\lambda_a} $$

The **squared prediction error**, SPE or Q, measures how far it is from the plane:

$$ SPE=\|z-P_kP_k^\top z\|^2 $$

- **T² high, SPE low:** the sensors still belong together, but the machine is in an extreme state.
- **SPE high:** the relation between sensors is broken. A new kind of behaviour, or a broken sensor.

## Step 3: Limits

If the data are Gaussian,

$$ T^2_\alpha=\frac{k(N^2-1)}{N(N-k)}F_{\alpha}(k,\,N-k) $$

and for SPE there is the formula of [Jackson and Mudholkar 1979](https://doi.org/10.1080/00401706.1979.10489779). The lab does something simpler that needs no Gaussian data: the value that 99 % of the healthy samples do not exceed.

## Step 4: Who is it? Contributions

Split the distance into parts, one for each sensor:

$$ c_j^{SPE}=(z_j-\hat z_j)^2,\qquad c_j^{T^2}=z_j\sum_{a=1}^k\frac{t_a}{\lambda_a}P_{ja} $$

The largest bars show where to look first. They show **sensors**, not causes: a leak in the compressor also changes the temperatures behind it.

## How many components?

Too few: normal changes of load end up in SPE and give false alarms. Too many: faults hide in T². Start with the number that keeps 80 to 90 % of the variance, then check the false alarms on healthy data that you did not use for training. Move the slider and compare the alarm times.

## Extensions

- **Dynamic PCA:** add the last few samples as extra columns, to include movement in time.
- **Kernel PCA and autoencoders:** curved instead of flat patterns.
- **Moving model:** slowly forget old data. Take care that the model does not learn the fault as normal.
- **Limits over time:** one point above the limit is noise. The lab asks for five in a row.
