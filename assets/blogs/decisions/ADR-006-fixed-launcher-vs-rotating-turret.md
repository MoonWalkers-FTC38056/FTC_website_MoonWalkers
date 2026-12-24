---
title: "ADR-002: Fixed Launcher Instead of a Rotating Turret"
category: "Engineering Decision"
team: "MoonWalkers FTC Team 38056"
status: "Chosen"
date: 2026-12-14
---

# ADR-002: Fixed Launcher Instead of a Rotating Turret

## The problem we were solving
We considered adding a horizontally rotating turret to aim the launcher independently of the chassis. The robot already had a rear launcher and a windmill feeding Pollen into it. A turret would affect the feed path, mounting, wiring, space and control architecture.

## What we decided
Keep the launcher fixed and aim by turning the existing chassis. We rejected the turret for this iteration because fitting it would require substantial redesign of the robot.

## Trade-offs
We give up independent launcher aiming and may need extra chassis alignment time. In return, we avoid an additional moving assembly and preserve our current feed path and build schedule.

## How we will validate or revisit it
Measure chassis-turn aiming error and shot repeatability from realistic starting positions. Reconsider a turret only if these tests show a significant scoring limitation.

---
*Engineering decisions record the team's reasoning. Proposed dimensions and expected improvements are not substitutes for measured test results.*
