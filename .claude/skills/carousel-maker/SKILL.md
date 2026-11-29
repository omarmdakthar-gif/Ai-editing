---
name: carousel-maker
description: Plan, write, design and deliver Instagram carousels (1080x1350 slides) for a Dubai real estate creator, from a project launch, brochure, price sheet, news item, competitor post or idea. Use this whenever the user asks for a carousel, slides, an Instagram post with several images, a "make one like this" from a reference post, a caption or hashtags for a carousel, or changes to slides, even if they never say "skill" or "carousel-maker".
---

# Carousel maker

Turns a brief into a finished, downloadable Instagram carousel. The goal is enquiries (comments, DMs, WhatsApp), so judge every slide by whether it keeps the right viewer swiping and makes them reach out.

Work from the project root. Creator details: Omar Akthar, @omarakthar.in, "(Dubai Property Consultant)", WhatsApp +971 56 837 6676, profile photo in `projects/*/img/avatar.png`. Past carousels in `projects/*-carousel/` are the best examples.

## Standing rules
- **Content before design.** When the user gives a topic but not the text, draft the slide-by-slide text in chat and wait for approval before building. When they give exact text, build straight away but fix grammar lightly and say what you changed.
- **Check every fact.** Prices, payment plans, dates, sizes, drive times, stats and "firsts" come from the brochure, factsheet, an official source or the user. Search for anything else. If a number cannot be verified, say so plainly before building and offer accurate wording. Never invent a figure, testimonial, headline or source. Do the maths visibly (e.g. 20% of AED 499K = AED 99,800) and show currency conversions with the rate and date.
- **Hearsay and competitors.** Don't name a developer, firm or person as the source of an unconfirmed claim. Don't copy another creator's design, wording or layout: keep their idea, make the design your own, and use the developer's own photos rather than the competitor's.
- **Confidential material.** Files marked confidential or "internal use" can be read for facts, but warn before putting their images or numbers on a public post.
- **Dubai advertising.** Remind the user to add the Trakheesi permit number when a post promotes a specific listing. Note that prices and offers are subject to change in the caption.
- **No promised returns.** Say "strong rental demand" or "can earn rental income once handed over", not a yield or profit figure, unless the user has an official, sourced number.
- **The hook slide stays clean.** No name, phone or "property consultant" on slide 1, so it reads as content and people swipe. The footer (photo, name, blue tick, "(Dubai Property Consultant)" or the title in PROFILE.md, WhatsApp number) goes on every other slide.
- **Readable on a phone.** Body text at least 26px on the 1080-wide canvas, headlines 52px+, no line that breaks one word onto its own line (use ` ` to keep names together), nothing important in the bottom 120px of slide 1 (Instagram's UI), and no empty gaps: if a slide has dead space, enlarge the content or add a useful line.
- **Every slide must look different from the last carousel.** Reusing information is fine; reusing a layout is not. Pick a style the user hasn't seen recently, or invent a new one.

## Workflow
1. **Brief.** Collect the topic, the materials (brochure PDFs: use `pdftotext -layout`, `pdfimages -list` and `pdfimages -j` to pull text and renders), the slide plan, the CTA keyword and the style.
2. **Draft** the slide text (unless given), then **fact-check**.
3. **Build.** Create `projects/<name>-carousel/`, copy `render.js` from any past carousel and the closest past carousel's `build.py` (see the table below), copy the profile photo to `img/avatar.png`, and put images in `img/` (crop away other people's watermarks, labels and UI with PIL; never use AI-generated "real" photos). Map slides: render a still with the Remotion `ShowcaseReel` composition (see the `dubai-map-footage` skill) and overlay labels in HTML, positioned by projecting lon/lat onto the crop.
4. **Render and look.** `python3 build.py && node render.js`, then downscale: `Image.open(f'out/raw/s{i}.png').resize((1080,1350), Image.LANCZOS)` to `out/<name>-slide-<i>.png`. Make a contact sheet and actually look at every slide. Fix overlaps, cut-off labels, awkward line breaks and empty space before showing the user.
5. **Deliver.** Publish a private download page (copy an earlier one) (Artifact with the `downloads` capability; set `const N`, titles and file names) and also send the PNGs. **Rename the published image files on every update** (v1, v2...) and null out the old ones, or the app shows cached old slides.
6. **Caption.** When asked, write the caption (hook line that matches slide 1, emoji bullet points, CTA with keyword and WhatsApp, a short "subject to change" line) and about 10 hashtags. Save everything to `post.md` with sources and open points.
7. **Commit and push** after each change.

## Styles (copy one, then change it)
In this repo the templates are the past carousels: `tweet-card-photo` = `projects/lyra-carousel` (also nakheel, palm-springs), `graveyard-sunrise-map` = `binghatti-carousel`, `car-brochure-dark` = `innova-carousel`, `editorial-magazine` = `render-reality-carousel/build.py`, `native-instagram` = `render-reality-carousel/build_b.py`, `render-or-real-quiz` = `iman-quiz-carousel`, `gold-icons-reveal` = `golden-visa-carousel`, `cartoon-vector` = `wish-carousel`. A clean copy of all of them is in `share/content-studio-starter.zip`.

| Template | Look | Good for |
|---|---|---|
| `tweet-card-photo.py` | Big photo on top, white tweet-style card with name and tick | Project launches, explainers |
| `graveyard-sunrise-map.py` | Illustrated hook (RIP tombstones), sunrise payoff, map with drive-time chips, stat cards | Price-shock hooks, location deep dives |
| `car-brochure-dark.py` | Black, red and gold; tickets, spec sheet, dashboard gauges, timeline | "X costs the same as a Dubai home" comparisons |
| `editorial-magazine.py` | Cream paper, mastheads, tape labels | Render vs reality, storytelling |
| `native-instagram.py` | Full-bleed photos, Instagram-story text highlights | Anything that should feel made on the phone (least "AI-looking") |
| `render-or-real-quiz.py` | Two full-width photos, numbered, answer stamps | Quizzes, before/after, spot the difference |
| `gold-icons-reveal.py` | Navy and gold SVG icons, delayed reveal | "This country does X..." reveals (Golden Visa) |
| `cartoon-vector.py` | Flat cartoon scenes drawn in SVG, speech bubbles, ID strip | Light-hearted, funny, relatable posts |

## What the user has liked and disliked (defaults; PROFILE.md overrides)
- Liked: urgency hooks ("RIP 1% payment plans"), the reveal held back to a later slide, rupee (INR) conversions for Indian buyers, real comparisons (student rents next door, car vs home), maps with clean labels, big highlighted numbers.
- Disliked: the same design twice, designs that look AI-generated or templated, cluttered maps, small photos, strike-throughs on hook text, footnotes on every slide, giving away the "property ad" on slide 1.
