# Evidence ratings, batch 1

From `evidence-batch1.json`. Saved to the database on 2026-12-17.

| Principle | Rating | Why |
|---|---|---|
| Backfire Effect | **contested** | Large follow-up studies rarely find it. Correcting people usually works, at least a little. |
| Decision Fatigue | **contested** | The theory behind it failed in large multi-lab tests, and a 2025 study of over 230,000 real medical judgments found no sign of it. |
| Zeigarnik Effect | **contested** | A 2025 meta-analysis found no memory advantage for unfinished tasks. It did find that people tend to go back and finish them. |
| Priming | **mixed** | Seeing one thing does make related things come to mind faster. But famous claims that subtle cues change behavior have failed to replicate. |
| Choice Overload | **mixed** | One meta-analysis found an average effect near zero. A later one found the effect is real under certain conditions, such as hard comparisons or unclear preferences. |
| Dunning-Kruger Effect | **mixed** | People do misjudge their own skill, but much of the famous pattern can be explained by statistics. Researchers still disagree about what remains. |
| Nudging Principle | **mixed** | Defaults work well on average. Other nudges tend to have small effects in real life, and published studies overstate them. |
| Miller's Rule | **mixed** | Working memory really is limited, but the number seven is outdated. Newer research suggests about four items. |
| Decoy Effect | **mixed** | It works in studies where options are described in numbers. With realistic products, 19 experiments found no sign of it. |
| Unit Bias | **limited** | Based on a few food studies from 2006. Later researchers questioned the explanation, and it's barely tested in digital products. |
| Loss Aversion | **established** | A review of 607 estimates found that losses weigh about twice as much as gains on average, and the theory behind it replicated in 19 countries. The strength varies by situation. |
| Picture Superiority Effect | **established** | That pictures are remembered better than words is well supported. Why it happens is still debated, and the claim that images are processed '60,000 times faster' has no scientific source. |

---

## Backfire Effect: contested

Large follow-up studies rarely find it. Correcting people usually works, at least a little.

**One-liner**
- *Now:* Contradictory information can reinforce existing beliefs instead of challenging them.
- *New:* The idea that correcting people makes them believe even more strongly. It happens far less often than people think.

**Definition**
- *Now:* The Backfire Effect refers to the psychological phenomenon where presenting people with evidence that contradicts their existing beliefs actually strengthens those beliefs, rather than changing them. This can be particularly prevalent in situations where beliefs are deeply held or emotionally charged.
- *New:* In 2010, a study suggested that facts can backfire: people shown a correction sometimes held on to their belief even more. Larger studies since then have rarely found this. Corrections usually help, but the change can be small, and people still don't like being told they're wrong. How you present the facts matters.

**Avoid**
- *Now:* Do not ignore the potential impact of the Backfire Effect on user decision-making
- *New:* Use the Backfire Effect as a reason not to correct wrong information

**Example**
- *Now:* Lead with the correct fact and why it's true, not with the myth. Repeating the myth, even to debunk it, makes it more familiar.
- *New:* Lead with the correct fact and why it's true. If you need to mention the myth, do it once and clearly mark it as wrong.

**Sources:** Wood & Porter (2019), The Elusive Backfire Effect · Swire-Thompson, DeGutis & Lazer (2020), Searching for the Backfire Effect

---

## Decision Fatigue: contested

The theory behind it failed in large multi-lab tests, and a 2025 study of over 230,000 real medical judgments found no sign of it.

**One-liner**
- *Now:* Too many choices exhaust mental energy and impair decision quality.
- *New:* The idea that decisions get worse the more of them we make. Popular, but the evidence is weak.

**Definition**
- *Now:* Decision Fatigue refers to the deteriorating quality of decisions made by an individual, after a long session of decision making. It is now understood as one of the causes of irrational trade-offs in decision making.
- *New:* Decision fatigue says that making many decisions drains us, so later ones get worse. It builds on the theory that willpower runs out like a battery, which large studies have mostly failed to confirm. Asking for fewer decisions is still good design, for a simpler reason: every decision costs time and effort.

**Example**
- *Now:* Every extra decision makes the next one harder and abandoning more likely. Offer one relevant add-on at most.
- *New:* Every extra decision stands between people and what they came for. Offer one relevant add-on at most.

**Sources:** Hagger et al. (2016), A Multilab Preregistered Replication of the Ego-Depletion Effect · Vohs et al. (2021), A Multisite Preregistered Paradigmatic Test of the Ego-Depletion Effect · Andersson et al. (2025), No evidence for decision fatigue using large-scale field data from healthcare

---

## Zeigarnik Effect: contested

A 2025 meta-analysis found no memory advantage for unfinished tasks. It did find that people tend to go back and finish them.

**One-liner**
- *Now:* People remember interrupted tasks better than completed ones
- *New:* People tend to go back to what they've started, but they don't reliably remember it better

