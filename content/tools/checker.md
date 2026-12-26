# Check a dataset

Many papers use a dataset for a question that it cannot answer. Check before you download 50 gigabytes.

[lab:datacheck]

## Why the answers differ

- **Unseen bearings.** A fair test keeps whole bearings or machines aside. If each class has only one, that is impossible, whatever the method.
- **Transfer** needs at least two operating conditions with the same classes.
- **Remaining life** needs histories until failure, and several of them.
- **Several sensors** should be recorded at the same time, not one after the other.

"Not known" means that we have not recorded it, not that the answer is no. The facts come from the pages and papers of the datasets; please check the source before you build on them. A missing fact can be added in [`data/datasets.json`](https://github.com/21zubair/mission-fault-diagnostics/blob/main/data/datasets.json).
