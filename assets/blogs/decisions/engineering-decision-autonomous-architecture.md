---
title: "Autonomous Architecture Decision: From Pathing Libraries to Our Own FTC SDK FSM"
team: "MoonWalkers FTC Team 38056"
category: "Engineering Decision Record"
status: "Decision described by team; exact session date not recorded"
tags: [FTC, autonomous, FSM, RoadRunner, PedroPathing]
date: 2026-10-04
---

# Autonomous Architecture Decision: Build for the Robot We Have

## Goal
Develop autonomous routines that are understandable, testable and reliable on our current robot hardware.

## Options Evaluated
The **Software/Coding Team** explored **Road Runner** and **Pedro Pathing** for trajectory-based autonomous control. These frameworks are useful when a robot's drive geometry, motion feedback and localization are supported and calibrated. Our current build does **not** have mecanum wheels or dedicated localizers. We therefore decided not to depend on those pathing frameworks for this iteration and returned to the **FTC SDK** for direct control.

**Important distinction:** Mecanum wheels are not universally required for all path following, and some localization methods can use drive encoders. Our decision was based on the team's present hardware, integration effort and testability, not a claim that the frameworks cannot work without mecanum wheels.

## Architecture Chosen
We designed our own **finite-state-machine (FSM) based autonomous code**, initially working out the sequence and state transitions **on a notebook** before implementing and testing the logic in the FTC SDK.

Each state represents a focused action, such as **DRIVE**, **TURN**, **INTAKE** or **LAUNCHER**. A state must define its entry action, completion condition, timeout or failure behavior, and safe transition to the next state. This avoids a single long sequence of uncontrolled delays.

## Incremental Validation Plan
1. **Drive:** Test straight travel over a known distance; record target, measured distance and error.
2. **Turn:** Test commanded headings, including 90-degree turns; record measured angle and overshoot.
3. **Intake:** Verify collection, retention and feed without jamming; repeat with up to four Pollen.
4. **Launcher:** Verify command response, feed timing and shot repeatability.
5. **Integrate:** Run a short DRIVE → TURN → INTAKE → LAUNCHER sequence, with stop conditions and recovery handling.
6. **Safety:** Stop motors on state exit, fault, timeout and autonomous completion, including the autonomous-to-TeleOp transition.

## Achievement and Status
**Architecture decision achieved:** selected an FTC SDK-based FSM approach and established an individual-subsystem testing strategy. **Do not interpret this entry as proof that every FSM state passed testing:** the log does not give dates or repeatable pass/fail measurements for the full implementation.

## What We Learned
The best autonomous architecture is the one we can explain, debug and validate on our real robot. We can revisit advanced trajectory frameworks if drivetrain hardware, feedback instrumentation and test evidence justify the added complexity.

## Next Steps
- Record the actual implementation date and code commit for the FSM.
- Add test evidence for each action and state transition.
- Run repeated full-sequence trials and log success rate, timing and failure causes.
