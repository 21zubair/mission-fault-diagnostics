# Filters for sets

Ten good features that all say the same are one feature. These filters look at what is already chosen before they take the next one.

[lab:selbook kind=sets]

## One family

Most of these formulas are close relatives. Brown and colleagues [showed in 2012](https://jmlr.org/papers/v13/brown12a.html) that they fit into one:

$$ J(X_j)=I(X_j;Y)-\beta\sum_{s\in S}I(X_j;X_s)+\gamma\sum_{s\in S}I(X_j;X_s\mid Y) $$

- The first part: is it useful?
- The second part: does it repeat something?
- The third part: does it repeat only **inside** the classes? Then the pair can be a good team.

mRMR uses $\beta=1/|S|$ and $\gamma=0$. JMI uses $\beta=\gamma=1/|S|$. So JMI can see teams, and mRMR cannot.

> **Worked example: the mark of CFS.** Three features, each linked to the class with 0.5. First case, no link among them: $M=3\cdot0.5/\sqrt3=0.87$. Second case, linked with 0.8: $M=1.5/\sqrt{3+6\cdot0.8}=0.54$. One feature alone has 0.5. So three twins are hardly better than one.
