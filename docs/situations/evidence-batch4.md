# Evidence ratings, batch 4

From `evidence-batch4.json`. Saved to the database on 2026-12-17.

| Principle | Rating | Why |
|---|---|---|
| Aha! Moment | **rule-of-thumb** | A product team concept, not a research finding. The famous "7 friends in 10 days" at Facebook was a correlation, so reaching a number like that does not prove it makes people stay. |
| Cognitive Load | **established** | That working memory is limited is very well supported. How to measure load, and how to split it into types, is still debated. |
| Consistency & Standards | **mixed** | Experiments agree less than you might expect. Consistent pages can reduce errors, but effects on speed and satisfaction are often small or missing. |
| Contrast Principle | **established** | Vision research clearly shows that things which differ enough from their surroundings, for example in color, draw attention. |
| Delighters Principle | **mixed** | The Kano model behind it is widely used, but a review of two decades of work found little research on how to create delight on purpose. |
| Discoverability | **limited** | A test with 179 people found that hidden menus were used less and made tasks harder. It comes from one consultancy, and other parts of the idea are less tested. |
| Error Prevention | **mixed** | The goal is sensible, but studies disagree on how to reach it. One form test favored checking each field right away, two others favored showing errors at the end. |
| External Trigger | **mixed** | In a review of 19 health studies, 11 found that regular prompts helped. In an app with 1,255 users, a push message raised use in the next 24 hours by only about 4%. |
| Feedback Loop Principle | **limited** | In an early experiment with 48 people, 86% liked having a progress bar. The well-known time limits, such as one second, rest more on expert judgment than on tests. |
| Feedforward | **rule-of-thumb** | A design concept with a solid theory behind it. The main papers define and sort the idea, they do not measure how much it helps. |
| Fitts's Law | **established** | One of the best-tested laws in interface research, with decades of studies. Finger touch is less precise than a mouse, so small targets need extra care. |
| Flow State | **mixed** | Across 28 studies, matching challenge to skill had a moderate link with flow. Flow also goes along with better performance, but it is unclear which causes which. |
| Hick's Law | **mixed** | Solid in the lab for quick reactions to known options. Whether it applies to menus and pages is disputed, and some researchers say it even argues against cutting options. |
| Jakob's Law | **limited** | Nielsen's observation, not a tested law. Studies do support parts of it: typical-looking websites appeal more at first sight, and people find things faster where they expect them. |
| Law of Proximity | **established** | Grouping by closeness has been studied for a century, and the effect can be measured precisely. |
| Law of Similarity | **established** | One of the classic grouping principles, confirmed by a century of vision research. |
| Occam's Razor | **rule-of-thumb** | A thinking principle, not something a study can prove. Related experiments show that people tend to add things and overlook what they could remove. |
| Pareto Principle | **rule-of-thumb** | A common pattern, not a fixed ratio. In one software vendor's data from 615 customer accounts, about 12% of features got 80% of the clicks. |
| Progressive Disclosure | **limited** | In small experiments from the 1980s, beginners learned a word processor faster when advanced functions were blocked. Much of the rest is design experience. |
| Provide Exit Points | **rule-of-thumb** | A long-standing usability guideline. No experiment seems to test exit options directly. |
| Recognition over Recall | **established** | Memory research clearly supports it. In a classic study, people saw 10,000 pictures and later picked out the right ones 83% of the time. |
| Self-Initiated Triggers Principle | **rule-of-thumb** | No study seems to compare reminders people set themselves directly with those set by an app. Related research on concrete if-then plans is strong. |
| Sensory Appeal | **mixed** | A meta-analysis of 43 studies found that adding sound or touch to visual feedback improves performance. The emotional bond often claimed is not well supported. |
| Serial Position Effect | **established** | A classic memory finding. A field test with website links found a similar pattern: the first link got the most clicks, and the last got more than those in the middle. |
| Shaping | **limited** | The method comes from decades of learning research. In apps, the best evidence is walking trials from one team, where goals that adapt to the person tended to beat a fixed 10,000 steps. |
| Signifiers | **limited** | In an eye-tracking test, people spent 22% more time looking at pages where clickable elements were hard to spot. That is one study by one consultancy. |
| Skeuomorphism | **mixed** | Studies that compared realistic and flat designs found few clear differences. In one, older people even preferred the flat version of a banking site. |
| Temptation Coupling | **limited** | Two field experiments, both involving the same researcher, found more gym visits. In the first, the effect faded after a break. In the second, with 6,792 people, weekly visits rose by 10 to 12%. |
| Tesler's Law | **rule-of-thumb** | An observation from Larry Tesler's work on software, not a research result. Useful as a question: who should deal with this complexity? |
| Visual Anchors | **rule-of-thumb** | A practical design term rather than a research one. The best support is for headings: in experiments, they helped people find information in a text faster. |
| Visual Hierarchy | **mixed** | Color and size clearly guide attention. But when researchers tested a common model of where people look first on a web page, it did not predict this well. |
| Von Restorff Effect | **established** | Studied since 1933 and well supported for memory: an item that differs from the others in a list is remembered better. It says less about what people click. |
| Weber's Law | **established** | One of the best-documented findings about perception, especially for medium intensities. It becomes less exact for very weak signals. |

