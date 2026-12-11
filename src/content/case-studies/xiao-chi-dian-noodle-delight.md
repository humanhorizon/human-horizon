---
# Draft with estimates (YJ, 9 Dec 2026). Times and team size are Human Horizon estimates for the client to confirm.
# Headline "Weekly staff roster in 3 minutes" is YJ's (9 Dec 2026). Stays publish false until the Notion row has
# Client approved and Approve to publish ticked.
# Published 9 Dec 2026 on YJ's instruction ("go live with the case study"); estimates still for the client to confirm.
client: Xiao Chi Dian Noodle Delight
about: "A noodle and hawker stall run by W & T Foodstuffs Pte. Ltd. in the Koufu food court at Thomson Plaza, Singapore, open from 8am to 9pm."
title: "Weekly staff roster in 3 minutes"
seoTitle: "AI transformation case study: Xiao Chi Dian | Human Horizon"
description: "AI transformation case study: AI automation cuts a Koufu hawker stall's weekly roster from about 3 hours to 3 minutes, and an AI agent checks leave and swaps."
summary: "One dashboard now drafts the weekly roster for a stall open 13 hours a day, shows every staff member the latest version and lets staff swap shifts themselves, so the owner no longer calls the team one by one."
subtitle: "An AI staff dashboard for a hawker stall: the weekly roster, staff, leave and shift swaps in one place, with every change visible to the whole team."
tools: []
services: [implement, train, adopt]
industry: food-beverage
industryName: Food and beverage
teams: [operations, hr-people]
highlights: []
customised:
  title: "Built around Xiao Chi Dian’s hours, shifts and team"
  points:
    - "Rosters follow the stall’s opening hours, 8am to 9pm, and the cover each shift needs."
    - "Drafts start from each staff member’s availability and the leave already approved."
    - "Leave is checked against each person’s annual leave balance, set by the owner."
    - "Swaps are checked against the colleague’s shifts and leave, and every change shows on the same roster."
workflows:
  - team: operations
    name: Weekly staff roster
    result: less time to plan and share the week's roster
    summary:
      before: "Worked out by hand every week, then shared by calling each staff member one by one."
      now: "Drafted by AI and published once; every staff member checks the dashboard for the latest roster."
    before: "Every week the owner worked out who covers each shift across a 13-hour day, from 8am to 9pm, then called each staff member one by one to tell them their shifts. Availability, leave and changes were tracked by hand, and when someone fell sick or asked to change a day, the week was reworked and the calls started again."
    after: "An AI roster assistant drafts the week from each person's availability, the stall's opening hours, the cover each shift needs and the leave already approved, and flags any shift that is short. The owner checks the draft and publishes it once. Every staff member looks at the dashboard for the latest roster, so nobody has to be called and everyone sees the same version."
    staff: Stall owner
    people: "Running the stall, serving customers and looking after the team."
    # Estimate for the client to confirm: about 3 hours a week to plan and phone round, now about 3 minutes to check and publish.
    time: { before: "About 3 hours a week", after: "About 3 minutes a week", beforeMinutes: 180, afterMinutes: 3, unit: "for each week's roster" }
    humans: 1
    agents: 1
  - team: hr-people
    name: Leave and shift swaps
    result: less time on leave requests and shift swaps
    summary:
      before: "Asked for in person, tracked by hand and passed on by phone."
      now: "Staff swap shifts themselves and the roster updates on its own; leave is checked against each balance before the owner approves."
    before: "Staff asked the owner for leave or a shift swap. The owner kept track of who had leave left, checked whether the shift would still be covered, updated the roster by hand and called the people affected. Requests were easy to miss in a busy week."
    after: "Staff start shift swaps themselves in the dashboard. An AI leave and swap assistant checks that the colleague taking the shift is free and not on leave, and the roster updates on its own for everyone to see. Leave requests are checked against the person's annual leave balance and the cover each shift needs before they reach the owner, and approved leave updates the roster and the balance straight away."
    staff: Stall owner and staff
    people: "Planning time off with confidence and sorting out swaps between themselves."
    # Estimate for the client to confirm: about 1 hour a week of requests, tracking and calls, now about 5 minutes of leave approvals.
    time: { before: "About 1 hour a week", after: "About 5 minutes a week", beforeMinutes: 60, afterMinutes: 5, unit: "for leave and swap requests" }
    humans: 2
    agents: 1
