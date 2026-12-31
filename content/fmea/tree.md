# From single faults to the system

The worksheet looks at one failure at a time. But a machine often survives one failure and dies of two. The fault tree starts at the top, at the event nobody wants, and asks what must come together.

[lab:faulttree]

## Two gates

$$P_{\text{AND}}=\prod_ip_i,\qquad P_{\text{OR}}=1-\prod_i(1-p_i)$$

They hold for causes that do not depend on each other.

## Cut sets

A **cut set** is a group of failures that together bring the top event. A minimal one has no spare member. A cut set with one member is a **single point of failure**: look there first, whatever its probability.

> **Worked example.** Two cooling pumps fail with 0.05 each, the shared valve with 0.005. Both pumps: $0.05^2=0.0025$. Together: $1-(1-0.0025)(1-0.005)=0.0075$. The cheap valve does twice as much harm as both pumps.

## The trap: common causes

Two pumps on one power line, with the same dirty oil, repaired by the same person on the same day, are not independent. With a share $\beta$ of common causes:

$$P_{\text{both}}\approx\bigl((1-\beta)p\bigr)^2+\beta p$$

With $p=0.05$ and $\beta=0.1$ that is 0.007 instead of 0.0025.

Uncertain numbers in such trees are a [research topic of their own](https://doi.org/10.1111/j.1539-6924.2012.01873.x).
