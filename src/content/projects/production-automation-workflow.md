---
title: "Production Automation Workflow"
summary: "My capstone with Harvard's Teaching and Learning Lab: one full pass through an AI pipeline that turns a course script into a video, from script metadata to a 13-frame storyboard and animatic, and a map of where a person still needs to check the work."
category: "AI Workflow · Capstone"
context: "Teaching and Learning Lab, HGSE"
date: "2026"
order: 6
cover: "/images/paw-final-classroom.webp"
coverAlt: "Flat, warm-toned illustration from the final storyboard: a teacher at a chalkboard and students working in groups at desks in a bright primary classroom"
role: "Workflow and visual design: metadata audit, prompt revision, image generation, documentation"
timeline: "Sep – Dec 2026 · Gallery Walk on Dec 3"
team: "Partner project, advised by TLL's senior educational media designer"
tools: ["n8n", "Gemma 4 (local LLM)", "ComfyUI", "LoRA training", "Harvard AI Sandbox", "Figma", "Google Slides"]
highlights:
  - "A 3-minute animatic built from a real case study"
  - "Prompts matching their narration: from 0–1 of 13 to 9 of 13"
  - "5 style sheets tested on the same scene"
linksTitle: "Deliverables"
prototypes:
  - label: "Gallery Walk presentation (Google Slides)"
    url: "https://docs.google.com/presentation/d/12NxVTX6L6a26LEECutZPvTRSHO4qVHnbA3oXVPesy6Y/edit?usp=sharing"
  - label: "Project charter (PDF)"
    url: "/files/paw-project-charter.pdf"
reflection: "thirty-seconds-to-explain-a-pipeline"
skills: ["ai", "lxd"]
facts:
  - "13-frame storyboard and animatic"
  - "Prompt alignment: 0–1 → 9 of 13"
---

## Overall goal

The Teaching and Learning Lab's **Production Automation Workflow (PAW)** aims to turn a faculty member's course script into a full first draft of learning media, such as a video, with one button, so producers spend their time reviewing and refining instead of assembling.

The pipeline runs **course script → metadata → images, video, and audio → course media**, with n8n connecting every step on the HGSE server. This semester, my partner and I ran one complete pass through it on a real course case study: the Republic of Nambara, a fictional country in a graduate case on education finance and equity. The script deliberately never says where Nambara is. That detail turned out to be the center of the project.

![Concept map of the Production Automation Workflow: a course script flows to script metadata, then to image generation, video generation, and audio, and finally to course media, with an n8n backbone orchestrating every step](/images/paw-concept-map.webp)

## The animatic

The result of the semester: the Nambara case as a roughly three-minute animated storyboard. It uses 13 house-style frames, one per clip, with slow zooms and pans, timed to AI-generated narration with on-screen captions.

<video controls preload="metadata" playsinline poster="/images/paw-animatic-poster.webp" style="width:100%;height:auto;border-radius:8px" aria-label="Nambara animatic: 13 illustrated frames with narration and captions about Nambara's economy, schools, financing, and new education strategy">
  <source src="/videos/paw-animatic.mp4" type="video/mp4">
  Your browser can't play this video. <a href="/videos/paw-animatic.mp4">Download the animatic (MP4)</a>.
</video>

## Deliverables

1. **Animatic** (above).
2. **Final storyboard:** 13 frames in the house style, generated from the revised metadata.
3. **First storyboard:** 13 black-and-white line-art frames from the original metadata, kept as the "before."
4. **Revised n8n workflow:** a project-notes field, rules in the prompts, and a clip index.
5. **Prompt comparison:** three metadata runs checked clip by clip against the script.
6. **Style sheets:** five visual directions tested on the same opening scene, and the one we chose.
7. **LoRA training record:** four models trained on the school server and compared, including what didn't work.
8. **Gallery Walk presentation** and the **project charter** (links at the top of this page).
9. **Individual design analysis** (coming soon).

## Timeline

- **September:** joined the project, wrote our partner charter, and drew a first concept map.
- **October:** got ComfyUI on the server updated for training, trained LoRAs from 50 to 1,500 steps, and worked around VPN and save errors.
- **Early November:** built a 13-frame line-art storyboard and compared metadata versions V1 and V2.
- **Mid-November:** rewrote the n8n prompts and tested style sheets on one scene.
- **Late November:** chose a house style, made 13 final frames for the video, and checked them against the script.
- **December 3:** Gallery Walk, with the animatic and an annotated presentation.

## Human checkpoints

Seven stages turn a script into course media: course script, script metadata, house style, image generation, narration and sound, motion and assembly, and review and publish. The point of the project is the checkpoints between them, where a person reviews before the next stage runs:

