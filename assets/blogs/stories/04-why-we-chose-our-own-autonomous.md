---
title: "Why We Chose Our Own Autonomous System Instead of Road Runner"
date: 2026-12-07
author: "MoonWalkers"
tags: ["Autonomous", "FSM", "Architecture"]
archived: false
category: "Engineering Stories"
---

# Why We Chose Our Own Autonomous System Instead of Road Runner

*MoonWalkers FTC Team 38056 | Engineering Stories*

We wanted our robot to follow a path, turn accurately and get into a useful scoring position without someone driving it. Naturally, we started looking at what other FTC teams use.

The Software/Coding Team explored **Road Runner** and **Pedro Pathing**. Both offered ideas we liked, especially planning motion instead of writing a series of rough timed commands. But after looking at our actual robot, we had to make a decision.

We were building on a two-motor, chain-driven six-wheel-drive StarterBot. We did not have mecanum wheels or dedicated external localizers. That does not make path following impossible, and it does not mean these libraries only work with mecanum robots. It did mean that integrating and tuning them would take time away from getting the hardware we already had to behave consistently.

So we went back to the **FTC SDK** and began developing our own approach.

We first worked through the autonomous sequence in a notebook. Rather than one long block of code that tried to do everything, we divided the job into states: **drive, turn, intake and launcher**. Each state would have a clear purpose, a way to know when it was done, and a way to stop if something went wrong.

That is the idea behind our finite-state-machine, or FSM, design. It is not as flashy as drawing a complex path on a screen. But when the robot turns the wrong way, we can test the turn routine by itself. When the feeder jams, we can investigate that action without guessing which earlier command caused it.

Our engineering portfolio also explores using the Control Hub's IMU, motor encoders and camera information for more advanced control. Those are architecture and implementation details we still need to validate with repeatable runs.

We did not reject advanced pathing forever. We chose a system we could build, understand and test with the robot we have now. That felt like the right engineering decision.

## Behind the Story: Engineering Evidence
- [2026-11-23 engineering journal](../journal/2026-11-23-first-successful-launch-and-controlled-drive-movement.md)
- [2026-12-02 engineering journal](../journal/2026-12-02-autonomous-foundations,-sensors-and-robot-math.md)
- [2026-12-07 engineering journal](../journal/2026-12-07-launcher-clearance-and-autonomous-pathing-evaluation.md)

[Explore our engineering milestones](../data/milestones.json)