---

## Aha! Moment: rule-of-thumb

A product team concept, not a research finding. The famous "7 friends in 10 days" at Facebook was a correlation, so reaching a number like that does not prove it makes people stay.

**One-liner**
- *Now:* The moment users comprehend and appreciate the core value of a product.
- *New:* The moment when people first experience what a product does for them

**Definition**
- *Now:* The Aha! Moment refers to the precise instant when users initially understand and value the main benefit of a product. It's a crucial point in the user journey where a product's purpose becomes clear, leading to increased engagement and loyalty.
- *New:* The Aha! Moment is when someone first feels the value of a product for themselves, not just reads about it. Teams often look for an early action that goes along with people staying. That action is a clue, not proof: people who do it may have been more motivated from the start.

**Source**
- *Now:* Alan Cooper (2004) - The Inmates Are Running the Asylum
- *New:* Ellis, S., & Brown, M. (2017). Hacking Growth

**Sources:** Mixpanel, Magic numbers are an illusion · Ellis & Brown (2017), Hacking Growth

---

## Cognitive Load: established

That working memory is limited is very well supported. How to measure load, and how to split it into types, is still debated.

**One-liner**
- *Now:* Minimize mental effort to enhance user engagement and comprehension.
- *New:* The more effort an interface takes, the less is left for the task itself

**Definition**
- *Now:* Cognitive Load refers to the total amount of mental effort being used in the working memory. In the context of user interface design, cognitive load is the amount of brain power required to use the product. The less cognitive load, the easier the product is to use.
- *New:* Cognitive load is how much of our limited working memory a task takes up. Part of it comes from the task itself, and part from how it is presented. Design can mostly lower the second part, like hunting for a button or decoding jargon.

**Sources:** Sweller (1988), Cognitive load during problem solving · de Jong (2010), Cognitive load theory, educational research, and instructional design

---

## Consistency & Standards: mixed

Experiments agree less than you might expect. Consistent pages can reduce errors, but effects on speed and satisfaction are often small or missing.

**Definition**
- *Now:* Users should not have to wonder whether different words, situations, or actions mean the same thing. Consistency within your product and adherence to platform conventions reduces cognitive load and improves usability.
- *New:* People should not have to wonder whether different words or actions mean the same thing. Use the same solution for the same problem within your product, and follow the conventions of the platform. The clearest benefit is fewer errors.

**Source**
- *Now:* https://www.nngroup.com/articles/ten-usability-heuristics/
- *New:* Nielsen, J. (1994). 10 Usability Heuristics for User Interface Design. https://www.nngroup.com/articles/ten-usability-heuristics/

**Sources:** Ozok & Salvendy (2000), Measuring consistency of web page design · Mendel (2010), Clemson University

---

## Contrast Principle: established

Vision research clearly shows that things which differ enough from their surroundings, for example in color, draw attention.

**One-liner**
- *Now:* Use high contrast to draw user attention and emphasize key elements.
- *New:* What differs most from its surroundings gets noticed first

**Definition**
- *Now:* The Contrast Principle refers to the use of distinct visual differences between elements to draw users' attention and create emphasis. High contrasting elements stand out, guiding the user’s eye to important information or actions.
- *New:* An element draws attention when it clearly differs from what is around it, for example in color, size or direction. It is the difference that counts, not the color itself: an orange button does not stand out on an orange page.

**Source**
- *Now:* Don Norman (2013)
- *New:* Wolfe, J. M., & Horowitz, T. S. (2004). What attributes guide the deployment of visual attention and how do they do it?

**Source**
- *Now:* Jakob Nielsen (1994)
- *New:* W3C (2023). Web Content Accessibility Guidelines (WCAG) 2.2

**Sources:** Wolfe & Horowitz (2004), What attributes guide the deployment of visual attention · W3C, Web Content Accessibility Guidelines 2.2

---

## Delighters Principle: mixed

The Kano model behind it is widely used, but a review of two decades of work found little research on how to create delight on purpose.

**One-liner**
- *Now:* Exceed user expectations with unexpected positive experiences for memorable moments.
- *New:* Small, unexpected extras can please people, once the basics work

**Definition**
- *Now:* The Delighters Principle suggests that providing users with unexpected and positive interactions can lead to memorable experiences, thereby exceeding their expectations and increasing satisfaction. This principle is highly influential in creating a positive emotional response, reinforcing user engagement and increasing brand loyalty.
- *New:* Delighters are features people do not expect and do not miss, but enjoy when they are there. The idea comes from the Kano model, which separates them from basics that only get noticed when they fail. What delights today may be taken for granted later.

**Source**
- *Now:* Norman, D. (2005). Emotional Design: Why We Love (or Hate) Everyday Things
- *New:* Löfgren, M., & Witell, L. (2008). Two decades of using Kano's theory of attractive quality: A literature review

**Sources:** Kano et al. (1984) · Löfgren & Witell (2008), Two decades of using Kano's theory of attractive quality

---

## Discoverability: limited