**Definition**
- *Now:* Incomplete or interrupted tasks are better remembered than completed tasks. This creates mental tension that keeps the task active in memory until it's finished, which can be leveraged to increase engagement.
- *New:* In the 1920s, Bluma Zeigarnik reported that people remember interrupted tasks better than finished ones. Taken together, later studies don't support this. What does hold up is a related finding, the Ovsiankina effect: people tend to pick an interrupted task up again. That's the part that matters for design, for example in drafts, unfinished profiles and progress bars.

**Example**
- *Now:* Show the profile as unfinished, with a progress ring and the next step. Open tasks are more likely to stay on people's minds.
- *New:* Show the profile as unfinished, with a progress ring and the next step. People tend to finish what they've started, if it's easy to pick up again.

**Sources:** Ghibellini & Meier (2025), Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects

---

## Priming: mixed

Seeing one thing does make related things come to mind faster. But famous claims that subtle cues change behavior have failed to replicate.

**One-liner**
- *Now:* Priming leverages users' past experiences to influence their interaction with a design.
- *New:* What people have just seen shapes how they understand what comes next.

**Definition**
- *Now:* Priming, a cognitive bias in UX design, is the principle where a user's exposure to one stimulus influences their response to a subsequent stimulus. This is often leveraged in UX design to guide user behavior and interactions based on their past experiences or pre-existing knowledge.
- *New:* Seeing one thing makes related ideas come to mind more easily: after the word 'doctor', people recognize 'nurse' faster. In design, the words, images and questions people see first affect how they read what follows. Don't expect more than that: a subtle cue won't reliably change what people do.

**Avoid**
- *Now:* Never overlook the significant impact of a user's past experiences on their interactions with your design.
- *New:* Expect a color, word or image to steer behavior on its own.

**Source**
- *Now:* https://www.creativebloq.com/advice/the-power-of-priming-in-web-design
- *New:* Dai, W., et al. (2023). Priming behavior: A meta-analysis of the effects of behavioral and nonbehavioral primes on overt behavioral outcomes

**Sources:** Doyen et al. (2012), Behavioral Priming: It's All in the Mind, but Whose Mind? · Dai et al. (2023), Priming Behavior: A Meta-Analysis

---

## Choice Overload: mixed

One meta-analysis found an average effect near zero. A later one found the effect is real under certain conditions, such as hard comparisons or unclear preferences.

**One-liner**
- *Now:* Too many options can paralyze decision-making
- *New:* Too many options can make choosing harder, mostly when they're difficult to compare

**Definition**
- *Now:* When faced with too many choices, people often experience decision paralysis, make poorer choices, or avoid deciding altogether. The paradox of choice suggests that while some choice is good, too much choice can be overwhelming.
- *New:* With too many options, people may put off the decision or feel less happy with it. But the number alone isn't the problem. It happens mainly when options are hard to compare, the decision is difficult, or people don't know what they want. A large selection works fine when it's easy to narrow down.

**Example source**
- *Now:* Iyengar & Lepper (2000); Scheibehenne et al. (2010)
- *New:* Iyengar & Lepper (2000); Chernev et al. (2015)

**Source**
- *Now:* https://www.nngroup.com/articles/tyranny-of-small-decisions/
- *New:* Chernev, A., Böckenholt, U., & Goodman, J. (2015). Choice overload: A conceptual review and meta-analysis

**Sources:** Iyengar & Lepper (2000), When Choice is Demotivating · Scheibehenne, Greifeneder & Todd (2010), Can There Ever Be Too Many Options? · Chernev, Böckenholt & Goodman (2015), Choice overload: A conceptual review and meta-analysis

---

## Dunning-Kruger Effect: mixed

People do misjudge their own skill, but much of the famous pattern can be explained by statistics. Researchers still disagree about what remains.

**One-liner**
- *Now:* People with low ability overestimate their competence
- *New:* People are poor judges of their own skill, and beginners may overestimate it most

**Definition**
- *Now:* Individuals with limited knowledge or competence in a domain overestimate their own knowledge or competence in that domain. This affects how users perceive their skill level and their willingness to seek help or follow guidance.
- *New:* In the original 1999 study, the weakest performers overestimated themselves the most. Later work showed that a good part of this pattern appears through statistics alone, so be careful with the popular version, 'the less people know, the more confident they are'. The practical lesson still holds: self-ratings are a weak measure of skill.

**Sources:** Kruger & Dunning (1999), Unskilled and Unaware of It · Gignac & Zajenkowski (2020), The Dunning-Kruger effect is (mostly) a statistical artefact

---

## Nudging Principle: mixed

Defaults work well on average. Other nudges tend to have small effects in real life, and published studies overstate them.

**Definition**
- *Now:* Nudging is a UX principle where users can be subtly influenced into making certain decisions.
- *New:* A nudge changes how a choice is presented without removing any options, for example through a default, a reminder or the order of a list. Defaults have the strongest support. Most other nudges have small effects: in 126 real-world trials in the US, the average gain was 1.4 percentage points. So test them, and don't expect them to fix a weak offer.

**Sources:** Jachimowicz et al. (2019), When and why defaults influence decisions · DellaVigna & Linos (2022), RCTs to Scale: Comprehensive Evidence from Two Nudge Units · Maier et al. (2022), No evidence for nudging after adjusting for publication bias

