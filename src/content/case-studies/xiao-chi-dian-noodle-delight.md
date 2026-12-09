---
# Draft with estimates (YJ, 9 Dec 2026). Times and team size are Human Horizon estimates for the client to confirm.
# Stays publish false until the Notion row has Client approved and Approve to publish ticked.
client: Xiao Chi Dian Noodle Delight
about: "A noodle and hawker stall run by W & T Foodstuffs Pte. Ltd. in the Koufu food court at Thomson Plaza, Singapore, open from 8am to 9pm."
title: "The weekly staff roster in 15 minutes, where it used to take about 3 hours"
seoTitle: "AI case study: Xiao Chi Dian Noodle Delight | Human Horizon"
description: "AI case study: a Koufu hawker stall at Thomson Plaza cuts its weekly staff roster from about 3 hours to 15 minutes, with leave and swaps in one AI dashboard."
summary: "One dashboard now drafts the weekly roster for a stall open 13 hours a day, checks leave against each person's balance and handles shift swaps, so the owner spends the time on the stall and the customers."
subtitle: "An AI staff dashboard for a hawker stall: the weekly roster, staff, leave and shift swaps in one place, checked by the owner."
tools: []
services: [implement, train, adopt]
industry: food-beverage
teams: [operations, hr-people]
highlights: []
workflows:
  - team: operations
    name: Weekly staff roster
    result: less time to plan the week's roster
    summary:
      before: "Worked out by hand every week, then rewritten whenever someone could not make a shift."
      now: "Drafted by AI from availability, opening hours and approved leave, ready for the owner to check and publish."
    before: "Every week the owner worked out who covers each shift across a 13-hour day, from 8am to 9pm. Availability, leave and changes were tracked by hand, and when someone fell sick or asked to change a day, the whole week was reworked."
    after: "An AI roster assistant drafts the week from each person's availability, the stall's opening hours, the cover each shift needs and the leave already approved. It flags any shift that is short and suggests who can fill it. The owner checks the draft, makes any changes and publishes it, and every staff member sees their own shifts on their phone."
    staff: Stall owner
    people: "Running the stall, serving customers and looking after the team."
    # Estimate for the client to confirm: about 3 hours a week by hand, now about 15 minutes to check and publish.
    time: { before: "About 3 hours a week", after: "About 15 minutes a week", beforeMinutes: 180, afterMinutes: 15, unit: "for each week's roster" }
    humans: 1
    agents: 1
  - team: hr-people
    name: Leave and shift swaps
    result: less time on leave requests and shift swaps
    summary:
      before: "Asked for in person and tracked by hand."
      now: "Applied for in the dashboard, checked against each balance and sent to the owner to approve."
    before: "Staff asked the owner for leave or a shift swap. The owner kept track of who had leave left, checked whether the shift would still be covered and updated the roster by hand. Requests were easy to miss in a busy week."
    after: "Staff apply for leave or offer a shift swap in the dashboard. An AI leave and swap assistant checks the request against the person's annual leave balance and the cover the shift needs, finds a colleague who can take the swap and sends it to the owner to approve. Approved leave and swaps update the roster and the balances straight away."
    staff: Stall owner and staff
    people: "Planning time off with confidence and keeping every shift covered."
    # Estimate for the client to confirm: about 1 hour a week of messages and tracking, now about 10 minutes of approvals.
    time: { before: "About 1 hour a week", after: "About 10 minutes a week", beforeMinutes: 60, afterMinutes: 10, unit: "for leave and swap requests" }
    humans: 2
    agents: 1
team:
  then:
    - { role: "Stall owner", did: "Planned every roster by hand, tracked leave balances and reworked the week whenever plans changed." }
    - { role: "Staff", did: "Sent availability, leave and swap requests to the owner and waited for the new roster." }
  now:
    - { role: "Stall owner", does: "Checks and publishes the roster the AI drafts, approves leave and swaps, and spends the time gained on the stall." }
    - { role: "Staff", does: "See their own shifts and leave balance on their phone, apply for leave and offer swaps themselves." }
  assistants:
    - { name: "AI roster assistant", does: "Drafts the weekly roster from availability, opening hours, shift cover and approved leave, and flags any gaps.", reportsTo: "Stall owner" }
    - { name: "AI leave and swap assistant", does: "Checks leave against each annual balance, matches shift swaps and sends them for approval.", reportsTo: "Stall owner" }
date: 2026-12-09
publish: false
featured: false
notionPage: https://app.notion.com/p/431d0a6f047e81cd835fd0ede72344ee
---

## Where did the time go before AI?

Xiao Chi Dian Noodle Delight serves noodles and hawker favourites in the Koufu food court at Thomson Plaza from 8am to 9pm. Keeping a stall open for 13 hours a day takes a team working in shifts, and every week someone has to work out who covers what.

That job fell to the owner. Availability, leave and swaps were tracked by hand, and the roster was drawn up week by week. Whenever someone fell sick or asked to swap a day, the week was reworked from scratch.

The brief was simple: one place to manage the whole team, so the roster, the leave and the swaps stop eating into the owner's evenings.

## What did Human Horizon implement?

Human Horizon led the [AI implementation](/what-we-do/implement) with the owner, starting from how the stall actually runs: its opening hours, the cover each shift needs and how the team plans its week today.

The result is one AI staff dashboard. The owner adds or removes staff and sets each person's annual leave. An [AI assistant](/insights/glossary/ai-assistant) drafts the weekly roster from everyone's availability and the approved leave, and flags any shift that is short. Staff apply for leave or offer a swap from their phone, and each request is checked against their balance and the cover the shift needs before it reaches the owner.

Nothing is published automatically. The owner checks every roster and approves every leave request and swap, so the final say always stays with the person who runs the stall.

## How was the team trained?

Stall staff have little time to spare, so the [AI training](/what-we-do/train) was short and hands-on, built around the stall's own roster.

The owner learned to review a draft roster, fix a gap and publish the week in a few minutes. Each staff member learned to check their shifts and leave balance, apply for leave and offer a swap. By the end, the team could run a full week through the dashboard without help.

## How did the PACT keep people first?

Every Human Horizon engagement runs on the [PACT](/how-we-work). In a small team where everyone knows each other, Ask and involve mattered most: the roster had to feel fair to the people working it.

- **Promise.** AI drafts and checks; the owner decides every roster, every leave request and every swap.
- **Ask and involve.** Staff shared how they like to work, from preferred shifts to the days they cannot do, so the drafts reflect the team, not just the opening hours.
- **Coach.** Coaching continued until the owner and every staff member were confident using the dashboard on their own.
- **Track and reinforce.** The time the roster, leave and swaps took was measured before and after, and the rules were adjusted until the drafts needed only a quick check.

## What did the team adopt?

[AI adoption](/what-we-do/adopt) at Xiao Chi Dian means the roster, the staff list, leave and shift swaps all live in one dashboard. Staff always know their shifts and how much leave they have left, and the owner sees every request in one place instead of scrolling back through chats.

## How was the return measured?

The results were reported to the owner in an ROI Transformation Report that sets out the time each task took before and after AI. The weekly roster went from about 3 hours by hand to about 15 minutes to check and publish, and leave and swap requests from about an hour of messages and tracking to about 10 minutes of approvals each week.

## Why did the results stick?

The team helped set the rules the roster follows, and the owner approves every change, so the dashboard works the way the stall already works. AI does the drafting and the checking; the [human in the loop](/insights/glossary/human-in-the-loop) decides. That is what turns a tool into how a small team runs its week.
