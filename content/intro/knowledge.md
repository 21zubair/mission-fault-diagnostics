# Knowledge-based diagnosis

People knew how to find faults long before computers did. These methods write that knowledge down, so that it can be checked, shared and calculated with.

## 1. Rules and expert systems

A rule has the form **IF** symptom **THEN** fault. An expert system stores many rules and an inference engine that applies them, forwards from symptoms to faults, or backwards from a suspected fault to the symptoms it needs.

| IF | THEN |
|---|---|
| 1× high, radial, phase 90° between the axes | unbalance |
| 2× high, axial vibration high | misalignment |
| vibration at twice the supply frequency vanishes when power is cut | stator or air gap |

Rules are clear, but they are hard: a value of 4.4 passes and 4.6 does not.

## 2. Fuzzy logic: rules without hard edges

[Zadeh 1965](https://doi.org/10.1016/s0019-9958%2865%2990241-x) let a value belong to a set by a degree $\mu(x)$ between 0 and 1.

[lab:fuzzy]

The steps are: fuzzify each input, take the smaller degree for AND, cut each output set at the strength of its rule, take the largest value over all rules, and return the centre of the area:

$$ \alpha_i=\min\bigl(\mu_{A_i}(x),\mu_{B_i}(y)\bigr),\qquad \mu(z)=\max_i\min\bigl(\alpha_i,\mu_{C_i}(z)\bigr),\qquad z^*=\frac{\int z\,\mu(z)\,dz}{\int\mu(z)\,dz} $$

## 3. FMEA: thinking about faults before they happen

A failure mode and effects analysis lists every way in which a part can fail and rates severity $S$, occurrence $O$ and detection $D$ from 1 to 10. The **risk priority number** is

$$ RPN=S\cdot O\cdot D $$

| Failure mode | Effect | S | O | D | RPN |
|---|---|---|---|---|---|
| Bearing spall | gearbox damage | 8 | 5 | 4 | 160 |
| Oil pump fails | dry running | 9 | 3 | 3 | 81 |
| Tooth breaks | sudden stop | 9 | 2 | 6 | 108 |

The product has known weaknesses: different combinations give the same number, and the ranks are not real quantities. [Liu et al. 2013](https://doi.org/10.1016/j.eswa.2012.08.010) review alternatives.

## 4. Fault trees: from causes to probability

A fault tree starts with the unwanted event and asks what could cause it.

[lab:faulttree]

For independent events, gates combine probabilities like this:

$$ P_{AND}=\prod_i p_i,\qquad P_{OR}=1-\prod_i(1-p_i) $$

A **minimal cut set** is a smallest group of events that together cause the top event. A set with a single member is a weak point: nothing protects you. The Birnbaum importance tells how strongly the top event reacts to one part: $I_i=P(\text{top}\mid p_i=1)-P(\text{top}\mid p_i=0)$.

## 5. Bayes: weighing evidence

Each symptom changes the probability of each fault.

[lab:evidence]

$$ P(F_k\mid s_1,\dots,s_m)=\frac{P(F_k)\prod_j P(s_j\mid F_k)}{\sum_i P(F_i)\prod_j P(s_j\mid F_i)} $$

This form assumes that the symptoms are independent once the fault is known. A **Bayesian network** drops that assumption and draws the dependencies as arrows. The numbers in the lab are examples; in practice they come from maintenance records or experts.

## 6. Dempster–Shafer: when you do not know

Bayes must split all belief between the faults. Dempster–Shafer theory may leave some of it open. Two sensors with masses $m_1,m_2$ are combined by

$$ m(A)=\frac{1}{1-K}\sum_{B\cap C=A}m_1(B)\,m_2(C),\qquad K=\sum_{B\cap C=\varnothing}m_1(B)\,m_2(C) $$

$K$ is the conflict. If it is close to 1, the sensors contradict each other and the result should not be trusted.

**Example.** Sensor 1 gives 0.6 to *bearing* and leaves 0.4 open. Sensor 2 gives 0.5 to *gear* and leaves 0.5 open. Then $K=0.6\cdot0.5=0.3$, $m(\text{bearing})=0.3/0.7=0.43$, $m(\text{gear})=0.2/0.7=0.29$, and 0.29 stays open.

## 7. Case-based reasoning and knowledge graphs

Case-based reasoning looks for the most similar case in the past. A knowledge graph stores facts as triples, such as *(spall, occurs on, outer race)*, and can answer questions that nobody wrote a rule for. Language models are now used to build such graphs from maintenance reports; see [language models](#learning-foundation-models).

## Strengths and limits

Knowledge-based systems explain every answer and work without training data. But they know only what somebody told them, they are slow to maintain, and experts disagree.
