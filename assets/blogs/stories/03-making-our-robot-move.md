---
title: "Making Our Robot Move: From First Code to Autonomous Control"
date: 2026-12-02
author: "MoonWalkers"
tags: ["Software", "Control Hub", "Autonomous"]
archived: false
category: "Engineering Stories"
---

# Making Our Robot Move: From First Code to Autonomous Control

*MoonWalkers FTC Team 38056 | Engineering Stories*

There was a point when getting a servo to move with a gamepad felt like a big win. It was. We had spent time changing commands, checking the REV Driver Hub and trying again when the motor did not respond. Then it finally did what we asked.

That success did not last long as a feeling of “we've figured out programming.” The drivetrain had other ideas.

During TeleOp testing, the drive motors sometimes did nothing. At other times, the robot moved in the wrong direction or paused when we did not expect it to. We checked code, encoder readings and wiring. One problem turned out to be a motor power cable that was not fully connected. It was a useful reminder that the bug is not always in the program.

Once we could drive with the joysticks, the questions changed. Could we tell the robot to travel a specific distance? Could we make it turn and stop? Our November 23 notes record a commanded **300 mm** movement working. We also started writing rotation routines and learning the math behind them.

Desmos became part of the discussion. We used coordinates, vectors and trigonometry to understand how a robot's heading relates to where it should go. Some of that was new to us, and we were still figuring out how to turn the math into reliable movement.

What made this stretch important was not one perfect program. It was learning to isolate a problem. Test the motor. Check its direction. Check the encoder. Then test the movement. That approach eventually shaped how we thought about autonomous code, too.

We still need repeated measurements of distance and turning accuracy. A single successful run is a good start, not a calibration result.

## Behind the Story: Engineering Evidence
- [2026-11-02 engineering journal](../journal/2026-11-02-from-servo-commands-to-gamepad-control.md)
- [2026-11-11 engineering journal](../journal/2026-11-11-prototype-testing-exposes-mechanical-interference.md)
- [2026-11-23 engineering journal](../journal/2026-11-23-first-successful-launch-and-controlled-drive-movement.md)
- [2026-12-02 engineering journal](../journal/2026-12-02-autonomous-foundations,-sensors-and-robot-math.md)

[Explore our engineering milestones](../data/milestones.json)