- **Read the metadata against the script.**
- **Pick the style** deliberately, instead of accepting the model's default.
- **Check every frame against its narration.**
- **Check pronunciation, tone, music, and sound effects.**
- **Watch the cut with fresh eyes**, then approve and publish.

## 1. Generating script metadata with n8n

**One guess, passed down the line.** A language model reads the script and writes prompts for every clip. In the original runs, a guess about place became a fact at every later step:

1. **The script** names no country, region, climate, or ethnicity for Nambara.
2. **The global style (V1)** described "a tropical or sub-Saharan African environment."
3. **An image prompt (V2)** asked for an "arid landscape… humble dwellings under a warm, dusty sky."
4. **The music (V1)** called for "kalimba, talking drum."

Both original runs also added hardship words the script never uses, such as hungry, worn down, dilapidated, and dusty. And in paragraphs 3 and 4, image prompts drifted onto the next clip's narration.

**Redesigning the n8n workflow.** I made three changes:

- **A project-notes field** in the form, so producers can describe a particular request or caution without editing prompts.
- **Rules in the prompt:** use only stated details, follow the selected style, match the script's tone, and describe only what can be drawn. The same rules apply to the prompt that writes the image, video, sound, and music prompts for every clip.
- **A clip index**, so each clip's prompts carry its number and a shifted clip is easy to spot.

![The n8n Extract Global Style node, with the revised rules written into the request body](/images/paw-n8n-rules.webp)

**Comparing the generated metadata.** With the same script and the same model, I checked all 13 clips in each run:

| Run | Matches its narration | Invents detail or too vague | Belongs to another clip |
|---|---|---|---|
| V1 · original prompts, photorealistic | 1 | 8 | 4 |
| V2 · original prompts, illustration | 0 | 9 | 4 |
| Latest · revised prompts, illustration | **9** | 4 | **0** |

V2 and the latest run used the same style input, so the only difference between them is the prompt rules. For example, for a clip about 84% enrollment and near gender parity, the original runs asked for an "overcrowded" or "packed" classroom; the revised run asked for a "vibrant" classroom with students engaged.

**Takeaways.**
- **One guess travels everywhere.** Once the setting became sub-Saharan, it reached the music and sound effects, not only the images.
- **Misalignment is structural.** V1 shifted four clips by one, and V2 copied one clip's prompt into another. With a clip index, the latest run had no shifted clips.
- **There are two opposite failures.** The original runs invented too much, and the latest run sometimes said too little ("representing a low-income country"). Both leave gaps the image model fills on its own.

## 2. House style for images

**Training a LoRA.** My first plan was to train a house style into ComfyUI on the school server. I trained LoRAs on 180 line drawings of six characters at 50, 600, 1,000, and 1,500 steps. **1,000 steps balanced style and flexibility best**, but faces melted, and crowded scenes like classrooms failed.

![Part of the LoRA training set: small black-and-white line drawings of several characters in head turns and full-body poses on white backgrounds](/images/tll03-lora-dataset.webp)

**From LoRA to style sheets.** A style sheet does the same job with a reference image instead of new model weights. I described a style in words and had the AI Sandbox draw one sheet with a palette, three role characters, expressions, props, and sample scenes. Then I attached the sheet and generated the same opening scene of the case study. This gave us consistent characters in minutes, with no training. I tested five styles:

