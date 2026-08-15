# Content Brief: Health Habit Book Pages (Teeth, Sleep, Eating Well)

## Purpose
Draft body copy for `books/teeth/index.html`, `books/sleep/index.html`, and `books/eating/index.html`, replacing the "In Progress" placeholder each starts from. Each page introduces the upcoming coloring book for that topic and stands alone as real content, not a teaser.

## Audience
Not researchers, not medical professionals. A parent buying a coloring book at a bookstore or scrolling past on their phone. Assume curiosity, not prior knowledge. If a sentence needs a science degree to parse, rewrite it.

## Voice
Engaging first, educational second. Curiosity does the work that authority usually does elsewhere: lead with a surprising fact or a "wait, really?" moment, then explain it. Plain language, active voice, short sentences mixed with longer ones for rhythm, not because a rule says so.

Avoid: clinical tone, textbook throat-clearing, "studies show" as an opener, any phrasing a pediatrician's pamphlet would use. This is closer to a well-written science museum placard than a health brochure.

## Compliance Language (non-negotiable)
Same rule as the vaccines book: describe what scientists observed, discovered, or found. Never claim a product prevents, treats, cures, or protects against a specific condition. This applies to teeth and sleep content too, toothpaste and fluoride claims carry their own regulatory scrutiny, sleep claims tied to specific health outcomes do as well.

Safe: "Scientists noticed that people who brushed twice a day had fewer cavities."
Not safe: "Brushing prevents cavities."

Frame every fact as a discovery with a history, a person, or a moment behind it. That's the throughline connecting this book to the vaccines one: science as a story that unfolded, not a rule handed down.

## Per-Page Structure
1. **Hook line** — one sentence, surprising or curiosity-driving, no jargon
2. **Why this matters** — 2-3 sentences, plain language, sets up the topic without moralizing
3. **The science story** — a short discovery narrative: a historical figure, a mistake, an observation, an "aha" moment. This is the section that should feel like a story, not a fact sheet.
4. **Did you know** — 3-4 short, standalone facts, each one tweet-length, each independently interesting
5. **What the coloring book covers** — 2-3 sentences bridging this page to the physical/digital product
6. **For parents & educators** — 1-2 discussion questions, same function as the vaccines book's discussion guide, keeps the educator/librarian audience served

## Topic-Specific Angles

**Teeth:** the toothbrush's surprisingly recent standardization, the accidental discovery of fluoride's effect on teeth in a Colorado town with naturally fluoridated water, or the history of dental care before modern toothpaste existed. Pick one thread, don't survey all of dental history.

**Sleep:** the discovery of circadian rhythms, REM sleep's identification in the 1950s, or pre-electric-light sleep patterns (the "first sleep, second sleep" historical pattern is a strong hook). Again, one thread, not an overview.

**Eating Well:** the discovery of the vitamin C–scurvy link, most naturally told through James Lind's 1747 citrus experiment aboard HMS Salisbury — often cited as one of the first controlled clinical trials in medical history, nearly two centuries before vitamin C itself was isolated. One thread, not a survey of nutrition science.

## Accessibility
Reading level: aim for approachable to a general adult audience, comparable to a well-edited newspaper feature, not simplified to the point of sounding like it's written for children (the adult and children's books are separate products, this page copy serves both audiences generically until the split content exists). Any fact that would need an image to make sense should be flagged with a one-line `<!-- ALT: description -->` comment for the image to come later.

## Deliverable Format
Replace the "In Progress" section in each page's existing HTML structure. Keep the shared header/footer/head pattern intact, don't touch anything outside the main content block. Output should be ready to drop in as-is, not a separate doc to copy from.