A test with 179 people found that hidden menus were used less and made tasks harder. It comes from one consultancy, and other parts of the idea are less tested.

**One-liner**
- *Now:* Design for users to swiftly find and access key features in your interface
- *New:* People can only use a feature if they find out it exists

**Definition**
- *Now:* Discoverability refers to how easily a user can identify and utilize important functions within a digital interface. The easier it is for users to find and use key functionalities, the better the user experience.
- *New:* Discoverability is how easily people notice what a product can do and how to do it, without being told. It is not the same as findability, which is about finding something you already know is there.

**Source**
- *Now:* Jakob Nielsen (1994) - Usability Engineering
- *New:* Pernice, K., & Budiu, R. (2016). Hamburger Menus and Hidden Navigation Hurt UX Metrics. Nielsen Norman Group

**Sources:** Pernice & Budiu (2016), Nielsen Norman Group · Norman (2013), The Design of Everyday Things

---

## Error Prevention: mixed

The goal is sensible, but studies disagree on how to reach it. One form test favored checking each field right away, two others favored showing errors at the end.

**Definition**
- *Now:* Good design prevents users from making errors in the first place. This involves eliminating error-prone conditions, asking for confirmation of destructive actions, and providing constraints that guide users toward correct choices.
- *New:* The best error message is the one nobody needs. Remove situations where mistakes are easy, add helpful limits, and make actions reversible. Confirmation questions help less than they seem to, because people get used to them and stop reading.

**Do**
- *Now:* Validate inputs in real-time as users type
- *New:* Check a field once people have finished it, not while they are still typing

**Do**
- *Now:* Ask for confirmation before destructive actions
- *New:* Offer undo, and keep confirmation for rare actions that can't be reversed

**Avoid**
- *Now:* Wait until form submission to show validation errors
- *New:* Show an error before people have finished typing

**Avoid**
- *Now:* Allow destructive actions without warning
- *New:* Rely on a confirmation dialog as the only protection

**Sources:** Bargas-Avila et al. (2007), Usable error message presentation in the World Wide Web · Wroblewski (2009), Inline Validation in Web Forms

---

## External Trigger: mixed

In a review of 19 health studies, 11 found that regular prompts helped. In an app with 1,255 users, a push message raised use in the next 24 hours by only about 4%.

**One-liner**
- *Now:* Use environmental cues to prompt users towards specific actions.
- *New:* A cue from outside, like a notification, that prompts people to act

**Definition**
- *Now:* External Triggers are cues in the environment that inform a user’s action within a user interface. They serve as a guide, directing users to perform specific tasks or behaviors, thereby enhancing the user experience.
- *New:* External triggers are prompts that come from outside the person, such as a notification, an email or a badge. They work best when someone already wants to act and is able to at that moment. They are the opposite of internal triggers, like boredom or a habit.

**Source**
- *Now:* Don Norman (1988) - Design of Everyday Things
- *New:* Fogg, B. J. (2009). A behavior model for persuasive design

**Source**
- *Now:* Jakob Nielsen (1994) - Usability Engineering
- *New:* Fry, J. P., & Neff, R. A. (2009). Periodic prompts and reminders in health promotion and health behavior interventions: Systematic review

**Sources:** Fry & Neff (2009), Periodic prompts and reminders · Bidargaddi et al. (2018), To prompt or not to prompt?

---

## Feedback Loop Principle: limited

In an early experiment with 48 people, 86% liked having a progress bar. The well-known time limits, such as one second, rest more on expert judgment than on tests.

**One-liner**
- *Now:* Immediate system responses clarify user action outcomes
- *New:* Show people right away what their action did

**Definition**
- *Now:* The Feedback Loop Principle refers to the idea that users should receive immediate responses or feedback from the system after performing an action. This helps users understand the consequences of their actions and guides them in making more informed decisions or corrections in the future.
- *New:* After every action, people want to know whether it worked and what changed. A quick, clear response lets them carry on or correct themselves. Without it, they click again, wait or assume something is broken.

**Source**
- *Now:* Jakob Nielsen (2001) - Usability Engineering
- *New:* Myers, B. A. (1985). The importance of percent-done progress indicators for computer-human interfaces

**Sources:** Myers (1985), The importance of percent-done progress indicators · Miller (1968), Response time in man-computer conversational transactions

---

## Feedforward: rule-of-thumb

A design concept with a solid theory behind it. The main papers define and sort the idea, they do not measure how much it helps.

**Definition**
- *Now:* Feedforward is a user experience principle that involves providing users with information about what will happen before they take an action. This enhances predictability, reduces uncertainty, and aids user decision-making by providing context.
- *New:* Feedforward tells people what will happen before they act, such as a button that says what it does or a preview of the result. It is the counterpart to feedback, which tells them what happened afterwards.

**Source**
- *Now:* Donald Norman (1988)
- *New:* Djajadiningrat, T., Overbeeke, K., & Wensveen, S. (2002). But how, Donald, tell us how?

**Source**
- *Now:* The Design of Everyday Things
- *New:* Vermeulen, J., Luyten, K., van den Hoven, E., & Coninx, K. (2013). Crossing the bridge over Norman's Gulf of Execution: Revealing feedforward's true identity

