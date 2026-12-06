---
title: "STARVE: Stop Feeding the System"
summary: "My final project for Computing through Verbs: a simulated laptop that records everything you do onto a plate, and a long press that starves the system until it forgets you, one gold seam every 12 hours."
category: "Interaction Design · Final Project"
context: "Harvard Graduate School of Design"
date: "2026"
order: 2.5
cover: "/images/starve-cover.webp"
coverAlt: "A white ceramic plate between a fork and a knife on a dark background, its center covered in orange crumbs, with dozens of thin labeled strands of data radiating out from it"
role: "Concept, research, interaction design, and the working build"
timeline: "Oct – Dec 2026 · user tests on Nov 30 · exhibition on Dec 11"
team: "Solo"
tools: ["HTML Canvas", "JavaScript", "Claude", "Figma"]
highlights:
  - "A working two-part build: a simulated desktop and a 3D plate"
  - "Every action on the desktop becomes a labeled strand of data"
  - "Refined after rotating user tests with classmates"
linksTitle: "Try it"
prototypes:
  - label: "Open the build (desktop → plate)"
    url: "https://claude.ai/artifact/VoF8fm4hJD543Tj2A9Jsys"
  - label: "Proposal and visual research catalog"
    url: "https://claude.ai/artifact/LzR3aGL84XGi5YkXLtTeRM"
skills: ["ux", "ai", "research"]
facts:
  - "Working build, user-tested"
  - "1 gold seam heals every 12 h"
---

## Overview

STARVE is the final project of my verbs practice. The verb means to stop feeding the system that learns me. Visitors use a simulated laptop: they write, scroll, shop, ask an AI, and play music. Every action is quietly recorded onto a plate that stands for them. Each piece of data is a strand pulled out of the plate, and each strand leaves a crack. To starve the system, they press and hold the plate, like holding a breath, until the strands are drawn back in and the cracks turn gold. Then the plate heals one gold seam every 12 hours. Opening the feed again starts everything over.

<div class="verb-demos" style="grid-template-columns:1fr">
  <figure>
    <video data-autoplay preload="none" loop muted playsinline poster="/images/starve-demo.webp" style="aspect-ratio:auto;background:#07080a" aria-label="Walkthrough of the build: on a simulated laptop, each click and scroll sends a string to a small plate in the corner; clicking the plate opens a 3D view of the plate surrounded by labeled strands of data; a long press winds the strands back in, the cracks turn gold, and the plate heals until it is clean"><source src="/videos/starve-demo.mp4" type="video/mp4"></video>
    <figcaption>The full loop in 50 seconds: use the computer, open the plate, hold on, heal. The healing at the end is sped up.</figcaption>
  </figure>
</div>

## Starting point

I spend most days scrolling and studying with AI, and I'm mostly passive. I accept what the feed gives me and ask the assistant before I've finished thinking. At some point my laptop seemed to know my taste, my hours, and my tone better than I could describe them. Shoshana Zuboff calls this *behavioral surplus*: data taken from everyday life and turned into predictions. The system eats my likes, but also my pauses, my late nights, and the things I leave in a cart.

## Why the usual exits fail

Leaving is designed to be hard. Nick Seaver found that recommender developers describe their job as "hooking" users. Platforms now offer resets, like TikTok's Refresh and Instagram's Recommendations Reset, but the system starts learning again right away. Obfuscation tools like *Go Rando* and *AdNauseam* fight back by adding noise. I agree there is no clean exit, but noise is still food. STARVE asks for the opposite gesture: not more, but nothing.

## From a pufferfish to a plate

My mid-term version was Puff, a pufferfish that grew as it ate your feed. The week 9 critique was clear: it was too cute to starve, it added things instead of taking them away, and it stayed inside social media. I worked through an eye, a data collage, and a "what the machine knows about me" portrait before landing on the plate.

![Four earlier versions in a grid: an eye watching over a feed; Puff the pufferfish beside a feed; a wall of cards showing what the machine knows about me; and a dense editorial data collage](/images/starve-iterations.webp)

The plate came from a lo-fi storyboard: the screen as a plate where every second on it is a bite, until you turn it face down and it goes hungry.

![Four storyboard frames of an empty plate: 'Bites 312, screen on = eating' with a few crumbs; 'Bites 1,284, every second is a bite' with a plate full of scribbles; a phone flipped face down above a plate for 5 minutes; and a clean plate reading 'STARVE, 0 bites, it went hungry'](/images/starve-storyboard-plate.webp)

