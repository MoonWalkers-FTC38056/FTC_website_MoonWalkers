---
title: "ADR-004: Weighted Single Flywheel Instead of a Dual-Motor Launcher"
category: "Engineering Decision"
team: "MoonWalkers FTC Team 38056"
status: "Design selected; performance not independently verified"
date: 2026-12-11
---

# ADR-004: Weighted Single Flywheel Instead of a Dual-Motor Launcher

## The problem we were solving
Our single 96 mm Hogback launcher wheel can lose rotational speed when a Pollen ball contacts it, potentially changing later shots in a four-ball volley. We considered a second powered wheel, but that would add a motor, require a wider launcher assembly and increase integration work.

## What we decided
Retain the existing single-motor launcher and evaluate sandwiching the 96 mm Hogback wheel between two 96 mm steel flywheel weights to increase rotational inertia.

## Trade-offs
More inertia may reduce speed drop between shots but increases spin-up time and rotational loading. Balance, shaft capacity, mounting security and motor current must be checked. The portfolio's predicted improvement is not a measured outcome.

## How we will validate or revisit it
Log wheel speed before and after each shot, recovery time, four-ball trajectory consistency, current draw and vibration. Compare against the unweighted wheel before finalizing.

---
*Engineering decisions record the team's reasoning. Proposed dimensions and expected improvements are not substitutes for measured test results.*