**Sources:** Djajadiningrat et al. (2002), But how, Donald, tell us how? · Vermeulen et al. (2013), Crossing the bridge over Norman's Gulf of Execution

---

## Fitts's Law: established

One of the best-tested laws in interface research, with decades of studies. Finger touch is less precise than a mouse, so small targets need extra care.

**Source**
- *Now:* https://www.interaction-design.org/literature/article/fitts-s-law-the-importance-of-size-and-distance-in-ui-design
- *New:* Soukoreff, R. W., & MacKenzie, I. S. (2004). Towards a standard for pointing device evaluation: Perspectives on 27 years of Fitts' law research in HCI

**Sources:** Soukoreff & MacKenzie (2004), Towards a standard for pointing device evaluation · Bi, Li & Zhai (2013), FFitts Law

---

## Flow State: mixed

Across 28 studies, matching challenge to skill had a moderate link with flow. Flow also goes along with better performance, but it is unclear which causes which.

**One-liner**
- *Now:* Design for an immersive, engaging experience where users are fully absorbed in task completion.
- *New:* Full absorption in a task that is challenging but doable

**Definition**
- *Now:* Flow State is an optimal user experience where individuals are so engaged in a task that they lose track of time and their surroundings. It's a balance between challenge and skill, where the task at hand is just difficult enough to maintain interest but not so hard that it becomes frustrating.
- *New:* Flow is the state of being so absorbed in an activity that time seems to disappear. It is more likely with clear goals, a sense of control and a challenge that matches your skill. A product can't create flow, but it can avoid interrupting it. Many everyday tasks should simply be quick.

**Avoid**
- *Now:* Create boring or overly simple tasks that do not challenge the user
- *New:* Add difficulty to routine tasks that people just want to finish

**Sources:** Fong, Zaleski & Leach (2015), The challenge-skill balance and antecedents of flow · Harris et al. (2021), Flow states and performance

---

## Hick's Law: mixed

Solid in the lab for quick reactions to known options. Whether it applies to menus and pages is disputed, and some researchers say it even argues against cutting options.

**One-liner**
- *Now:* More options → slower decisions
- *New:* More options take longer to choose from, but each extra one adds less

**Definition**
- *Now:* The time it takes to make a decision increases logarithmically with the number of choices available. Users become overwhelmed and decision-making slows when presented with too many options.
- *New:* In quick-reaction tests, decision time grows with the number of options, but more and more slowly. The law assumes people know the options already. On a real page they first have to read and compare, so clear labels, order and grouping often matter more than the number of items.

**Do**
- *Now:* Limit menu items to 5-7 main categories
- *New:* Group options under clear labels, so people can skip what does not matter

**Avoid**
- *Now:* Create menus with more than 7-10 items
- *New:* Cut or hide options just to reach a certain number

**Example**
- *Now:* Group items into 5–7 categories people would actually look for, and move rarely used ones into a secondary menu. Fewer, clearer choices make each visit faster.
- *New:* Group items into categories people would actually look for, and move rarely used ones into a secondary menu. Test the labels: clear names matter more than an exact number of items.

**Source**
- *Now:* https://lawsofux.com/hicks-law/
- *New:* Proctor, R. W., & Schneider, D. W. (2018). Hick's law for choice reaction time: A review

**Sources:** Proctor & Schneider (2018), Hick's law for choice reaction time: A review · Liu et al. (2020), How relevant is Hick's Law for HCI?

---

## Jakob's Law: limited

Nielsen's observation, not a tested law. Studies do support parts of it: typical-looking websites appeal more at first sight, and people find things faster where they expect them.

No text changes needed.

**Sources:** Tuch et al. (2012), The role of visual complexity and prototypicality · Roth et al. (2013), Location matters, especially for non-salient features

---

## Law of Proximity: established

Grouping by closeness has been studied for a century, and the effect can be measured precisely.

**Source**
- *Now:* https://www.interaction-design.org/literature/topics/gestalt-principles
- *New:* Wagemans, J., et al. (2012). A century of Gestalt psychology in visual perception: I. Perceptual grouping and figure-ground organization

**Sources:** Wagemans et al. (2012), A century of Gestalt psychology in visual perception · Kubovy, Holcombe & Wagemans (1998), On the lawfulness of grouping by proximity

---

## Law of Similarity: established

One of the classic grouping principles, confirmed by a century of vision research.

**One-liner**
- *Now:* Design elements that share visual characteristics are perceived to be more related by users.
- *New:* Things that look alike are seen as belonging together

**Definition**
- *Now:* The Law of Similarity posits that users naturally group together and associate design elements that share similar visual characteristics, such as color, shape, size, or orientation. This principle is a fundamental aspect of Gestalt psychology, which emphasizes holistic processing.
- *New:* People group elements that share a visible trait, such as color, shape, size or direction, even when they are not next to each other. In an interface, looking alike also suggests working alike.

**Source**
- *Now:* Gestalt psychology (1920)
- *New:* Wertheimer, M. (1923). Laws of organization in perceptual forms