The plate fixed the problems the pufferfish had. Nobody pities a plate. It turns the relationship around: **we are not the ones eating; we are what's being served.** And the goal is subtraction, an empty plate.

## How it works

**1. Use the computer.** The desktop opens on a thesis draft and a sticky-note to-do list. The list leads you through every app, and the draft ends with one question: *Is there anything you'd want it to forget?*

![A simulated laptop desktop: a thesis draft titled 'STARVE: on stopping' in a window on the left, and a yellow handwritten sticky note on the right listing five tasks for tonight](/images/starve-desktop.webp)

**2. Watch it collect.** Every click, scroll, and pause pops up a small written record, like "SHOP · ADDED TO CART," and sends a string to a plate in the corner. After ten records the plate slides onto the screen and glows where the strings end, which shows people where to click.

![The desktop mid-use: shop, feed, and AI assistant windows open, small dark labels of recorded actions next to the cursor, and thin orange and cream strings running from each label to a plate notification in the top-right corner](/images/starve-threads.webp)

**3. You are the meal.** Clicking the plate opens a 3D view. Every recorded action is a strand pulled out of the plate, labeled with what was taken, and every strand cracks it. You can drag to turn it and scroll to look closer.

**4. Hold on.** There is no button and no confirmation dialog. You press and hold the plate, like holding your breath. The screen darkens, the strands wind back into a ring, and the cracks preview gold. Let go early and it fails.

![The plate held down: the screen dimmed, a ring of wound threads circling the plate, gold lines spreading through the crumbs, and a counter reading '24 strands wound back in'](/images/starve-hold.webp)

**5. Rest while it heals.** Once sealed, the data is swallowed back into the plate and every crack turns gold, borrowing from kintsugi. A fasting clock starts, and the screen says it's time to rest: one gold seam closes every 12 hours, and opening the feed brings the cracks back.

![The plate after the seal: an empty plate with gold cracks between a fork and a knife, the words 'Time to rest' above it, 'No profile' below, and a clock counting the time since the last meal](/images/starve-rest.webp)

![Five views of the plate in sequence: fed with orange crumbs and strands; held, with gold spreading; sealed with gold cracks; healing, with fewer cracks; and healed, clean and empty](/images/starve-plate-states.webp)

## Design decisions

- **Scale: one person's computer.** STARVE isn't an app. It's a layer across the whole laptop, so it collects from writing, shopping, AI, and music, not only social media. It appears at the moment you reach for the feed, which is also the moment you can choose not to.
- **Difficulty is the meaning.** Starving shouldn't be a tap. The long press fails if you let go early, and the healing takes days. Machine unlearning (removing data and its whole lineage from a trained system) is real, and I wanted it to feel slow.
- **Three voices in the type.** The system speaks in heavy verdicts (Archivo Black), the data is logged in tracked mono capitals (IBM Plex Mono), and the person writes in a book serif and handwriting (Newsreader and Caveat).
- **Borrowed, on purpose.** The composition comes from the poster for the film *Starve*: one plate, a fork, and a blade. The orbiting strands come from [Job Hunt](https://jobhunt.asmcleod.com/) and [Merkur Design](https://merkurdesign.com/). The gold seams come from kintsugi.

## What user testing changed

At the final demo, classmates rotated through the build and used it without any explanation from me while I watched. Their feedback led to four changes:

- **Connect the desktop to the plate.** Every action now pops up a written record and sends a string back to the plate, and the plate glows where the strings end, as a hint to click it.
- **Make the gestures obvious.** I added short animated hints that each disappear once you've done the thing: a filling ring for "press & hold," a sliding cursor for "drag," and a scrolling mouse for "scroll." The space bar now works too, for trackpads set to tap-to-click.
- **Say what happens after the seal.** The screen now tells people it's time to rest, that the plate is mending, and that opening the feed starts it over.
- **Make the plate read as a plate.** A fork and a knife now sit beside it.

## What I learned

The hardest part of designing a refusal is that nothing happens. I had to make absence feel like an action: a held breath, a ring that fills, a clock that counts up. Testing showed me how much of that has to be taught on the screen itself, without a word from me. Next, I'm refining the build for the public exhibition on December 11, and I'm curious whether watching a system forget you makes it easier to trust your own taste.
