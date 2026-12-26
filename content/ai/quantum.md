# Quantum machine learning

A quantum computer works with qubits. Can it learn faults better? Here is the idea, a small example on real bearing data, and an honest look at where the field stands.

[lab:qkernel]

## Qubits in one minute

A qubit is a pair of numbers: $|\psi\rangle=a|0\rangle+b|1\rangle$ with $|a|^2+|b|^2=1$. Measuring gives 0 with probability $|a|^2$. Two qubits need 4 numbers, $n$ qubits need $2^n$. That growth is the source of the hope.

Gates turn the state. The Hadamard gate makes an equal mixture, $H|0\rangle=(|0\rangle+|1\rangle)/\sqrt2$. Controlled gates connect two qubits, so that they can no longer be described one by one.

## Step 1: Write the data into the state

Two features $x_1,x_2$ become angles of a circuit:

$$ |\phi(x)\rangle=U(x)|00\rangle,\qquad U(x)=\bigl(D(x)H^{\otimes2}\bigr)^2 $$

where the diagonal gate $D(x)$ turns the phases by $x_1$, $x_2$ and the product $(\pi-x_1)(\pi-x_2)$. This is the feature map of [Havlíček et al. 2019](https://doi.org/10.1038/s41586-019-0980-2).

## Step 2: Compare two samples

$$ k(x,x')=\bigl|\langle\phi(x)\,|\,\phi(x')\rangle\bigr|^2 $$

This number is a **kernel**, and an ordinary support vector machine does the rest. The quantum computer only calculates the similarities.

## Other designs

**Variational circuits** have gates with angles $\theta$ that are trained like weights: $f_\theta(x)=\langle0|U^\dagger(x)V^\dagger(\theta)\,Z\,V(\theta)U(x)|0\rangle$. The gradient follows from two more runs of the circuit:
$\partial_\theta f=\tfrac12\bigl[f(\theta+\tfrac\pi2)-f(\theta-\tfrac\pi2)\bigr]$.
An overview is [Biamonte et al. 2017](https://doi.org/10.1038/nature23474).

## Where fault diagnosis stands

There are first studies with bearings, for example [Khan et al. 2023](https://doi.org/10.1109/ibcast59916.2023.10712885). Read this kind of paper with four questions:

1. Was it a real quantum computer or a simulation? Up to a few dozen qubits, an ordinary computer can simulate it.
2. How many features were used? Small circuits need strong reduction first, and this step may do most of the work.
3. Was the classical opponent tuned equally well?
4. Was the split fair, by bearing?

Known difficulties are noise in the hardware, the slow loading of classical data, and training gradients that vanish in larger circuits. **In our lab the ordinary kernel is about as good or better.** That is one small example and not a proof, but it shows what a fair comparison looks like.
