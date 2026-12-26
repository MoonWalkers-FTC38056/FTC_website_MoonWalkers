# 🌙 MoonWalkers | FTC Team 38056

**Design. Build. Test. Learn. Repeat.**

Welcome to the official website repository for **MoonWalkers, FIRST Tech Challenge (FTC) Team 38056**. This site shares our team's journey through the **BIOBUZZ** season, from learning the goBILDA StarterBot and REV Control Hub to developing, testing, and improving our competition robot.

We built this site for fellow students, families, mentors, sponsors, other FTC teams, and judges who want to see not only what our robot can do, but **how we got there**.

> Our robot does not always work on the first try. That's why we document the attempts that fail, the changes we make, and the things we learn along the way.

## Explore the website

| Section | What you'll find |
| --- | --- |
| **Home** | Team introduction, highlights, and recent updates |
| **Engineering Stories** | Student-voice articles about major achievements, setbacks, and design choices |
| **Engineering Journal** | Date-wise goals, experiments, troubleshooting, and test observations |
| **Engineering Decisions** | Alternatives we considered, trade-offs, decisions, and validation plans |
| **Milestone Timeline** | Key achievements connected to their stories and engineering evidence |
| **Team & Gallery** | Our team journey and photos, where available |

*Some sections may still be under development. The content model below describes the intended organization, not a claim that every page is already live.*

## Our engineering journey

A few highlights from our documented work:

- **Getting started:** Assembling and learning the goBILDA StarterBot, REV electronics, and color/distance sensing.
- **First controls:** Getting a servo to respond to gamepad and software commands.
- **Drivetrain:** Troubleshooting wiring, motor direction, and encoder feedback; testing commanded movement.
- **Intake:** Demonstrating collection and retention of four Pollen game pieces in one cycle.
- **Launcher:** Achieving our first successful Pollen launch, then investigating jams, chute geometry, and flywheel inertia.
- **Autonomous:** Exploring Road Runner and Pedro Pathing before choosing a testable, FTC SDK-based finite-state-machine (FSM) approach for our current hardware.
- **First scrimmage:** Driving and scoring Pollen into the Hive; our log records **6th place among 13 teams**.
- **Design trade-offs:** Keeping a fixed launcher instead of redesigning the robot for a turret, and dropping Nectar launching after inconsistent adjustable-chute experiments.

**A successful prototype is not the same as a validated competition mechanism.** Our journals and decision records distinguish observed results from designs that still need testing.

## How our documentation fits together

We keep three kinds of content separate so readers can choose their level of detail:

1. **Engineering Stories** explain the bigger picture in an approachable student voice.
2. **Engineering Journals** preserve date-wise technical evidence, including problems and unsuccessful tests.
3. **Engineering Decision Records (ADRs)** explain why we selected or rejected a design, including its trade-offs.

The **milestone timeline** connects important achievements to the relevant story and journal entry. A story can link to several sessions, while one journal entry may support multiple stories.

### Suggested content organization

```text
stories/                  # Public-facing narrative Markdown articles
journal/                  # Date-wise engineering records
decisions/               # Architecture and engineering decision records
data/
  stories.json            # Public story metadata
  journal-index.json      # Journal-to-story relationships
  decisions.json          # Engineering decision index
  milestones.json         # Shared milestone timeline
assets/                   # Images, styles, and scripts (adapt to repo layout)
README.md
```

> **Repository note:** This is a recommended logical layout. Use the actual paths in the website's renderer and build configuration; do not move existing files without updating their references.

## Featured engineering decisions

| Record | Decision |
| --- | --- |
| ADR-001 | FTC SDK FSM rather than relying on advanced pathing frameworks for this iteration |
| ADR-002 | Fixed launcher rather than a rotating turret |
| ADR-003 | Polycarbonate replacement concepts for damaged plastic panels |
| ADR-004 | Weighted single-flywheel concept rather than a dual-motor launcher |
| ADR-005 | Custom windmill paddle design rather than the stock feeder |
| ADR-006 | No Nectar launching with the current chute |
| ADR-007 | No Pollen or Nectar scoring in the Flower for the current strategy |

Some records describe **design selections pending fabrication or repeatable validation**. See each ADR's status before treating it as a completed robot modification.

## Working with this repository

### Previewing the site

This repository contains website content and frontend assets. The exact run command depends on the current implementation:

- For a **static HTML/CSS/JavaScript** site, use a local static-file server or the repository's documented development workflow.
- For a site with a **package manager/build system**, follow the scripts in its `package.json` and any deployment configuration.
- Do not assume that opening an HTML file directly will load Markdown or JSON through `fetch()`; browsers may restrict local file access.

### Adding an engineering story

1. Create a Markdown article in the public stories location.
2. Give it a descriptive title, date, author (`MoonWalkers`), and relevant tags.
3. Add an entry to the story index if the website uses a JSON manifest.
4. Link the supporting journal entries and applicable ADRs.
5. Preview the rendered article on desktop and mobile before publishing.

### Adding an engineering journal entry

1. Record the **actual session date**, goals, work performed, observed results, issues, and next steps.
2. Use **CAD/Design Team**, **Software/Coding Team**, and **mentors/coaches** rather than individual names in public engineering content.
3. Include measurements, photos, or code references when available.
4. Distinguish a proposed design, a single successful test, and a repeatable result.
5. Connect major achievements to the milestone timeline.

### Adding an engineering decision

Use a new `ADR-###` Markdown file with:

- **Context:** What problem were we solving?
- **Alternatives:** What options did we consider?
- **Decision:** What did we choose, and why?
- **Trade-offs:** What did we gain and give up?
- **Validation:** How will we know it worked?
- **Status:** Proposed, chosen, tested, or superseded.

Update the decision index and link the ADR from related stories.

## Content and contribution guidelines

We want the website to sound like **our team**, not a technical brochure.

- Write naturally, using real observations and specific moments from our sessions.
- Keep the technical detail in the journal; use stories to explain why the work mattered.
- Be honest about failed experiments, unresolved problems, and abandoned ideas.
- Never invent test numbers, dates, match results, or completed features.
- Get permission before publishing identifiable student photos or personal information.
- Credit external images, code, libraries, and design references appropriately.
- Check Markdown links, JSON validity, image loading, and mobile readability before merging changes.

### Suggested pull-request checklist

- [ ] Facts and dates checked against team records
- [ ] Public text reviewed by at least one student
- [ ] Story, journal, and ADR links work
- [ ] JSON indexes updated where needed
- [ ] Images have descriptive alt text and appropriate permission/credit
- [ ] Desktop and mobile layouts checked
- [ ] No credentials, private contact details, or sensitive robot/network configuration committed

## Technology and robotics tools

Our documented work includes **HTML, CSS, JavaScript, Markdown, JSON, FTC SDK Java, Android Studio, REV Control Hub/Driver Hub, goBILDA components, Tinkercad**, and experiments with **Road Runner** and **Pedro Pathing**. The website's exact build and hosting stack should be confirmed from the repository configuration.

## FIRST and trademarks

**FIRST Tech Challenge** is a program of **FIRST**. This is a student team website; references to FIRST, REV Robotics, goBILDA, and other products identify the programs and tools we use and do not imply endorsement.

## About MoonWalkers

**MoonWalkers | FTC Team 38056**

We're a student robotics team learning how to turn ideas into working systems. We share our progress because the design decisions, failed tests, and improvements are just as much a part of engineering as the final robot.

**Keep building. Keep testing. Keep learning.** 🌙
