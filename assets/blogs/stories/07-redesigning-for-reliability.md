---
title: "Redesigning for Reliability: When Testing Breaks the Robot"
date: 2026-12-15
author: "MoonWalkers"
tags: ["Reliability", "CAD", "Decision"]
archived: false
category: "Engineering Stories"
---

# Redesigning for Reliability: When Testing Breaks the Robot

*MoonWalkers FTC Team 38056 | Engineering Stories*

We had reached the point where adding another feature sounded fun, but fixing what kept breaking was probably the smarter move.

After scrimmage and repeated launcher tests, the stock plastic baseboard and curved chute had shown damage and unwanted flex. The windmill blades also had a clearance problem near the rear launcher supports. A flexible chute can change the way a ball leaves the wheel, which is not what we want when trying to make shots repeatable.

The CAD/Design Team looked at replacing the staging board with a **3 mm polycarbonate floor** and using a **1.6 mm polycarbonate half-hood** supported by more rigid hardware. We also reviewed a four-paddle windmill design and the idea of adding steel weights to the existing flywheel. The goal was to improve the robot we had rather than start again.

That same thinking came up when we discussed a **rotating turret**.

A turret could let the launcher aim without turning the entire robot. We liked that idea. But fitting it into our current build was not just a matter of adding a servo. The launcher mounting, ball feed, wiring, control logic and available space would all need attention. It was beginning to look like a redesign of most of the robot.

We decided **not to build the turret for this version**. We would keep the launcher fixed and use chassis turning for aiming, while spending our time on the problems testing had already exposed.

That was not the most exciting option on paper. It was a decision about what we could realistically make reliable.

The replacement dimensions and flywheel changes in our engineering portfolio are design proposals. We still need to document which parts were fabricated, how they fit and what happened in repeated tests. Until then, we are not calling the redesign finished.

Sometimes progress is deciding what *not* to build.

## Behind the Story: Engineering Evidence
- [2026-12-07 engineering journal](../journal/2026-12-07-launcher-clearance-and-autonomous-pathing-evaluation.md)
- [2026-12-08 engineering journal](../journal/2026-12-08-windmill-blade-concepts-and-launcher-reliability.md)
- [2026-12-12 engineering journal](../journal/2026-12-12-our-first-scrimmage-real-match-experience.md)
- [2026-12-15 engineering journal](../journal/2026-12-15-rebuilding-for-reliability-after-scrimmage.md)

[Explore our engineering milestones](../data/milestones.json)