**Source**
- *Now:* UX Design Principles (Nielsen Norman Group)
- *New:* Wagemans, J., et al. (2012). A century of Gestalt psychology in visual perception: I. Perceptual grouping and figure-ground organization

**Sources:** Wertheimer (1923) · Wagemans et al. (2012), A century of Gestalt psychology in visual perception

---

## Occam's Razor: rule-of-thumb

A thinking principle, not something a study can prove. Related experiments show that people tend to add things and overlook what they could remove.

**One-liner**
- *Now:* The simplest solution is often the best.
- *New:* If two options work equally well, pick the simpler one

**Definition**
- *Now:* This principle recommends that when faced with multiple possible solutions, the simplest one that effectively solves the problem should be chosen. In the context of UX, it emphasizes clarity, simplicity, and minimalism in design decisions to enhance user experience.
- *New:* Occam's Razor says: among explanations that fit equally well, prefer the one with the fewest assumptions. In design, it is used for solutions too: if two do the job equally well, take the simpler one. It does not say that simple is always right.

**Source**
- *Now:* The Design of Everyday Things - Donald A. Norman
- *New:* Adams, G. S., Converse, B. A., Hales, A. H., & Klotz, L. E. (2021). People systematically overlook subtractive changes. Nature

**Sources:** Adams et al. (2021), People systematically overlook subtractive changes · Lombrozo (2007), Simplicity and probability in causal explanation

---

## Pareto Principle: rule-of-thumb

A common pattern, not a fixed ratio. In one software vendor's data from 615 customer accounts, about 12% of features got 80% of the clicks.

**One-liner**
- *Now:* 80% of effects come from 20% of causes
- *New:* A small share of causes often produces most of the results

**Definition**
- *Now:* Also known as the 80/20 rule, this principle suggests that roughly 80% of outcomes result from 20% of inputs. In UX, 80% of users typically use only 20% of features, so focus design effort on those critical features.
- *New:* The 80/20 rule says that a few causes often bring most of the effect. In software, a small part of the features usually gets most of the use. The numbers are only a reminder: the real split can be 90/10 or 70/30, so check your own data. Rarely used does not always mean unimportant.

**Do**
- *Now:* Identify the 20% of features used by 80% of users
- *New:* Use your own data to find the few features that get most of the use

**Avoid**
- *Now:* Spend equal development time on all features
- *New:* Remove rarely used features without checking who depends on them

**Source**
- *Now:* https://www.interaction-design.org/literature/article/the-pareto-principle-the-80-20-rule
- *New:* Pendo (2019). Feature Adoption Report

**Sources:** Pendo (2019), Feature Adoption Report

---

## Progressive Disclosure: limited

In small experiments from the 1980s, beginners learned a word processor faster when advanced functions were blocked. Much of the rest is design experience.

**Definition**
- *Now:* Progressive Disclosure is a design strategy that aims to maintain user focus and reduce clutter by revealing information and options as they become relevant. This prevents overwhelming users with too much information or too many choices at once.
- *New:* Show the few things most people need first, and make the rest available on request. This keeps the first view simple without taking anything away from experts. It only works if the split is right and the way to the rest is easy to see.

**Example**
- *Now:* Ask at the moment the permission is needed and the benefit is obvious, like location when someone first searches nearby. Asking upfront without context gets far more refusals.
- *New:* Ask at the moment the permission is needed and the benefit is obvious, like location when someone first searches nearby. Asked upfront, people can't tell what they'd get in return.

**Source**
- *Now:* Designing Interfaces by Jenifer Tidwell
- *New:* Carroll, J. M., & Carrithers, C. (1984). Training wheels in a user interface. Communications of the ACM

**Sources:** Carroll & Carrithers (1984), Training wheels in a user interface · Nielsen (2006), Progressive Disclosure

---

## Provide Exit Points: rule-of-thumb

A long-standing usability guideline. No experiment seems to test exit options directly.

**Definition**
- *Now:* This principle emphasizes the importance of providing users with easily identifiable exit options in your design. It ensures that users always feel in control of their actions and can leave or change course when they want to, reducing user anxiety and improving overall user experience.
- *New:* People click the wrong thing, change their mind or just want to look around. A visible way out, like Cancel, Close or Undo, lets them do that without worry. It should also be clear what happens to anything they've already entered.

**Source**
- *Now:* Jakob Nielsen (1994) - Usability Engineering
- *New:* Nielsen, J. (1994). 10 Usability Heuristics for User Interface Design (User control and freedom)

**Sources:** Nielsen (1994), 10 Usability Heuristics: User control and freedom

---

## Recognition over Recall: established

Memory research clearly supports it. In a classic study, people saw 10,000 pictures and later picked out the right ones 83% of the time.

**Definition**
- *Now:* Human memory is better at recognizing previously encountered items than recalling them from scratch. Users find it easier to choose from a list of options than to generate answers from memory.
- *New:* It is easier to recognize something we see than to bring it up from memory, because seeing it gives us a cue. So show options, recent items and examples instead of asking people to remember them. Experts still benefit from shortcuts they know by heart.

