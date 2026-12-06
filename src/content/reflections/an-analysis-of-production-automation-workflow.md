---
title: "An Analysis of Production Automation Workflow"
summary: "How a clip-by-clip audit of PAW's metadata, five style-sheet tests, and thirteen final frames showed where bias enters an automated media pipeline, and why automation shifts design decisions rather than removing them."
course: "T127 Teaching and Learning Lab · Final Analysis"
project: "production-automation-workflow"
date: "2026-12-06"
cover: "/images/paw-before-after.webp"
coverAlt: "Same three clips, before and after. Top row, first storyboard in line art: a market street, a child crossing open land with cattle, officials at a school sign. Bottom row, final storyboard: a sprawling city, a split scene of a crowded urban classroom and a small remote class, officials planning around a map"
---

## 1. Project Context and Audience

The Production Automation Workflow (PAW) is a prototype pipeline developed by Harvard's Teaching and Learning Lab (TLL) to turn faculty scripts into audiovisual learning media. A language model generates metadata for each clip, including image prompts, camera notes, and audio cues. The generated images are then combined with narration to produce a video. The long-term goal is a "one-button" first draft, allowing media designers to spend more time reviewing and refining content rather than assembling it.

This semester, my partner and I tested the workflow using the Republic of Nambara, a fictional country featured in a graduate-level case study on education finance and equity. The script deliberately leaves Nambara's location, climate, and ethnicity unspecified. This choice became central to what we learned throughout the project.

## 2. My Contribution and Design Process

My individual responsibilities included LoRA training and comparison, initial storyboard generation, metadata workflow revision in n8n, style-sheet testing, production of the final thirteen frames, and process documentation. Our project advisor developed the original workflow and produced the narration and audio. My partner also contributed to LoRA training and style-sheet development and assembled the final animatic.

My work did not follow a fixed plan. Instead, each stage began with a problem that the previous stage had revealed.

**Stage 1: Training a house style.** I trained LoRA models in ComfyUI using 180 illustrations of six characters at different training steps. Although the models captured the illustration style, faces degraded and complex scenes involving multiple characters were unsuccessful. This may have been due to the limitations of the underlying image model and a training dataset consisting mainly of individual characters on white backgrounds.

**Stage 2: Testing a stronger image model.** I tested OpenAI's image model through Figma and the Harvard AI Sandbox and generated a thirteen-frame storyboard. The visual quality improved significantly, but every frame placed Nambara in a dry, rural, sub-Saharan setting that the script never described. I realized that improving the image model alone could not solve problems originating in the metadata.

![Grid of the first 13-frame storyboard in black-and-white line art: a market street, farming, a district office, a crowded classroom, a child crossing open land with cattle, a rural school, officials, meetings, a strategy speech, school meals, and officials at a school sign](/images/paw-first-storyboard.webp)

**Stage 3: Revising the metadata.** I shifted my attention to the n8n workflow, investigating how the metadata introduced unsupported context and revising the rules that guided its generation.

**Stage 4: Style sheets and final frames.** With revised metadata, we adopted style sheets to maintain visual consistency. I generated the final thirteen frames, which my partner combined with narration into an animatic.

Throughout this process, software, VPN, and server issues frequently delayed our progress. Moving image generation to Figma and the Harvard AI Sandbox improved quality but also took this step outside the automated workflow.

## 3. Revising the Metadata Workflow

A clip-by-clip audit of the first two metadata versions revealed that the language model had filled gaps in the script with its own assumptions. The global style description placed Nambara in "a tropical or sub-Saharan African environment," while individual prompts introduced "arid landscape," "humble dwellings," and "hungry" children. These assumptions also extended to music cues, including kalimba and talking drum. Another issue was that several image prompts had shifted onto the narration of the next clip.

This was more than a technical problem. Benjamin (2019) argues that technologies can reproduce existing hierarchies through seemingly neutral defaults. In this case, the model associated poverty with a particular geographical region, potentially reinforcing a deficit narrative that the authors had deliberately avoided. Mayer's (2020) coherence principle also emphasizes removing extraneous information that may distract learners. However, these invented details were not only unnecessary but also inaccurate.

I revised the workflow in three ways:

- Added a project-notes field where producers could provide context without editing the underlying prompts.
- Introduced general rules requiring the model to use only details from the script or project notes, follow the selected style and tone, and describe visually representable content.
- Added a clip index to make misaligned prompts easier to identify.

![The n8n Extract Global Style node, with the revised rules written into the request body](/images/paw-n8n-rules.webp)

Rather than continuing to list prohibited details, I shifted toward defining what the model was allowed to include. This made the rules potentially applicable to different scripts rather than only Nambara.

Across three metadata versions, the number of clips whose prompts matched their narration without unsupported details increased from one to nine out of thirteen, with no shifted clips in the revised version. However, some prompts became too abstract, such as "representing a low-income country," leaving the image model to fill in the gaps. Both excessive detail and insufficient specificity can therefore introduce unintended assumptions.

## 4. Media and Visual Style

Guo et al. (2014) found that video production style influences learner engagement. Since LoRA struggled to maintain consistency across complex scenes, we adopted style sheets as visual references defining characters, colors, expressions, props, and sample scenes.