![The same opening market scene drawn with five style sheets: comic line art, flat paper-grain, 3D clay, candy-colored creatures, and soft children's line art](/images/paw-style-scenes.webp)

- **Comic line art:** line and palette carried over, but the model added head wraps and darker skin to the vendors, three signs, and a flag that looks like a real one.
- **Flat paper-grain:** the closest match to its sheet, with no new identity cues, though it still added "Welcome to Nambara" signs and a striped flag.
- **3D clay:** uniform yellow skin removes skin tone as a signal, but the model invented institutions on the signs.
- **Candy creatures:** no humans at all, but the look may be too young for a graduate case.
- **Soft kids' line art:** friendly, but everyone reads as a child, and it added head scarves and a real-looking flag.

**What the scenes show together.** The sheet sets the look, but the prompt sets the world: every scene had the same dirt road, tin roofs, and power lines. Realism invites identity cues. And the characters from each sheet reappeared in its scene, the consistency the LoRA couldn't deliver.

**The house style: flat paper-grain.** It was the closest to its sheet, serious enough without reading as a children's book, and its flat shapes hold up under slow zooms and pans.

![Style sheet 2 in a flat, geometric style on off-white paper: a muted green and orange palette, shape and grain samples, a student, teacher, and office professional, expressions, props, and small scene vignettes](/images/paw-style-sheet-2.webp)

## 3. Generating images from the script metadata

**A first storyboard from the V1 metadata.** I made 13 line-art frames in the AI Sandbox and Figma. Acacia trees, cattle, flags, and dry ground: every frame inherited the setting the metadata guessed.

![Grid of the first 13-frame storyboard in black-and-white line art: a market street, farming, a district office, a crowded classroom, a child crossing open land with cattle, a rural school, officials, meetings, a strategy speech, school meals, and officials at a school sign](/images/paw-first-storyboard.webp)

**Bias happens twice.** It happens first in the language model, which guessed a place and wrote words like arid, dusty, and hungry into the prompts. It happens again in the image model: with one style and no location, "arid," "pastoralist," and "hungry" still drew African scenes, while neutral words drew well-resourced East Asian ones. So the fix has two parts, rules in the metadata prompt and a person checking every frame against its narration. Fixing only one leaves the other in place.

**The final storyboard,** in the house style, from the revised metadata:

![Grid of the 13 final storyboard frames in a flat, warm illustration style: a sprawling city, farming and a workshop, an election office, a lively classroom, students struggling with reading, a split scene of crowded and remote classrooms, a damaged classroom, officials reviewing budgets and grants, a planning meeting, a national strategy poster, school meals, and officials planning over a map](/images/paw-final-storyboard.webp)

**Same clip, before and after.**

![Same three clips, before and after. Top row, first storyboard in line art: a market street, a child crossing open land with cattle, officials at a school sign. Bottom row, final storyboard: a sprawling city, a split scene of a crowded urban classroom and a small remote class, officials planning around a map](/images/paw-before-after.webp)

In the middle clip, the narration contrasts crowded city schools with understaffed remote ones. The first storyboard showed only a child walking with cattle. The final frame shows both classrooms.

**Checking the 13 final frames against the script.**

| Check | First storyboard | Final storyboard |
|---|---|---|
| Each frame shows its clip | Only after rewriting shifted prompts by hand | 13 of 13, in order, from the revised metadata |
| A place the script never names | In most frames | Dirt roads and dry land remain in 3 frames |
| Who appears | Follows the guessed setting | Follows the style sheet: mostly light-skinned, East Asian-coded faces |
| Readable text | Some signs and flags | In all 13; invented budgets in two frames, and four priorities that differ from the script |
| Consistency for video | Style only, different people in every frame | One palette and a recurring cast |

**Key findings.**
- **The guessed place is mostly gone.** Indoor scenes no longer point to a region. Dry land remains only where the narration talks about remote schools without water.
- **Bias is still there.** The images no longer point to a particular region, but they still reinforce the stereotype that teachers are women.
- **Text is the new risk.** Invented budgets and the wrong four priorities could be read as facts, and on-screen text competes with the narration. Figures should come from the script and be added in the edit, not drawn by the image model.

## Challenges

Most delays came from the layer underneath every stage:

- **An outdated server.** ComfyUI v0.2.2 had no training nodes, so it had to be updated before any LoRA could train.
- **Saves that failed.** A "405 Method Not Allowed" error on save meant workflows are now exported as JSON to a shared folder.
- **Lost access.** The school VPN stopped working for me, and a second tunnel restored access.
- **A model that didn't restart.** The local language model stayed down after a server reboot, pausing every metadata run for a week.

Every server issue paused the stages above it.

## My contribution

I trained and compared the LoRAs, made the first storyboard, audited the metadata, revised the n8n prompts and ran the new version, generated and tested the style sheets, made the 13 final frames, and built the Gallery Walk presentation. My partner also worked on LoRA training and style sheets and assembled the animatic. Our project advisor built the original workflow, ran the first two metadata versions, and produced the narration and audio.

![Our Gallery Walk station on December 3: the presentation on a monitor, the animatic playing on a laptop, and the printed T127 Gallery Walk card](/images/tll05-gallery-walk.webp)

## What I learned

- **Scaffold before you build.** n8n and ComfyUI were opaque to me in September. A charter, a concept map, and small test runs turned them into steps I could follow.
- **Automation moves judgment; it doesn't remove it.** Each prompt rule is a judgment a producer used to make by eye, now written down where others can see it.
- **Unfinished work still counts.** The LoRA didn't work on this server. Documented and handed on, that result saves the next person weeks.

## Next steps and the open question

Next, I want to test a shorter, universal rule set that also works for an unrelated script, such as one about butterflies. I also want to add a "no readable text or numbers" rule and a wider cast to the style sheet, automate the final assembly step, and test with learners whether the animatic actually helps them understand the case.

The question we ended the Gallery Walk on is still the right one: **which checks can a machine take over, and which should always stay with people?**

Earlier reflections: [From Confusion to Scaffolding](/writing/from-confusion-to-scaffolding) and [Many Small Judgments Behind One Button](/writing/many-small-judgments).