**Do**
- *Now:* Provide dropdown menus instead of requiring typed input
- *New:* Show options to pick from when people may not know the exact term

**Sources:** Standing (1973), Learning 10,000 pictures · Nielsen Norman Group, Memory Recognition and Recall in User Interfaces

---

## Self-Initiated Triggers Principle: rule-of-thumb

No study seems to compare reminders people set themselves directly with those set by an app. Related research on concrete if-then plans is strong.

**One-liner**
- *Now:* Empower users with self-controlled prompts, not system-generated ones.
- *New:* Reminders people set themselves are more likely to feel helpful

**Definition**
- *Now:* This principle suggests that prompts and reminders initiated by users are more effective than those generated by the system. User-controlled triggers cater to individual needs and preferences, enhancing engagement and task completion rates.
- *New:* When people choose what to be reminded of, and when, the reminder fits their day and their own goal. That makes it feel less like an interruption. Not everyone will set something up, though, so a sensible default still helps.

**Source**
- *Now:* Nielsen, Jakob (1994). 'Usability Engineering'
- *New:* Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans

**Source**
- *Now:* Research Study: 'The Effect of User-Controlled Notifications on Engagement and Learning'
- *New:* Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes

**Sources:** Gollwitzer & Sheeran (2006), Implementation intentions and goal achievement

---

## Sensory Appeal: mixed

A meta-analysis of 43 studies found that adding sound or touch to visual feedback improves performance. The emotional bond often claimed is not well supported.

**One-liner**
- *Now:* Engage multiple senses to forge stronger emotional connections with users.
- *New:* Feedback through more than one sense is easier to notice

**Definition**
- *Now:* Sensory Appeal refers to the principle of designing experiences that engage more than one of the user's senses. By appealing to multiple senses, designers can create a more immersive, memorable experience that fosters a deeper emotional connection with the user.
- *New:* A short vibration or sound together with a visual change can make feedback easier to notice, especially when people are busy. More is not always better: extra signals can also distract. Each signal should carry the same message, so nobody misses it if one is off.

**Avoid**
- *Now:* Rely only on visual design - consider incorporating sound or haptic feedback.
- *New:* Use sound or vibration as the only signal

**Source**
- *Now:* Lindgaard, G. et al. (2006). Attention web designers: You have 50 milliseconds to make a good first impression!
- *New:* Burke, J. L., et al. (2006). Comparing the effects of visual-auditory and visual-tactile feedback on user performance: A meta-analysis

**Sources:** Burke et al. (2006), Comparing the effects of visual-auditory and visual-tactile feedback · Enriquez, MacLean & Neilson (2007)

---

## Serial Position Effect: established

A classic memory finding. A field test with website links found a similar pattern: the first link got the most clicks, and the last got more than those in the middle.

**Definition**
- *Now:* In a list of items, people tend to remember the first few (primacy effect) and last few (recency effect) items best, while items in the middle are more likely to be forgotten or overlooked.
- *New:* After seeing a list, people remember the first items (primacy) and the last ones (recency) best. The advantage of the last items fades quickly when something else comes in between. It was found with lists people had to remember, so it matters less when all options stay visible.

**Do**
- *Now:* End forms with clear call-to-action buttons
- *New:* Repeat the key point at the end of a longer text or talk

**Avoid**
- *Now:* Make all list items look equally important
- *New:* Count on the last item being remembered after a long break

**Source**
- *Now:* https://lawsofux.com/serial-position-effect/
- *New:* Murdock, B. B. (1962). The serial position effect of free recall

**Sources:** Murdock (1962), The serial position effect of free recall · Murphy, Hofacker & Mizerski (2006), Primacy and recency effects on clicking behavior

---

## Shaping: limited

The method comes from decades of learning research. In apps, the best evidence is walking trials from one team, where goals that adapt to the person tended to beat a fixed 10,000 steps.

**One-liner**
- *Now:* Guide users towards desired actions through progressive reinforcement.
- *New:* Build up a new behavior by rewarding small steps toward it

**Definition**
- *Now:* Shaping is a UX principle that involves gradually guiding users towards a particular behavior or action through a series of small, successful steps. By reinforcing each step that leads to the desired action, users are encouraged to continue interacting in a way that aligns with the design's intended path.
- *New:* Shaping means rewarding small steps that come closer and closer to a goal, instead of waiting for the full behavior. Each step starts from what the person can already do, and the bar moves up only when they are ready.

**Source**
- *Now:* Cooper, A. (2004). The Inmates Are Running the Asylum: Why High Tech Products Drive Us Crazy and How to Restore the Sanity
- *New:* Skinner, B. F. (1953). Science and Human Behavior

**Source**
- *Now:* Thaler, R.H., & Sunstein, C.R. (2008). Nudge: Improving Decisions About Health, Wealth, and Happiness
- *New:* Adams, M. A., et al. (2017). Adaptive goal setting and financial incentives: A 2 × 2 factorial randomized controlled trial to increase adults' physical activity

**Sources:** Skinner (1953), Science and Human Behavior · Adams et al. (2017), Adaptive goal setting and financial incentives

---

