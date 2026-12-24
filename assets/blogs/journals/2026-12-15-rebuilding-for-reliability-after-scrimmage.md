---
title: "Rebuilding for Reliability After Scrimmage"
date: 2026-12-15
team: "MoonWalkers FTC Team 38056"
category: "Engineering Journal"
tags: [FTC, BIOBUZZ, engineering, robotics]
summary: "Damaged staging floor, launcher chute and turret decision"
editorial_status: "Design decisions are supported by the attached portfolio and user update; installation and successful testing of proposed parts are not independently dated."
---

# Rebuilding for Reliability After Scrimmage

**Engineering focus:** Damaged staging floor, launcher chute and turret decision

> **Editorial note:** Design decisions are supported by the attached portfolio and user update; installation and successful testing of proposed parts are not independently dated.

## Session Goals
- Address the base board and launcher chute damage observed during scrimmage and testing.
- Refine windmill feeding and launcher flywheel inertia.
- Evaluate whether a rotating turret is worth the system-level redesign.

## Engineering Work and Decisions
- **CAD/Design Team:** Assessed cracked or flexing plastic gridplates in the staging base and curved launcher chute. Evaluated replacing the base board with a 3 mm polycarbonate floor (148 × 185 mm) and the chute with a 1.6 mm polycarbonate half-hood (104 × 260 mm), supported by rigid crossbars and brackets.
- **Feeder design:** Continued review of four PLA windmill paddles and a slotted hub to reduce snagging and improve controlled feed into the launcher.
- **Launcher design:** Evaluated two steel flywheel weights around the existing 96 mm launcher wheel to retain rotational energy between Pollen shots.
- **System trade-off:** Considered a rotating turret for independent aiming, but rejected it for this iteration because its mounting, feed alignment, controls and packaging would require substantial redesign of the current robot. The team chose to retain a fixed launcher and aim by rotating the chassis.
- **Software/Coding Team:** Continued FTC SDK FSM planning so drive, turn, intake and launcher functions could be validated separately.

## Challenges and Trade-offs
- Scrimmage and repeated testing exposed fractures and deformation in the original base board and launcher chute.
- The original curved chute could change shape as zip-ties stretched, affecting the release path.
- Additional flywheel mass and replacement panels require fit, load and safety validation before competition.

## Achievements and Timeline Highlights
- Failure-driven redesign requirements documented for the base and launcher chute.
- Turret concept evaluated and **not selected**; fixed-launcher architecture retained to avoid rebuilding the robot.
- Replacement panel, windmill and inertia-upgrade concepts specified in the engineering portfolio.

## Next Steps
- Fabricate and install replacements, then document completion with photos.
- Repeat intake and four-Pollen launch tests; record jams, shot consistency and motor speed.
- Verify chassis-turn aiming performance and mechanical stability.

---
*MoonWalkers FTC Team 38056 | Engineering Journal. Design selections are distinguished from fabricated, installed, or performance-tested hardware.*