---

## Miller's Rule: mixed

Working memory really is limited, but the number seven is outdated. Newer research suggests about four items.

**One-liner**
- *Now:* People can only hold 7±2 items in working memory
- *New:* People can only hold a few things in mind at once: closer to four than to seven

**Definition**
- *Now:* The average person can hold about 7 (plus or minus 2) items in their working memory at once. This applies to navigation menus, form fields, and any interface requiring users to remember multiple pieces of information.
- *New:* In 1956, George Miller described a limit of about seven items, and he meant it as a rough figure. Newer research puts it at around four meaningful groups. The limit applies to what people have to remember, not to what they can see. It isn't a rule for how many items a menu may have.

**Do**
- *Now:* Limit main navigation to 5-9 items maximum
- *New:* Keep information visible instead of asking people to remember it

**Avoid**
- *Now:* Create navigation menus with more than 9 top-level items
- *New:* Use 7±2 as a limit for menus or lists people can see

**Sources:** Miller (1956), The Magical Number Seven, Plus or Minus Two · Cowan (2001), The magical number 4 in short-term memory

---

## Decoy Effect: mixed

It works in studies where options are described in numbers. With realistic products, 19 experiments found no sign of it.

**One-liner**
- *Now:* Make your preferred choice more attractive by introducing an obviously inferior option.
- *New:* A clearly weaker option can make a similar, better one look more attractive.

**Definition**
- *Now:* The Decoy Effect is a cognitive bias where people tend to have a change in preference between two options when presented with a third option that is asymmetrically dominated. This third option is the 'decoy' that is intended to make one of the other options more attractive.
- *New:* When people hesitate between two options, a third one that is clearly worse than only one of them can tip the choice toward that one. This shows up mostly when options are compared in numbers, such as price and storage. With products people can see or try, it often disappears. Its authors described it as a demonstration, not as a marketing tool.

**Do**
- *Now:* Introduce an option that is clearly inferior to make your preferred choice stand out
- *New:* Check whether a weak option in your lineup is shifting choices by accident

**Example**
- *Now:* A clearly weaker option next to it makes it look better. If you use one, keep it a real, honest option, or simply make the annual plan's value obvious.
- *New:* A clearly weaker option next to it can make it look better, but the effect is unreliable. Making the annual plan's value obvious is the safer and more honest way.

**Sources:** Huber, Payne & Puto (1982) · Frederick, Lee & Baskin (2014), The Limits of Attraction · Huber, Payne & Puto (2014), Let's Be Honest About the Attraction Effect

---

## Unit Bias: limited

Based on a few food studies from 2006. Later researchers questioned the explanation, and it's barely tested in digital products.

**One-liner**
- *Now:* Users perceive single servings or portions as the natural and appropriate amount
- *New:* People tend to see one unit of something as the right amount

**Definition**
- *Now:* Unit bias is a cognitive bias in which individuals believe that a single unit or portion of any given item is the correct and satisfactory amount. This principle suggests that users feel more satisfied and comfortable when they consume, use, or interact with single units or portions.
- *New:* In experiments with snacks, people took more when the single units were larger, as if one unit was simply the right amount. The idea comes from food research. Using it for lessons, plans or packages is plausible, but it's an assumption you should test.

**Sources:** Geier, Rozin & Doros (2006), Unit Bias · Kerameas et al. (2015)

---

## Loss Aversion: established

A review of 607 estimates found that losses weigh about twice as much as gains on average, and the theory behind it replicated in 19 countries. The strength varies by situation.

**Definition**
- *Now:* The psychological principle that people feel the pain of losing something twice as strongly as the pleasure of gaining the same thing. Users are more motivated to avoid losses than to acquire gains of equal value.
- *New:* Losing something weighs more than gaining the same thing, on average about twice as much. So people often work harder to keep what they have than to get something new of equal value. How strong this is depends on the person and the situation.

**Sources:** Kahneman & Tversky (1979), Prospect Theory · Ruggeri et al. (2020), Replicating patterns of prospect theory for decision under risk · Brown et al. (2024), Meta-analysis of Empirical Estimates of Loss Aversion

---

## Picture Superiority Effect: established

That pictures are remembered better than words is well supported. Why it happens is still debated, and the claim that images are processed '60,000 times faster' has no scientific source.

**One-liner**
- *Now:* Images are processed faster and remembered better than text.
- *New:* People remember pictures better than words.

**Definition**
- *Now:* The Picture Superiority Effect refers to the phenomenon where pictures and images are more likely to be remembered than words. This is because visual stimuli are processed more quickly and easily by the brain, enhancing comprehension and memory recall.
- *New:* People are more likely to remember something they saw as a picture than something they read as a word. The effect is about memory, not about understanding: an image only helps if it shows what you mean. For abstract or precise information, words are often clearer, and the two work well together.

**Avoid**
- *Now:* Rely solely on text for important information
- *New:* Replace precise text with an image that can be misread

**Sources:** Paivio (1971) · Nelson, Reed & Walling (1976)
