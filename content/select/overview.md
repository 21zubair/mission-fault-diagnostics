# Feature selection at a glance

A machine gives you hundreds of numbers. Most repeat each other, some are chance, and a few carry the fault. Selection finds the few.

[lab:selpair]

Press the buttons under the picture. **Load** and **RMS** say little alone. Together they draw a clear border. No method that looks at one feature at a time can see this. That one picture explains why there are so many methods.

## The families

| Family | Who decides? | Speed | Sees pairs? |
|---|---|---|---|
| [Filters](#select-filter) | a formula, one feature at a time | very fast | mostly not |
| [Filters for sets](#select-sets) | a formula that knows what is already chosen | fast | some |
| [Wrappers](#select-wrapper) | the classifier, asked again and again | slow | yes |
| [Embedded](#select-embedded) | the training itself, or the finished model | medium | some |
| [Hybrid](#select-hybrid) | several of them in turn or together | medium | depends |
| [Control and causes](#select-control) | tests that ask how much is luck | medium | some |
| [New axes](#select-axes) | nobody: the features are mixed | fast | yes, but the names are lost |

## Four kinds of feature

- **Useful alone.** Sidebands that grow with a crack.
- **A twin.** The same sidebands from a second sensor. True, but nothing new.
- **Useful only in company.** RMS, once the load is known.
- **Useless.** Chance, or a sensor that is stuck.

A feature can be useful and still not be needed. And a feature that looks useless alone can be needed.

## The whole catalogue

[lab:selbook]

Next: [let all methods choose from one table](#select-live). A shorter page with real bearing recordings is [here](#features-selection).
