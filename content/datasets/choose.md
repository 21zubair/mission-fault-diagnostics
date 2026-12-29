# Which one should I use?

Start from your question, not from the most cited name.

[lab:fig kind=datasets-choose]

[view:recommended]

## Six questions to ask any dataset

1. **How many physical units per class?** One bearing per class cannot show that a method works on new bearings.
2. **How were the faults made?** Machined slots give sharp edges and strong impacts. Natural fatigue is harder and closer to practice.
3. **What changes between records?** Speed, load, mounting, day, operator. If nothing changes, the task is easy.
4. **Is there a speed signal?** Without it, variable speed needs [tacholess methods](#signals-order-tracking).
5. **Is the geometry given?** You need it for [fault frequencies](#machines-bearing).
6. **May you use it?** Check the licence, above all for company projects.

## A solid set for one paper

- One popular set, so that readers can compare: CWRU or SEU.
- One set that allows a **bearing-wise split**: Paderborn, Ottawa UORED or HUST (Hanoi).
- One set with **changing speed and load**: MCC5-THU or Ottawa variable speed.
- One set from the machine you care about: for wind turbines, BJUT or SNU for planetary gears and the high-speed shaft bearing for field data.

## Known traps

- **CWRU**: 12 kHz and 48 kHz files are mixed, some records contain electrical noise or clipped signals, and a single healthy bearing was measured. Read the benchmark study by Smith and Randall.
- **C-MAPSS**: simulated, with short and tidy histories.
- **IMS**: some channels change their behaviour during the test; labels exist only for the end.
- **Two sets named HUST**: one from Wuhan (HUSTbearing), one from Hanoi. Papers mix them up.
