# Knowledge graphs

A knowledge graph stores facts as small sentences: *outer ring, can have, spall*. Linked together they answer questions that no single text answers, and every answer can be traced back.

[lab:kgraph]

## Three words are one fact

$$ (\text{head},\ \text{relation},\ \text{tail}) $$

| Head | Relation | Tail |
|---|---|---|
| ball bearing | has part | outer ring |
| outer ring | can have | spall |
| spall | caused by | fatigue |
| spall | shows | line at BPFO |
| line at BPFO | measured with | accelerometer |

Now follow the links backwards. "I see a line at BPFO" leads to spall, to the outer ring, and to the cause. That is a diagnosis with reasons.

## How to build one in six steps

1. **Collect questions**, not data. "Which faults show heat and particles?" The questions decide what must be stored.
2. **Draw the plan (ontology):** which kinds of things and which relations exist. Five to ten of each are enough at first.
3. **Take what is already a table:** FMEA sheets, parts lists, sensor lists. This is the cheapest and best source.
4. **Extract from texts** with a [language model or BERT](#language-bert), and let a person check each new fact.
5. **Join doubles:** "DE bearing", "drive end brg" and "bearing 1" are one thing.
6. **Keep the source and date** with each fact.

## Asking questions

**Exact questions** walk along links. In the graph language Cypher:

```
MATCH (f:Fault)-[:SHOWS]->(:Sign {name: "heat"}),
      (f)-[:SHOWS]->(:Sign {name: "particles"})
RETURN f.name
```

**Weighing the answers.** If several faults fit, use chances. With prior $P(F)$ and the chance of each sign, [Bayes](#intro-knowledge) puts them in order.

> **Worked example.** Heat fits "no grease" (prior 0.6, shows heat in 80 % of cases) and "too much load" (prior 0.4, 50 %). $0.6\cdot0.8=0.48$, $0.4\cdot0.5=0.20$. After division by 0.68: 71 % and 29 %. Now you hear a squeal that fits lack of grease in 60 % and overload in 10 %: $0.71\cdot0.6=0.43$ against $0.03$, so 94 %.

**Guessing missing links.** *TransE* learns a vector for every thing and every relation, so that $h+r\approx t$. A small distance $\lVert h+r-t\rVert$ means: this fact is probably true, although nobody wrote it down. Such guesses are candidates for a person to check, not facts.

## Together with a language model

| Alone | Together |
|---|---|
| The language model is fluent, but invents | It turns the question into a search in the graph |
| The graph is exact, but needs exact questions | It answers only with facts that were found, and shows the path |

This is called GraphRAG. Together with [retrieval from texts](#language-llm) it is one of the most active directions at present; two papers from NPU in the [Xi'an list](#research-xian) combine graphs and language models for aircraft equipment and for reports.

A knowledge graph is not the same as a [graph network](#graphs-idea). The first stores facts, the second is a neural network that calculates on nodes and links. The two can be combined.

## Try it

```python
F = [("outer ring", "can have", "spall"), ("outer ring", "can have", "creep"), ("cage", "can have", "crack"),
     ("spall", "caused by", "fatigue"), ("creep", "caused by", "loose fit"), ("crack", "caused by", "lack of grease"),
     ("spall", "shows", "line at BPFO"), ("spall", "shows", "particles"), ("creep", "shows", "particles"),
     ("creep", "shows", "heat"), ("crack", "shows", "heat"), ("crack", "shows", "line at FTF")]
def ask(h=None, r=None, t=None): return [f for f in F if (h in (None, f[0])) and (r in (None, f[1])) and (t in (None, f[2]))]
def diagnose(*signs):
    found = set.intersection(*({f[0] for f in ask(r="shows", t=s)} for s in signs))
    for x in sorted(found):
        print(f"{' + '.join(signs)}  ->  {x} of the {ask(r='can have', t=x)[0][0]}, because of {ask(x, 'caused by')[0][2]}")
diagnose("particles"); print(); diagnose("particles", "heat")
```

## Limits

- The graph in the lab was made by rules from our own short texts: a sign counts if certain words appear. Some links are missing or too general.
- A graph is as good as its facts, and somebody has to maintain it.
- It knows only what was written into it. A new kind of fault is not in it.