## Signifiers: limited

In an eye-tracking test, people spent 22% more time looking at pages where clickable elements were hard to spot. That is one study by one consultancy.

**One-liner**
- *Now:* Guide users with visual or textual cues to interact with interface elements effectively.
- *New:* Visible signs that show people what they can do, and where

**Definition**
- *Now:* Signifiers are intuitive symbols, text, or other visual elements that provide guidance on how to interact with different components of a user interface. They are essential in helping users understand how to navigate and use an application or website without explicit instruction.
- *New:* A signifier is any sign that tells people what action is possible: a label, an underline, a handle, a cursor that changes. Norman introduced the term because 'affordance' was often misused for it. An affordance is what you can do, the signifier is what shows it.

**Source**
- *Now:* Don Norman (1988) - The Design of Everyday Things
- *New:* Norman, D. A. (2008). Signifiers, not affordances. interactions, 15(6)

**Source**
- *Now:* Jakob Nielsen (1995) - 10 Usability Heuristics for User Interface Design
- *New:* Moran, K. (2017). Flat UI Elements Attract Less Attention and Cause Uncertainty. Nielsen Norman Group

**Sources:** Moran (2017), Flat UI Elements Attract Less Attention and Cause Uncertainty · Norman (2008), Signifiers, not affordances

---

## Skeuomorphism: mixed

Studies that compared realistic and flat designs found few clear differences. In one, older people even preferred the flat version of a banking site.

**One-liner**
- *Now:* Mimicking real-world objects in digital interfaces enhances user understanding
- *New:* Interfaces that borrow the look of real objects can feel familiar

**Definition**
- *Now:* Skeuomorphism is a design principle that involves creating digital interfaces that resemble their real-world counterparts. This approach helps users understand the functionality of digital elements by leveraging their pre-existing knowledge about physical objects.
- *New:* Skeuomorphic design makes digital things look or behave like physical ones, such as a notepad with paper texture or a mixer with knobs. This can help when people know the object and it works the same way. If they have never used the original, the hint is lost.

**Avoid**
- *Now:* Avoid using skeuomorphism when designing for tech-savvy users who are familiar with abstract digital interfaces
- *New:* Assume that older or less experienced people always prefer a realistic look

**Source**
- *Now:* Norman, D. (2013). The Design of Everyday Things.
- *New:* Spiliotopoulos, K., Rigou, M., & Sirmakessis, S. (2018). A comparative study of skeuomorphic and flat design from a UX perspective

**Sources:** Spiliotopoulos, Rigou & Sirmakessis (2018), A comparative study of skeuomorphic and flat design · Marshall, Sheffield Hallam University

---

## Temptation Coupling: limited

Two field experiments, both involving the same researcher, found more gym visits. In the first, the effect faded after a break. In the second, with 6,792 people, weekly visits rose by 10 to 12%.

**One-liner**
- *Now:* Difficult tasks become easier when paired with something pleasurable.
- *New:* Pair something you should do with something you want to do

**Definition**
- *Now:* Temptation Coupling is a principle suggesting that the likelihood of completing a difficult task increases when it's paired with an enjoyable activity. By linking something challenging with something rewarding, the overall experience becomes more positive, encouraging completion.
- *New:* Also known as temptation bundling. You allow yourself something enjoyable only while doing something you tend to put off, like listening to a favorite audiobook only at the gym. The fun part happens during the task, not as a reward at the end.

**Do**
- *Now:* Provide immediate rewards or feedback to the user after task completion
- *New:* Let the enjoyable part happen during the task, not only afterwards

**Source**
- *Now:* O'Donoghue, T., & Rabin, M. (1999). Doing It Now or Later. American Economic Review
- *New:* Milkman, K. L., Minson, J. A., & Volpp, K. G. M. (2014). Holding the Hunger Games hostage at the gym: An evaluation of temptation bundling

**Sources:** Milkman, Minson & Volpp (2014), Holding the Hunger Games hostage at the gym · Kirgios et al. (2020), Teaching temptation bundling to boost exercise

---

## Tesler's Law: rule-of-thumb

An observation from Larry Tesler's work on software, not a research result. Useful as a question: who should deal with this complexity?

**One-liner**
- *Now:* Complexity can't be eliminated, only relocated within the system.
- *New:* Some complexity can't be removed, only moved to someone else

**Definition**
- *Now:* Tesler's Law, also known as The Law of Conservation of Complexity, suggests that for every application, there is a certain amount of complexity that cannot be eliminated. Instead, this complexity can only be shifted around to different parts of the system.
- *New:* Every task has some complexity that won't go away. The question is who deals with it: the team that builds the product or everyone who uses it. Tesler argued that an engineer should rather spend an extra week than make millions of people spend an extra minute.

**Avoid**
- *Now:* Attempt to remove all complexity from the system
- *New:* Hide complexity that people need to see to make a good decision

**Source**
- *Now:* Larry Tesler (1984)
- *New:* Saffer, D. Designing for Interaction (includes an interview with Larry Tesler)

**Source**
- *Now:* The Law of Conservation of Complexity
- *New:* https://lawsofux.com/teslers-law/

