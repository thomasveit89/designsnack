# Examples pilot: 10 principles

Source of truth: `examples-pilot.json`. This file is generated for review.

Each example is linked to **one situation** and has a **basis**: **research** means a study backs it directly; **practice** means a reasonable application of the principle, or experience. Sources marked ⚠︎ need verifying before they go live.

Under each principle there is a slot for **your experience**. Leave it empty if nothing comes to mind.

---

## Hick's Law

**Navigation and information architecture**  
Your main navigation has grown to 12 top-level items as every team added its section.  
→ Group items into 5–7 categories people would actually look for, and move rarely used ones into a secondary menu. Fewer, clearer choices make each visit faster.  
<sub>practice</sub>

**Pricing and plans**  
You're deciding how many plans to show on the pricing page.  
→ Three plans with one highlighted is usually easier to choose from than five. If you need more, add a step that asks what people need and recommend one plan.  
<sub>practice</sub>

**Forms and data entry**  
A form asks people to pick their country from a list of 195.  
→ Hick's Law is about unfamiliar, equally likely options. A long but predictable list is fine when you add type-ahead search and preselect the likely country. Don't split it into steps just to shorten it.  
<sub>practice · Nuance: the law describes reaction time for equally likely choices; ordered, familiar lists scan much faster.</sub>

**Design reviews and presenting to stakeholders**  
A stakeholder asks why the settings page shows only the essentials.  
→ Every extra option adds decision time for everyone, including the 90% who never need it. Point to Hick's Law and show where the advanced options still live.  
<sub>practice</sub>

> **Your experience:** 

---

## Fitts's Law

**Checkout and payments**  
On mobile, the 'Place order' button sits at the top right of a long checkout screen.  
→ Make the primary action large and keep it in easy thumb reach, for example in a sticky bar at the bottom. On phones, distance is measured from the thumb, not the cursor.  
<sub>research · Hoober (2013), How do users really hold mobile devices?</sub>

**Errors, warnings and destructive actions**  
'Delete project' sits right next to 'Save' and is the same size.  
→ Use Fitts's Law in reverse: make destructive actions smaller and place them further away from frequent ones, so they're hard to hit by accident.  
<sub>practice</sub>

**Complex tools and dense information**  
Your desktop app puts frequent tools in small icons scattered around the canvas.  
→ Screen edges and corners are the fastest targets with a mouse, because the cursor stops there. Context menus that open at the cursor are faster still: the distance is zero.  
<sub>research · Fitts (1954); Walker & Smelcer (1990) ⚠︎</sub>

> **Your experience:** 

---

## Aesthetic-Usability Effect

**A/B tests, analytics and metrics** · *from you*  
You A/B test a redesigned page against the current one.  
→ The more polished variant can win on looks alone, hiding whether the actual change helped. Keep visual polish equal across variants, or test the functional change in isolation.  
<sub>practice</sub>

**Design reviews and presenting to stakeholders** · *from you*  
You show an early, unpolished prototype to stakeholders.  
→ People judge usability by polish, so a rough prototype can be dismissed and a slick one approved too early. Say what kind of feedback you need, and match the fidelity to it.  
<sub>practice</sub>

**User research and usability testing**  
You run a usability test with a high-fidelity prototype.  
→ Participants rate attractive interfaces as easier to use and are more forgiving of problems. Watch what people do, not what they say, and expect polished prototypes to underreport issues.  
<sub>research · Kurosu & Kashimura (1995); Tractinsky et al. (2000); Sauer & Sonderegger (2009)</sub>

> **Your experience:** 

---

## Sunk Cost Fallacy

**Planning, estimation and prioritization**  
A feature has been in development for six months, and early data says people don't want it.  
→ The six months are spent either way. Decide based on what the next months will bring, not on what's already invested. Ask: knowing what we know now, would we start this today?  
<sub>research · Arkes & Blumer (1985)</sub>

**Design reviews and presenting to stakeholders**  
Your team defends a design direction mainly because of the effort already put into it.  
→ Separate the effort from the evaluation. Compare the options on their merits, and make it safe to drop work: killing a weak direction early is a result, not a loss.  
<sub>practice</sub>

**Redesigns and changing existing products**  
You're moving users from an old workflow they've invested years in.  
→ Users weigh their past investment heavily, even when the new way is better. Import their data, keep familiar landmarks, and show what carries over before showing what's new.  
<sub>practice</sub>

> **Your experience:** 

---

## Barnum-Forer Effect

**User research and usability testing**  
Your new personas read well and everyone on the team agrees with them.  
→ If a persona could describe almost anyone ('values convenience, short on time'), it won't help any decision. Check that each persona would lead to a different design choice.  
<sub>practice</sub>

**Content, copy and messaging**  
You write 'recommended for you' copy for a personalization feature.  
→ Generic statements feel personal at first, but people notice when the recommendations don't match. Base personalization on real signals, and say what it's based on.  
<sub>practice</sub>

**Onboarding and first use**  
An onboarding quiz ends with a 'your profile' result.  
→ Results that flatter everyone feel accurate in the moment but say little. Make the result change something real: the setup, the content or the plan.  
<sub>research · Forer (1949)</sub>

