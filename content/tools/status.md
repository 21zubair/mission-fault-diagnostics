# Used, beginning, or still open?

Which method has fault diagnosis already used, and which one is still free? We collected the titles of 29,257 papers on faults, monitoring and remaining life of machines, and looked for every method in them.

[lab:usage]

## How to read the table

| Sign | Meaning |
|---|---|
| tick | yes: 20 papers or more name it in the title, or the method serves this purpose |
| dot | beginning: 3 to 19 papers, or a known tool that seldom stands in titles |
| cross | no: fewer than 3 papers, or not made for this purpose |

"Everyday tool in industry" means that it stands in standards, textbooks or common software. This column and the purposes are our own judgement. The number of papers is counted.

## What the numbers cannot tell

- **They are a lower limit.** Many papers use a method and do not name it in the title.
- **A name can hide.** The same idea often has two names. Search for both before you write "for the first time".
- **Few papers do not mean a good idea.** Sometimes people tried it, it failed, and nobody wrote it down.
- The titles come from [Crossref](https://www.crossref.org/), which knows most journals and conferences, but not every Chinese or Russian one.

## From a cross to a paper

1. Choose a method with a cross that fits **your** problem: few labels, changing speed, dead sensors.
2. Read the two papers behind it, and the paper that invented the method in its own field.
3. Test it against a simple opponent on [public data](#datasets-catalogue), with whole recordings held back. See [how to test honestly](#learning-evaluation).
4. Report also what did not work. That is new knowledge too.

Codes to start with: [public codes](#code-public). Search by problem instead: [find a method](#tools-methods).