I generated five style sheets based on online references and tested them using the same opening scene. The comparison showed that the style sheet controls the aesthetic, while the prompt shapes the environment. All styles reproduced the dirt roads and tin roofs inherited from the metadata. The most realistic style introduced head wraps and darker skin tones that were absent from both the script and reference sheet. Clay and creature styles avoided these cues but felt too playful for a graduate-level policy case.

![The same opening market scene drawn with five style sheets: comic line art, flat paper-grain, 3D clay, candy-colored creatures, and soft children's line art](/images/paw-style-scenes.webp)

We selected a flat, paper-grain illustration style because it followed the reference sheet closely, maintained a warm but serious tone, and worked well with slow zooms and pans. However, simplifying the visuals also meant providing learners with fewer contextual cues.

Although the final thirteen frames maintained a consistent palette and cast, representation remained a concern. The model defaulted to largely light-skinned, East Asian-coded characters and predominantly female teachers. Drawing on Gronseth et al. (2021) and Burgstahler's (2015) universal design principles, diversity should be considered when developing the style sheet rather than addressed afterward.

![Grid of the 13 final storyboard frames in a flat, warm illustration style: a sprawling city, farming and a workshop, an election office, a lively classroom, students struggling with reading, a split scene of crowded and remote classrooms, a damaged classroom, officials reviewing budgets and grants, a planning meeting, a national strategy poster, school meals, and officials planning over a map](/images/paw-final-storyboard.webp)

Several frames also contained invented budget figures and strategic priorities. Following Mayer's (2020) redundancy principle, unnecessary on-screen text should be avoided, while necessary figures should come directly from the script and be added during editing.

These findings suggest that bias enters at two points: through the language model's metadata and through the image model's own associations. Revising the metadata addressed the first but not the second.

## 5. Learning Through the Project: Cognitive Apprenticeship

Collins (2006) describes cognitive apprenticeship as a process in which learners develop expertise by observing, practicing, and reflecting on expert thinking.

I experienced this when I presented my first metadata revision to my advisor. Rather than telling me exactly what to change, he asked two questions: Should I add more rules or make the existing ones more general? Would these rules still work for a completely different topic?

These questions helped me understand how he approaches prompt design. I then applied his reasoning by rewriting the rules around a single guiding principle and testing them against the script. What made this experience valuable was the opportunity to understand his thinking and apply it independently.

The project also helped me translate learning theory into practical design decisions. I learned to evaluate AI-generated content beyond its technical and visual quality, considering its accuracy, representation, and potential impact on learners. However, while our metadata audits, style comparisons, and storyboard reviews provided evidence of production quality, their impact on learning remains untested.

## 6. Limitations, Next Steps, and Conclusion

Each metadata version and style test was run only once, so the findings suggest trends rather than reliable effects. The next steps are to test the rules on unrelated scripts, improve character diversity, prevent invented on-screen text, and evaluate learning outcomes.

Ultimately, the goal of PAW is to integrate all media production elements and stages into a single automated workflow capable of generating complete educational videos.

Wiener (1950) cautioned against delegating decisions to machines without understanding the purposes they serve. Throughout this project, I realized that automation does not eliminate design decisions but shifts them into prompt writing, style selection, and human review. While AI can make production more efficient, ensuring that educational content is accurate, inclusive, and meaningful remains a human responsibility.

Although there is still a long way to go before PAW becomes a fully integrated production workflow, I am excited to see how it develops and what it could make possible for educational media production.

## References

- Benjamin, R. (2019) *Race after technology: Abolitionist tools for the New Jim Code*. Cambridge: Polity Press.
- Burgstahler, S.E. (ed.) (2015) *Universal design in higher education: From principles to practice*. 2nd edn. Cambridge, MA: Harvard Education Press.
- Collins, A. (2006) 'Cognitive apprenticeship', in Sawyer, R.K. (ed.) *The Cambridge handbook of the learning sciences*. Cambridge: Cambridge University Press, pp. 47–60. doi: [10.1017/CBO9780511816833.005](https://doi.org/10.1017/CBO9780511816833.005).
- Gronseth, S.L., Michela, E. and Ugwu, L.O. (2021) 'Designing for diverse learners', in McDonald, J.K. and West, R.E. (eds.) *Design for learning: Principles, processes, and praxis*. EdTech Books. Available at: [https://edtechbooks.org/id/designing_for_diverse_learners](https://edtechbooks.org/id/designing_for_diverse_learners) (Accessed: 6 December 2026).
- Guo, P.J., Kim, J. and Rubin, R. (2014) 'How video production affects student engagement: An empirical study of MOOC videos', in *Proceedings of the First ACM Conference on Learning @ Scale*. New York: ACM, pp. 41–50. doi: [10.1145/2556325.2566239](https://doi.org/10.1145/2556325.2566239).
- Mayer, R.E. (2020) *Multimedia learning*. 3rd edn. Cambridge: Cambridge University Press. doi: [10.1017/9781316941355](https://doi.org/10.1017/9781316941355).
- Wiener, N. (1950) *The human use of human beings: Cybernetics and society*. Boston, MA: Houghton Mifflin.