> **Your experience:** 

---

## Loss Aversion

**Cancellation, downgrades and offboarding**  
Someone starts cancelling their subscription.  
→ Honestly showing what they'll lose (projects, history, saved settings) is fair and often effective. Guilt-trip buttons like 'No, I don't want to save money' damage trust.  
<sub>practice</sub>

**Pricing and plans**  
You're designing a free trial.  
→ A reverse trial (full features first, then a downgrade) uses loss aversion: people feel what they'd lose instead of imagining what they'd gain. Be clear upfront about what happens when it ends.  
<sub>practice</sub>

**Redesigns and changing existing products**  
You plan to remove a feature that a small group uses heavily.  
→ Losses feel about twice as strong as equal gains, so the removal will be felt far more than any new feature. Announce early, offer an alternative, and help people export or migrate.  
<sub>research · Kahneman & Tversky (1979); Tversky & Kahneman (1992)</sub>

> **Your experience:** 

---

## Anchoring Bias

**Pricing and plans**  
You decide the order of plans on the pricing page.  
→ The first price people see becomes the reference for the rest. Showing the higher plan first makes the middle one feel reasonable. Keep the anchor real, not an inflated fake 'original price'.  
<sub>research · Tversky & Kahneman (1974); Ariely, Loewenstein & Prelec (2003)</sub>

**Planning, estimation and prioritization**  
In a planning meeting, someone says 'this should take about two weeks' before anyone else has estimated.  
→ The first number anchors everyone else's estimate. Have people estimate independently first, for example with planning poker, then discuss.  
<sub>research · Studies on anchoring in software estimation (e.g. Jørgensen & Sjøberg) ⚠︎</sub>

**Design reviews and presenting to stakeholders**  
You present three design options to stakeholders.  
→ The option shown first sets the bar for the others. Decide the order deliberately, and say which one you recommend and why, instead of letting order decide for you.  
<sub>practice</sub>

> **Your experience:** 

---

## Social Proof

**Content, copy and messaging**  
You want more people to do something, like turning on two-factor authentication.  
→ 'Most people in your team have enabled 2FA' works better than a generic plea. Never say 'many people don't do this'. That spreads the norm you want to avoid.  
<sub>research · Goldstein, Cialdini & Griskevicius (2008); Cialdini (2003)</sub>

**Landing pages and marketing**  
Your landing page shows logos and testimonials.  
→ Proof works best from people similar to the visitor. A testimonial from a peer in the same industry beats a famous logo that doesn't match their situation.  
<sub>practice</sub>

**Product listings and comparisons**  
A product list has a 'most popular' badge.  
→ A popularity badge helps undecided people choose quickly. Make sure it's true and kept up to date, because fake popularity is easy to spot and costs trust.  
<sub>practice</sub>

> **Your experience:** 

---

## Peak-End Rule

**Checkout and payments**  
Your checkout ends on a plain 'Order #48213 received' page.  
→ The end shapes how the whole purchase is remembered. Confirm clearly, say what happens next, and add one small moment of delight. An awkward end can undo a smooth flow.  
<sub>practice</sub>

**User research and usability testing**  
In interviews, people describe their experience with your product.  
→ People remember peaks and endings, not averages, so their summary skips the middle. Ask them to walk through specific recent moments, or use diaries, to capture the full picture.  
<sub>research · Kahneman et al. (1993); Redelmeier & Kahneman (1996)</sub>

**Design reviews and presenting to stakeholders**  
You plan the order of a design review or workshop.  
→ End on the strongest point: the clearest result or the decision you need. A session that ends in open questions or logistics will be remembered that way.  
<sub>practice</sub>

> **Your experience:** 

---

## Progressive Disclosure

**Settings and personalization**  
Your settings page has grown to 40 options.  
→ Show the few settings most people change, and put the rest behind 'Advanced'. Experts can still find everything, and nobody else has to read through it.  
<sub>practice</sub>

**Onboarding and first use**  
Your app asks for notification and location permissions on first launch.  
→ Ask at the moment the permission is needed and the benefit is obvious, like location when someone first searches nearby. Asking upfront without context gets far more refusals.  
<sub>practice</sub>

**Forms and data entry**  
A sign-up form has fields that only apply to some people, like company details.  
→ Show those fields only once they're relevant, for example after someone picks 'business account'. The form looks shorter, and nobody fills in what they don't need.  
<sub>practice</sub>

> **Your experience:** 

---

## Stats

- **Examples:** 31 (21 practice, 10 research)
- **Situations used:** 17 of 25. Design reviews and presenting to stakeholders 5 · Pricing and plans 3 · User research and usability testing 3 · Forms and data entry 2 · Checkout and payments 2 · Planning, estimation and prioritization 2 · Redesigns and changing existing products 2 · Content, copy and messaging 2 · Onboarding and first use 2 · Navigation and information architecture 1 · Errors, warnings and destructive actions 1 · Complex tools and dense information 1 · A/B tests, analytics and metrics 1 · Cancellation, downgrades and offboarding 1 · Landing pages and marketing 1 · Product listings and comparisons 1 · Settings and personalization 1
