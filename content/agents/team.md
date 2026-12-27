# Teams of agents

One agent that does everything loses track. So work is divided: one plans, one calculates, one looks up, one criticises. In our field this is called a multi-agent system.

[lab:agentteam]

## A team for machine diagnosis

| Role | Asks | Tools |
|---|---|---|
| **Coordinator** | What is the order? Who does what? Are we finished? | task list |
| **Data agent** | Is the recording good? | checks for clipping, gaps, speed |
| **Signal agent** | What is in the signal? | spectrum, envelope, order tracking |
| **Model agent** | What does the classifier say, and how sure? | CNN, anomaly score |
| **Knowledge agent** | What do manual, history and standards say? | search in documents, graph |
| **Critic** | What speaks against it? | second method, fault frequencies |
| **Maintenance agent** | What should be done, and when? | spare parts, calendar, cost |

## Four ways to work together

1. **Chain:** each passes the result on. Simple, but an early mistake travels to the end.
2. **Star:** a coordinator asks specialists. The usual form.
3. **Debate:** two argue, a third decides. Good for unclear cases, slow.
4. **Blackboard:** all write on one shared page. Known since the 1980s from expert systems, and back again.

## Solved example: does voting help?

Three agents, each right in 70 percent of cases, with independent mistakes. The majority is right with

$$ P=0.7^3+3\cdot0.7^2\cdot0.3=0.343+0.441=0.784 $$

But if all three use the same language model and the same data, their mistakes are not independent. If they always agree, $P$ stays at 0.70, for three times the cost.

**So:** use different kinds of evidence, not more copies of one model. Vibration and oil particles are a better pair than two agents that read the same spectrum.

## How agents talk to tools

Two open standards appear in recent papers. The **Model Context Protocol** (MCP) describes tools so that any model can call them. Agent-to-agent protocols let agents of different makers exchange tasks. In both cases: a tool description is a door, so decide who may open it.