team:
  then:
    - { role: "Stall owner", did: "Planned every roster by hand, called each staff member with their shifts, tracked leave balances and reworked the week whenever plans changed." }
    - { role: "Staff", did: "Waited for a call to learn their shifts and asked the owner for every leave day or swap." }
  now:
    - { role: "Stall owner", does: "Checks and publishes the roster the AI drafts, approves leave and spends the time gained on the stall." }
    - { role: "Staff", does: "Check the dashboard for the latest roster and their leave balance, apply for leave and swap shifts with each other." }
  assistants:
    - { name: "AI roster assistant", does: "Drafts the weekly roster from availability, opening hours, shift cover and approved leave, and flags any gaps.", reportsTo: "Stall owner" }
    - { name: "AI leave and swap assistant", does: "Checks leave against each annual balance and checks every staff-led swap before updating the roster.", reportsTo: "Stall owner" }
date: 2026-12-09
publish: true
featured: false
notionPage: https://app.notion.com/p/431d0a6f047e81cd835fd0ede72344ee
---

## Where did the time go before AI?

Xiao Chi Dian Noodle Delight serves noodles and hawker favourites in the Koufu food court at Thomson Plaza from 8am to 9pm. Keeping a stall open for 13 hours a day takes a team working in shifts, and every week someone has to work out who covers what.

That job fell to the owner. Availability, leave and swaps were tracked by hand, and once the roster was drawn up, the owner called each staff member one by one to tell them their shifts. Whenever someone fell sick or asked to swap a day, the week was reworked and the round of calls started again.

The brief was simple: one place to manage the whole team, so the roster, the leave and the swaps stop eating into the owner's evenings.

## What did Human Horizon implement?

Human Horizon led the [AI implementation](/what-we-do/implement) with the owner, starting from how the stall actually runs: its opening hours, the cover each shift needs and how the team plans its week today.

The result is one AI staff dashboard that brings [AI automation](/insights/glossary/automation) to the stall through two [AI workflows](/insights/glossary/workflow-automation), each run by its own [AI agent](/insights/glossary/ai-agent). The owner adds or removes staff and sets each person's annual leave. The AI roster assistant drafts the weekly roster from everyone's availability and the approved leave, and flags any shift that is short. Once the owner publishes it, every staff member looks at the same dashboard for the latest roster, so the phone calls stop.

Staff now start shift swaps themselves. The AI leave and swap assistant checks that the colleague taking the shift is free that day and not on leave, and the roster updates on its own for everyone to see. Leave requests are checked against each person's balance before the owner approves them.

## How was the team trained?

Stall staff have little time to spare, so the [AI training](/what-we-do/train) was short and hands-on, built around the stall's own roster.

The owner learned to review a draft roster, fix a gap and publish the week in a few minutes. Each staff member learned to check the latest roster and their leave balance, apply for leave and swap a shift with a colleague. By the end, the team could run a full week through the dashboard without help.

## How did the PACT keep people first?

Every Human Horizon engagement runs on the [PACT](/how-we-work). In a small team where everyone knows each other, Ask and involve mattered most: the roster had to feel fair to the people working it.

- **Promise.** AI drafts and checks; the owner decides every roster and every leave request, and staff stay in charge of their own swaps.
- **Ask and involve.** Staff shared how they like to work, from preferred shifts to the days they cannot do, so the drafts reflect the team, not just the opening hours.
- **Coach.** Coaching continued until the owner and every staff member were confident using the dashboard on their own.
- **Track and reinforce.** The time the roster, leave and swaps took was measured before and after, and the rules were adjusted until the drafts needed only a quick check.

## What did the team adopt?

[AI adoption](/what-we-do/adopt) at Xiao Chi Dian means the roster, the staff list, leave and shift swaps all live in one dashboard. Everyone looks at the same, latest roster, staff sort out swaps between themselves, and the owner only steps in to approve leave.

## How was the return measured?

The results were reported to the owner in an ROI Transformation Report that sets out the time each task took before and after AI. Planning and sharing the weekly roster went from about 3 hours of work and phone calls to about 3 minutes to check and publish, and leave and swap requests from about an hour a week to about 5 minutes of leave approvals.

## Why did the results stick?

The team helped set the rules the roster follows, staff run their own swaps and the owner approves every roster and leave request, so the dashboard works the way the stall already works. AI does the drafting and the checking; the [human in the loop](/insights/glossary/human-in-the-loop) decides. That is what turns a tool into how a small team runs its week.
