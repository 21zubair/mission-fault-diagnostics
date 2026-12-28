# Avionics, navigation and autonomy

The nerves of an aircraft: sensors, computers, radio, and programs that decide.

## Parts of the subject

| Part | You learn | Worth remembering |
|---|---|---|
| **Avionics and software** | data buses, displays, real-time programs, proof that a program is safe | three computers vote, so that one may fail |
| **Navigation** | inertial sensors, satellites, radio, cameras | inertial sensors are smooth and drift, satellites are noisy and do not drift |
| **Autonomy and robots** | plan, decide, avoid, work together | the hard part is to know when not to act |
| **AI** | learning from data, physics inside a network | a network must say when it does not know |

## The formulas to know

$$\hat x_k=\hat x_k^- + K_k\,(z_k-H\hat x_k^-)$$

The Kalman filter: new estimate = prediction + gain times (measurement minus expected measurement). The bracket is called the residual.

## What it has to do with faults

Aircraft report their own state by radio during flight. How such data travel is shown under [remote diagnosis](#remote-chain), and how a program can help to decide under [agentic AI](#agents-idea).

## Courses

[lab:aerocourses kind=avionics]

## Well-known books

- Groves, *Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems*
- Kochenderfer, *Decision Making Under Uncertainty*
- Moir and Seabridge, *Civil Avionics Systems*

Read on here: [all kinds of sensors](#measure-catalogue), [how radar works](#radar-idea), [what is agentic ai?](#agents-idea).
