---
title: "From LEGO to Metal: Our Journey into FTC Robotics"
date: 2026-10-18
author: "MoonWalkers"
tags: ["Robot Build", "Learning", "Hardware"]
archived: false
category: "Engineering Stories"
---

# From LEGO to Metal: Our Journey into FTC Robotics

*MoonWalkers FTC Team 38056 | Engineering Stories*

When we started with the goBILDA kit, the robot was mostly a collection of channels, wheels, chains, wires and parts we were still learning to name. We had built robots before in FLL, but FTC felt different almost immediately. There was more room to design things our way, and a lot more ways to get something wrong.

The first job was figuring out how everything belonged together. Our CAD/Design Team worked through the chassis layout and started thinking about where the intake, launcher and electronics would fit. It was easy to focus on whether a part could be attached. The harder question was whether we could still reach the screws, route the wires and repair it later.

Meanwhile, the Software/Coding Team was getting familiar with the REV Control Hub and Driver Hub. We learned that naming a motor in code is only useful if it matches the actual hardware configuration. We also explored color and distance sensors. Reading a value is one thing; knowing whether that value means anything useful when the robot is moving is another.

The mentors/coaches helped us slow down and check the basics. That advice made more sense as the build progressed. A cable near a moving part or a bracket in the wrong place can turn into a problem several sessions later.

We did not finish those early sessions with a competition-ready robot. We finished with a better picture of what we were building and how we wanted to test it. Instead of trying to make everything work at once, we began separating the robot into smaller systems we could understand.

# 📦 Unboxing the goBILDA Starter Kit & Assembling Our First FTC Chassis

The leap from plastic LEGO pegs to heavy-duty aluminum channels is officially underway! This week, Team #38056 received our **goBILDA Starter Chassis Kit**, marking our first official build session as a FIRST Tech Challenge rookie team.

Transitioning from FLL means we are leaving block-snapping behind and picking up hex keys, locknuts, and precision metal gears. Here is how our first build day went down.

---

## 📦 The Unboxing: A Whole New World of Hardware

When the massive goBILDA box arrived, the entire team gathered around. Coming from FLL, we are used to organized sorting trays of plastic beams. Opening this kit felt like stepping into a real mechanical machine shop.

* **First Impressions:** The build quality is incredible. Everything is heavy, anodized aluminum, and uses a pattern-based system (the 8mm grid) that makes alignment straightforward.
* **The Mecanum Wheels:** The biggest highlight for the team was holding the massive Mecanum wheels. Seeing the specialized, angled rollers in person made us realize just how agile an FTC robot can be compared to our old dual-wheel FLL robots.
* **The Hardware Inventory:** We spent the first hour sorting the different lengths of M4 screws, specialized bearing pillars, and the powerful Yellow Jacket planetary gearmotors.
  
![Our team opening the goBILDA starter kit](assets/images/unboxing-kit.jpg)
---

## 🛠️ The Build Process: Assembling the Starter Robot

We decided to build the standard Strafer Chassis configuration to get a baseline understanding of how the goBILDA ecosystem fits together. We divided into two sub-teams: the Chassis Frame Team and the Drivetrain Team.

### Step 1: Squaring the Frame
Using the low-profile U-channels, we mapped out our outer square frame.
* **What we learned:** Tightening screws in metal is completely different than FLL. We quickly learned about "hand-tightening" everything first to ensure the frame stays perfectly square before locking down the screws with our hex drivers.

### Step 2: Mounting the Yellow Jacket Motors
Each of the four Mecanum wheels is powered by its own dedicated motor. We mounted the motors inside the U-channels to keep them protected from potential field collisions.
* **The Pivot:** We initially mounted one of the motor faceplates backward, which threw off the alignment of the drive axle. We had to disassemble the corner, consult the goBILDA digital blueprint, and re-mount it. A classic rookie mistake, but a great learning moment for our build team!

### Step 3: Installing the Mecanum Wheels
This was the most critical step. Mecanum wheels must be installed in a specific "X" pattern when looking at the robot from above. If you mix up the left and right wheels, the robot won't strafe correctly. We carefully checked the roller orientation before locking the hub collars into place.

---

## 📊 Reflections & Next Steps

### Transition Milestone

| Metric / Feature | FLL Era | FTC Era (Today) |
| :--- | :--- | :--- |
| **Primary Material** | Plastic LEGO Technic | Heavy-duty Aluminum Channels |
| **Fasteners** | Friction Pegs & Axles | M4 Hex Screws & Locknuts |
| **Movement Capability** | Forward, Backward, Tank Turn | 360° Omnidirectional Strafing |

### What's Next?
Now that we have a completed, rolling mechanical chassis, our programming sub-team is taking over. Next week, we will plug in our Control Hub, configure our gamepads, and write our very first Java-based TeleOp code to make this heavy-metal beast move!

*The early journal dates attached to this story are reconstructed and still need confirmation from our team records.*

## Behind the Story: Engineering Evidence
- [2026-09-20 engineering journal](../journal/2026-09-20-getting-started-with-our-robot-build.md)
- [2026-10-04 engineering journal](../journal/2026-10-04-learning-the-control-hub-and-sensors.md)
- [2026-10-18 engineering journal](../journal/2026-10-18-from-mechanical-assembly-to-subsystem-testing.md)

[Explore our engineering milestones](../data/milestones.json)

Stay tuned for **Blog Log #2**!