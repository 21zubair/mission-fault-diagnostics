# Datasets for fault diagnosis

Data that answer the question: what is wrong, and where? Each record belongs to a known condition, such as healthy, inner ring or broken tooth.

[view:diagnosis]

## What to look for

| You want to | The data need |
|---|---|
| tell healthy from faulty | many healthy records, also at other speeds and loads |
| name the fault | labels, and **several machines or parts per fault** |
| judge how bad it is | the same fault in several sizes |
| use it on another machine | two working conditions or two machines |

A few sets here only tell healthy from faulty. Detection is the first step of diagnosis. Their line "For" says so.

## Be careful

- Keep all records of one part on one side: in training or in the test. See [a fair test](#learning-evaluation).
- Damage that was cut by a tool is easier to see than damage that grew.

Some sets serve both purposes and also stand under [fault prognosis](#datasets-prognosis). To choose a method: [which dataset for which method?](#datasets-match)