**Sources:** Saffer, Designing for Interaction (interview with Larry Tesler)

---

## Visual Anchors: rule-of-thumb

A practical design term rather than a research one. The best support is for headings: in experiments, they helped people find information in a text faster.

**One-liner**
- *Now:* Use visual elements to guide user attention and enhance navigation.
- *New:* Fixed points that help people orient themselves and scan a page

**Definition**
- *Now:* Visual anchors are design elements strategically placed to direct user attention and guide visual flow. They serve as reference points, helping users navigate an interface by drawing their eye to specific areas or information.
- *New:* Visual anchors are elements the eye can hold on to, like headings, numbers, images or a fixed table header. They help people skim, jump to the right place and find their way back. This has nothing to do with Anchoring Bias, which is about numbers.

**Source**
- *Now:* Don Norman (1988)
- *New:* Lorch, R. F., Lemarié, J., & Grant, R. A. (2011). Signaling hierarchical and sequential organization in expository text

**Source**
- *Now:* Nielsen Norman Group
- *New:* Pernice, K. (2017). F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant. Nielsen Norman Group

**Sources:** Lorch, Lemarié & Grant (2011), Signaling hierarchical and sequential organization in expository text · Pernice (2017), Nielsen Norman Group

---

## Visual Hierarchy: mixed

Color and size clearly guide attention. But when researchers tested a common model of where people look first on a web page, it did not predict this well.

**One-liner**
- *Now:* Design in a way that guides the eye, communicating the order and importance of information.
- *New:* Make the most important thing the easiest to notice

**Definition**
- *Now:* Visual Hierarchy is a key principle in design that establishes an order to the visual elements on a page. It influences the order in which the human eye perceives what it sees, guiding the viewer's eye to certain elements in order of priority and importance.
- *New:* Visual hierarchy uses size, color, contrast, spacing and position to show what matters most and what belongs to what. It makes some things more likely to be seen first, but it can't dictate a path: people also look for whatever they came for.

**Source**
- *Now:* Don Norman (2005) - Emotional Design: Why We Love (or Hate) Everyday Things
- *New:* Still, J. D. (2018). Web page visual hierarchy: Examining Faraday's guidelines for entry points. Computers in Human Behavior

**Source**
- *Now:* Book Title - The Design of Everyday Things
- *New:* Wolfe, J. M., & Horowitz, T. S. (2004). What attributes guide the deployment of visual attention and how do they do it?

**Sources:** Wolfe & Horowitz (2004), What attributes guide the deployment of visual attention · Still (2018), Web page visual hierarchy

---

## Von Restorff Effect: established

Studied since 1933 and well supported for memory: an item that differs from the others in a list is remembered better. It says less about what people click.

**One-liner**
- *Now:* Different things stand out and are remembered better
- *New:* The one thing that differs from the rest is remembered better

**Definition**
- *Now:* Also known as the isolation effect, items that stand out from their surroundings are more likely to be remembered. Visual distinctiveness helps important elements capture attention and improve recall.
- *New:* Also known as the isolation effect. When one item differs from otherwise similar ones, people remember it better. The contrast with its surroundings is what counts, so it only works if most things look alike. It is about memory, not proof that a colorful button gets more clicks.

**Source**
- *Now:* https://lawsofux.com/von-restorff-effect/
- *New:* Hunt, R. R. (1995). The subtlety of distinctiveness: What von Restorff really did. Psychonomic Bulletin & Review

**Sources:** Hunt (1995), The subtlety of distinctiveness: What von Restorff really did · von Restorff (1933)

---

## Weber's Law: established

One of the best-documented findings about perception, especially for medium intensities. It becomes less exact for very weak signals.

**One-liner**
- *Now:* Users find it easier to adapt to gradual changes rather than sudden, dramatic modifications in the interface.
- *New:* Whether people notice a change depends on how big it is relative to the start

**Definition**
- *Now:* Weber's Law suggests that users are more comfortable with small, incremental changes in the design of a product or system. Dramatic changes, on the other hand, can disrupt the user's experience and lead to confusion or frustration.
- *New:* The smallest difference people can notice is roughly a fixed share of what was there before. Two extra pixels stand out on 12-pixel text, but not on a 60-pixel headline. The law is about noticing differences, not about whether people like change.

**Do**
- *Now:* Implement changes incrementally
- *New:* If people should notice a difference, make it big enough relative to the original

**Do**
- *Now:* Test small changes with a subset of users before a full rollout
- *New:* Use clear steps for text sizes, spacing and greys, instead of tiny differences

**Avoid**
- *Now:* Avoid large, dramatic interface changes all at once
- *New:* Rely on a difference so small that many people won't see it

**Avoid**
- *Now:* Don't make changes without considering the impact on the user's experience
- *New:* Use it to hide changes people should know about, like a higher price

**Source**
- *Now:* Psychophysics: Introduction to its perceptual, neural, and social prospects, Garner, W. R. (1974)
- *New:* Stevens, S. S. (1975). Psychophysics: Introduction to its perceptual, neural, and social prospects

**Sources:** Weber (1834) · Algom (2021)
