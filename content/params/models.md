# Classical models: one setting at a time

Nine settings of six models, on the same 121 features with strong noise. The blue line keeps whole recordings apart. The orange line uses random windows, which is too easy.

[lab:pline kind=models]

## Two settings together

Some settings belong together. For a support vector machine a larger C can be balanced by a smaller gamma, so a single line would hide the good area.

[lab:pheat kind=svm]

## What we saw

- **For trees the split changes more than the setting.** Orange lies 0.07 to 0.10 above blue. For nearest neighbours it is 0.01 to 0.03.
- **Simple and well-behaved models win here:** nearest neighbours, logistic regression, a support vector machine and a discriminant with shrinkage all reach 0.96. The forest reaches 0.93 with its best setting. With 20 recordings there is no work for a complicated model.
- **A discriminant without shrinkage is weaker**, because 121 features are many for so few recordings.
- **Trees and forests** depend on the choice of training recordings: their bands are wide.

## More recordings beat better settings

[lab:pline kind=records]

## Order of work

1. Fix the split first, by machine or bearing.
2. Start with a discriminant or a logistic regression. Write the score down.
3. Change one setting in steps of three or ten, not in small steps.
4. Take the middle of the flat top, not the highest point.
5. Only then try the next model.
