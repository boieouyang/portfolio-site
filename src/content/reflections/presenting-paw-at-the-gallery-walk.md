---
title: "Presenting PAW at the Gallery Walk"
summary: "Presenting our Production Automation Workflow at the T127 Gallery Walk showed me that the hardest part of the project was not building it, but explaining it simply and in five minutes."
course: "T127 Teaching and Learning Lab · Reflection 04"
project: "production-automation-workflow"
date: "2026-12-04"
cover: "/images/tll05-gallery-walk.webp"
coverAlt: "Our Gallery Walk station: a monitor shows the title slide of the PAW Pipeline Roadmap deck with an illustrated market street, a laptop beside it plays the Nambara animatic, and a printed T127 Gallery Walk card for our project"
---

The hardest part of the Gallery Walk was not building the prototype. It was explaining it.

By December, our project on TLL's Production Automation Workflow (PAW) had grown into a 31-slide deck, an interactive roadmap, a prompt audit, five style-sheet tests, thirteen final frames, and an animatic. All of it was accurate, but there was simply too much of it. We aimed to walk each group through the project in five minutes. In practice, each walkthrough took five to eight minutes, and we still skipped slides to get there. A gallery walk is a different medium from a presentation: people come and go at different times, don't follow your slide order, and decide within the first thirty seconds whether to stay. A deck built to document a whole semester was not built for that.

![Our Gallery Walk station: the PAW Pipeline Roadmap deck on a monitor, the Nambara animatic playing on a laptop, and the printed T127 Gallery Walk card for our project](/images/tll05-gallery-walk.webp)

[View our Gallery Walk deck (Google Slides)](https://docs.google.com/presentation/d/12NxVTX6L6a26LEECutZPvTRSHO4qVHnbA3oXVPesy6Y/edit?usp=sharing).

## Where visitors stopped

The part that held people's attention was not the finished video or the style comparisons. It was the metadata, and specifically the bias we found in it. Our case study describes Nambara, a fictional country whose script never says where it is. Yet the language model that writes the image prompts placed it in "a tropical or sub-Saharan African environment," and that one guess carried through every prompt that followed, down to the music cues. Once visitors saw the original script next to what the model wrote, they understood the problem almost immediately. Several then wanted to know where else the same thing could happen.

This surprised me. I had expected people to be drawn to the images, but the step they found most interesting was the one that is usually invisible: the text that tells the image model what to draw. For me, that confirmed something I had concluded halfway through the semester. The quality of the final media depends less on the image model than on the metadata behind it.

## What visitors asked

Most questions fell into two groups.

The first was about how the pipeline works: which tools we used, how the stages connect, and where n8n fits. These were harder to answer well than I expected. I knew every component, but when I listed them, people lost the thread. What worked better was one sentence: PAW aims to turn a faculty member's course script into a first draft of learning media with one button, so producers spend their time reviewing instead of assembling. Once that sentence was in place, I could hang each tool on it.

The second group asked which steps still need a person, and whether the automation really saves time. These questions went to the heart of the project. My honest answer was that automation did not remove the need for human judgment; it moved it. Judgment now lives in the rules we wrote into the prompts, the criteria we used to choose a style, and the checkpoints where someone compares each frame with its narration. That answer seemed to land more than any statistic from our audit.

## Presenting as a team

My partner and I divided the station by stage, so whoever had done the work explained that part. I covered the metadata audit, the prompt revisions, and the image generation, and my partner covered the video assembly. Beyond being fair, this improved the conversation. Visitors' questions were sharper when they reached the person who had made the decisions, because that person could explain the trade-offs, not just the outcome. It also helped me separate my own contribution from the shared prototype, which I was writing about in my individual analysis the same week.

The split had a cost, though. Each handoff between us added time, and because each of us wanted to do justice to our own stage, neither of us cut as much as we should have. That is part of why our walkthroughs ran long.

## What this means for my capstone

The main lesson for my capstone is that I need to explain the project more simply, and in less time. The Gallery Walk showed me that the parts people grasped fastest were concrete: a script that names no country set beside a prompt that names a continent, and a clear statement of where a person still has to step in. The parts they struggled with were the lists of tools and stages.

For the final version, I want to cut the deck down to the slides that carry the argument and rehearse it to fit within five minutes. Everything else, such as the full audit, the five style tests, and the server challenges, can live in the roadmap and the portfolio for people who want to look closer. I also want the project to read as a story rather than a system diagram. Each stage should begin with the problem the previous stage revealed, and each claim should be supported by something visitors can see for themselves.

The question we ended our presentation on remains the right one to carry forward: which checks can a machine take over, and which should always stay with people? The Gallery Walk convinced me that the project will be most useful if anyone, not only the people who built it, can follow the answer in five minutes.

Earlier reflection: [Many Small Judgments Behind One Button](/writing/many-small-judgments).
