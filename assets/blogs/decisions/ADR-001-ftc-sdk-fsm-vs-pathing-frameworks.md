---
title: "ADR-001: FTC SDK FSM Instead of Advanced Pathing Frameworks"
category: "Engineering Decision"
team: "MoonWalkers FTC Team 38056"
status: "Chosen"
date: 2026-10-25
---

# ADR-001: FTC SDK FSM Instead of Advanced Pathing Frameworks

## The problem we were solving
We explored Road Runner and Pedro Pathing for autonomous movement. Our two-motor, chain-driven six-wheel-drive StarterBot lacked mecanum wheels and dedicated external localizers. These libraries are not universally dependent on either, but the calibration and integration effort did not fit our immediate needs.

## What we decided
Return to the FTC SDK and develop our own finite-state-machine (FSM) architecture, first planned in a notebook. Test DRIVE, TURN, INTAKE and LAUNCHER separately before integrating them.

## Trade-offs
Better control over debugging and simpler integration with our hardware, at the cost of writing and validating more motion-control logic ourselves.

## How we will validate or revisit it
Repeat drive-distance and turn-angle tests, record error, validate state timeouts and safe stopping, then test integrated autonomous sequences.

---
*Engineering decisions record the team's reasoning. Proposed dimensions and expected improvements are not substitutes for measured test results.*
