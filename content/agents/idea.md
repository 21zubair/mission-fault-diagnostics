# Agentic AI: an assistant that acts

A classifier gives one answer to one window. An agent gets a goal, plans, calls tools, looks at the results, corrects itself and reports. It works like a junior engineer with a checklist, and it needs a senior engineer who signs.

[lab:agentrun]

**Try Machine D.** The work order holds a wrong speed. With the check switched on, the agent notices that something does not fit and asks. With the check switched off, it misses the damage and writes a calm report.

## The loop

$$ \text{goal}\ \rightarrow\ \underbrace{\text{plan}\rightarrow\text{act}\rightarrow\text{observe}\rightarrow\text{judge}}_{\text{repeat until done or stopped}}\ \rightarrow\ \text{report} $$

This pattern of thinking and acting in turn became known as [ReAct](https://arxiv.org/abs/2210.03629) in 2022.

## Six parts

| Part | Job | In our field |
|---|---|---|
| **Language model** | understands the goal, plans, writes | any large or small model |
| **Tools** | calculate and measure | spectrum, envelope, classifier, 3D twin |
| **Memory** | what happened, what was learned | history of this machine |
| **Knowledge** | facts to look up | manuals, standards, [knowledge graph](#language-kgraph) |
| **Checks** | is it true? | fault frequencies, second method |
| **Limits** | what it may not do | no stop of the machine without a person |

## What is agentic, and what not?

| System | Agentic? |
|---|---|
| CNN that names the fault | no |
| Chatbot that explains a spectrum you describe | no, it does not act |
| Program with fixed steps | no, an automatic pipeline |
| Model that chooses the next measurement from the last result | **yes** |
| Several such models that share the work | **yes**, a [team](#agents-team) |

## The most important rule

**Numbers come from tools, words from the model.** A language model that reads raw vibration as text and "sees" a peak at 81 Hz may have made it up. A tool that calculates the spectrum has not.

[lab:refs kind=agent]
