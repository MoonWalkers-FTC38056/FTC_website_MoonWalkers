## Why We Pivoted from Road Runner to the Native FTC SDK
When we began programming autonomous routines for the **2026–2027 BIOBUZZ** season, we initially prototyped trajectories using **Road Runner 1.0**. While Road Runner offers powerful spline generation, real-world testing on our rookie robot revealed critical trade-offs that led us to switch to a custom **native FTC SDK Java architecture**.

### Challenges We Encountered with Road Runner
* **Tank Drivetrain Scrub Friction:** Without dead-wheel odometry pods, high-traction tank turns on foam competition tiles introduced lateral scrub that threw off feedforward trajectory tracking.
* **Complex Tuning & State Resets:** Small changes in robot weight or battery voltage required re-running localization tuners, and failed runs occasionally left autonomous state flags stuck until a full hub restart.

### Our Native FTC SDK Solution
We engineered a clean, modular Java control stack built directly on the **FIRST Tech Challenge SDK**:
* **Closed-Loop PD IMU Heading Control:** Uses the Control Hub's onboard IMU with a proportional-derivative (PD) loop, settle-timer verification, and an anti-stall minimum power floor to hit 90° turns accurately.
* **Encoder Linear Drive:** Uses `RUN_TO_POSITION` and quadrature encoder ticks for repeatable millimeter-level forward/reverse travel.
* **Finite State Machine (FSM) Autonomous:** Structures every autonomous step (drive, align, spin flywheel, index Pollen, park) with built-in safety timeouts.

### Results on the Practice Field
Switching to the native FTC SDK cut our autonomous debugging time in half and gave our drivers consistent, repeatable starting-to-parking runs ahead of Qualifiers.
