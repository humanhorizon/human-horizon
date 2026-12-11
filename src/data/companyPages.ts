// About, Contact, Insights, Privacy and Terms. Legal text lives in legal/*.json.
import privacySections from './legal/privacy.json';
import termsSections from './legal/terms.json';

// Goes through the hh-growth-editor EDIT pass before it is shown to YJ.

export const about = {
  seoTitle: 'About Human Horizon | AI workflows, agents and training',
  description: 'Human Horizon is a Singapore AI consultancy co-founded by Jaye Wang. We automate everyday workflows with custom AI agents and train staff to run them.',
  kicker: 'About Human Horizon',
  title: 'Behind AI, it’s always human',
  lead: 'Human Horizon is a Singapore AI consultancy with one mission: to bring every business and all its people to the frontier of AI, together.',
  // Vision and mission locked by YJ, 4 Dec 2026. Single source: Master Context File.
  vision: {
    eyebrow: 'Our vision',
    title: 'A more human world in the age of machines',
    body: 'As AI takes on more of the work, we see a future in which no one fears being replaced and no one is left behind. Founders grow their businesses with AI as a lasting advantage, teams step into the next generation of work, and people are given back the time to do what they do best, which is to connect with one another.',
  },
  story: {
    title: 'Why we started Human Horizon',
    paras: [
      'Between us, we have spent 18 years at the frontier of technology, building teams at companies such as Gojek, Alibaba and Meta. Over that time we have learned to recognise a meaningful shift early, and this one felt different. It is a far larger wave than any before it, and it will reach every part of how we live and work.',
      'We have also seen where businesses get stuck. Many founders can see what AI makes possible, yet find it hard to bring their teams with them, and many teams have not yet seen what this moment means for their own future. Firms that keep working the way they always have will fall further behind each year, and it is their people who will feel it most.',
      'We began by bringing the people around us to the frontier of AI, and found it the most fulfilling work we had ever done. Human Horizon is how we now do it for every business, by building AI into the work, training the people who run it and staying until the change becomes part of how everyone operates.',
    ],
  },
  beliefsTitle: 'What we believe',
  beliefs: [
    { title: 'AI is a people change', body: 'Tools are the easy part. Whether AI sticks depends on whether people trust it, shape it and see it make their work better.' },
    { title: 'Customised to the work', body: 'Courses teach AI in general terms, so the impact is never felt in the work itself. We shape AI around the tasks each team does every week, which is where the real return shows.' },
    { title: 'Show the change', body: 'Founders deserve to see what changed. The ROI Transformation Report shows the hours saved, valued at the firm’s own rates.' },
  ],
  founders: {
    title: 'The people behind Human Horizon',
    sub: 'One has built and led teams, the other has measured what they deliver. AI that lasts needs both.',
  },
  people: {
    title: 'We hold ourselves to the PACT',
    body: 'Four commitments shape every engagement, so people know where they stand and help shape the change instead of waiting to see what happens to them.',
  },
};

export const contact = {
  seoTitle: 'Contact Human Horizon | AI consultancy in Singapore',
  description: 'Book a 30-minute discovery session with Human Horizon. Tell us what slows the team down and where AI could take over the busywork first.',
  kicker: 'Contact Human Horizon',
  title: 'Tell us what slows the team down',
  lead: 'Share a task or workflow for AI to take on, and we will set up a 30-minute discovery session.',
  emailTitle: 'Email us',
  emailNote: 'Prefer email? Write to us directly.',
  form: {
    title: 'Send us a message',
    note: 'A few lines are enough: what the business does and the work it would most like AI to take on.',
    availLabel: 'Best times for a call',
    availHint: 'For example, Tuesday or Thursday afternoon',
    optional: '(optional)',
    roles: ['Founder or owner', 'C-suite or director', 'Head of department', 'Manager', 'Team lead', 'Team member', 'Other'],
    departments: ['General management', 'Sales and business development', 'Marketing', 'Operations', 'Finance and admin', 'HR and L&D', 'Customer service', 'IT, data and AI', 'Other'],
    sizes: ['1 to 10', '11 to 50', '51 to 200', 'More than 200'],
    messageLabel: 'What slows the team down?',
    messageHint: 'The task or workflow, who does it and what slows it down.',
    consent: 'Details are used only for this enquiry.',
    submit: 'Send message',
    linkError: 'Please keep links to two or fewer, so the message reaches us.',
  },
  thanks: {
    seoTitle: 'Message sent | Human Horizon',
    description: 'Message received by Human Horizon. Thank you for the note about the team and its work.',
    title: 'Message received, thank you',
    body: 'Thank you for the details. We’re excited to learn more. The team will get in touch shortly to schedule a discovery session to understand your business.',
  },
  stepsTitle: 'What happens next',
  steps: [
    { title: 'A short message', body: 'Tell us a little about the business and the work that slows the team down.' },
    { title: 'A 30-minute discovery session', body: 'We look at that work together, and at where AI could help first. There is nothing to prepare, and no need to know which tools to use.' },
    { title: 'A proposal for the team', body: 'The full scope and the first step, set out before anything is agreed.' },
  ],
};

export const insights = {
  seoTitle: 'Insights: AI training, adoption and governance | Human Horizon',
  description: 'Blog posts, guides and a plain-English AI glossary for Singapore founders, HR and operations teams bringing AI into everyday work.',
  title: 'Insights',
  lead: 'Practical writing for Singapore founders, HR and operations leads on AI adoption, training and the people side of change.',
  leadEmpty: 'Practical writing for Singapore founders on AI adoption, training and the people side of change. The first articles are on their way. Questions that cannot wait are welcome on a call.',
  browseTitle: 'Browse by topic',
  glossaryTitle: 'AI glossary',
  glossaryLead: 'The words that come up when a team starts using AI, explained in plain English with an example from work.',
};

export const privacy = {
  seoTitle: 'Privacy notice | Human Horizon',
  description: 'How Human Horizon collects and uses personal data, in line with Singapore’s Personal Data Protection Act.',
  title: 'Privacy notice',
  updated: '15 November 2026',
  sections: privacySections,
};

export const terms = {
  seoTitle: 'Terms of use | Human Horizon',
  description: 'The terms that apply to use of the Human Horizon website, under the laws of Singapore.',
  title: 'Terms of use',
  updated: '15 November 2026',
  sections: termsSections,
};

export const caseStudiesHub = {
  seoTitle: 'AI transformation case studies | Human Horizon',
  description: 'AI transformation case studies from Human Horizon: AI automation, AI workflows and AI agents in real Singapore businesses, before and after, and the results.',
  kicker: 'AI transformation case studies',
  title: 'What changes when a whole team works with AI',
  lead: 'Each case study shows the work before and after, how the team learned it and what has stuck since. People review every output and make the calls that matter.',
  filterTitle: 'Filter by industry and team',
  empty: {
    title: 'No case study for this yet.',
    body: 'We can still show what would change for this kind of team. A 30-minute conversation is enough to find out.',
  },
  featuredTitle: 'Teams we have worked with',
};

// How we work: the people-first method. The offer leads everywhere else; this page explains why the results last.
export const howWeWork = {
  seoTitle: 'Our AI training methodology: the PACT | Human Horizon',
  description: 'The PACT is Human Horizon’s AI training methodology: change management built into every engagement, so teams keep using the AI workflows we build.',
  kicker: 'Our AI training methodology',
  title: 'Change management that makes AI stick',
  lead: 'A workflow only pays back when the team trusts it and keeps using it. Every Human Horizon engagement, from implementation to AI training and adoption, runs on the PACT: a change management method built for AI, with results a leader can track.',
  pactTitle: 'Four commitments, in this order',
  pactLead: 'AI changes how people work, so we treat it as a people change as well as a technology change. In our experience, without that, new tools go unused.',
  pact: [
    { letter: 'P', title: 'Promise', body: 'Before anything is built, every role hears in plain words what AI will and will not change for them.' },
    { letter: 'A', title: 'Ask and involve', body: 'The people who do the work shape the workflows they will use: what goes in, what good looks like and where a person checks.' },
    { letter: 'C', title: 'Coach', body: 'Training runs on the team’s own tasks, with support while confidence builds, until each person can run, check and adjust their workflow.' },
    { letter: 'T', title: 'Track and reinforce', body: 'The time each workflow takes is measured before and after, and what is not being used is adjusted, so the new way holds on a busy day.' },
  ],
  stepsTitle: 'How an engagement runs',
  stepsLead: 'The PACT runs inside every step, not as a separate phase.',
  steps: [
    { name: 'Discovery Session', body: 'How each team works today, which workflows to build first and what success should look like.' },
    { name: 'Implement', href: '/what-we-do/implement', body: 'Custom AI workflows and agents built with the team, with clear rules on client data.' },
    { name: 'Train', href: '/what-we-do/train', body: 'Hands-on sessions on the team’s own tasks, so everyone can run the workflows, not just the keen few.' },
    { name: 'Adopt', href: '/what-we-do/adopt', body: 'Support, playbooks and refreshers until the workflows are part of the routine.' },
    { name: 'ROI Transformation Report', body: 'The hours saved on each workflow, valued at the firm’s own rates.' },
  ],
  proof: { label: 'See the PACT at work in the Anri Gifts AI transformation case study', href: '/case-studies/anri-gifts' },
  faq: [
    { q: 'What is the PACT?', a: 'The PACT is Human Horizon’s people-first AI training methodology: four commitments to the people who do the work. Promise, so every role knows what AI means for it. Ask and involve, so the team shapes its own workflows. Coach, so people learn on real tasks. Track and reinforce, so the change holds.' },
    { q: 'Why does change management matter for AI adoption?', a: 'In our experience, AI tools go unused when people are unsure what is allowed, worried about their role or never shown how AI fits their own work. A workflow the team helped build, and was trained on, is one it keeps using.' },
    { q: 'Is the PACT a separate project?', a: 'No. The four commitments run inside the work itself: the briefing, the build, the training and the measurement.' },
  ],
};

// Academy (YJ, 12 Dec 2026): B2C workshops and events, booked through Luma. A lead magnet for individuals that
// also brings in people who can open doors to their firms. "Academy", not "courses": the site argues against
// generic courses, and Academy can later hold accredited programmes. No funding or accreditation claims until real.
// Copy aims at why people come (confidence, time back, not falling behind, seeing what is real) without naming it.
// Series outcomes are what each session is designed to end with; YJ confirms them before launch.
export const academy = {
  seoTitle: 'AI workshops in Singapore | Human Horizon Academy',
  description: 'Hands-on AI workshops in Singapore, from AI 101 for beginners to building AI workflows and agents. Bring real work and leave with something that runs.',
  kicker: 'Human Horizon Academy',
  title: 'Make AI work for the day job, one real task at a time',
  lead: 'Hands-on AI workshops and events in Singapore for staff, managers, HR and L&D teams and founders. Start from zero, see what AI really does on real work, and leave with something that takes work off the plate.',
  primary: { label: 'See upcoming workshops', href: '#calendar' },
  secondary: { label: 'Explore the series', href: '#series' },
  whyTitle: 'Why our events',
  why: [
    { title: 'Hands-on from the first minute', body: 'Laptops open, not slides. Every session is built around doing, with a trainer on hand to help each person get it working.' },
    { title: 'Real work, not made-up examples', body: 'Participants bring a task from their own week, so what they learn fits the way they actually work.' },
    { title: 'Something to show for it', body: 'Each session ends with a clear result to take back to work, named on its booking page.' },
    { title: 'Start where you are', body: 'No technical background needed. Beginners are welcome, every question is a good one, and nobody is left behind.' },
    { title: 'Taught by people who build it', body: 'Sessions are led by the team that designs customised AI workflows and agents for Singapore businesses.' },
    { title: 'Good people in the room', body: 'Meet founders, managers and staff working through the same questions, and hear how others are putting AI to work.' },
  ],
  seriesTitle: 'Find the right starting point',
  seriesLead: 'Each series stands on its own. Start at the beginning, or join where it fits.',
  series: [
    { name: 'AI 101 for beginners', level: 'Beginner', line: 'A calm, practical first step for anyone who has barely used AI, or tried it and given up.', endsWith: 'An AI assistant set up and used on one real task, with the basics to keep going.' },
    { name: 'AI at work', level: 'Beginner to intermediate', line: 'Everyday AI for emails, documents, meetings and research, the tasks that fill a working week.', endsWith: 'A personal set of go-to prompts for the tasks each person repeats every week.' },
    { name: 'Build a first AI workflow', level: 'Intermediate', line: 'Turn one repeat task into an AI workflow that runs with a person checking, with no coding.', endsWith: 'One working AI workflow, built around a task from the participant’s own work.' },
    { name: 'AI agents in practice', level: 'Advanced', line: 'See how AI agents take steps on their own, and where a person should stay in charge.', endsWith: 'A simple AI agent for one task, with a person checking the steps that matter.' },
    { name: 'AI for founders and leaders', level: 'Leaders', line: 'Where AI fits in the business, what to automate first and how to bring the team along.', endsWith: 'A one-page plan for where AI could help the business first.' },
  ],
  calendar: {
    title: 'Upcoming workshops and events',
    src: 'https://luma.com/embed/calendar/cal-IbXNP4t9nqzw0RT/events?lt=light',
  },
  request: {
    title: 'Bring a workshop to a team or community',
    body: 'Any series can run as a private session for a company, an association or a community group, built around the group’s own work. Share a few details and the team will be in touch to plan it.',
    note: 'For a wider change across a company, start with',
    noteLink: { label: 'customised AI training for teams', href: '/what-we-do/train' },
    kinds: ['A private workshop for a team', 'A series for a team', 'A talk or keynote', 'A community or partner event', 'Something else'],
    seriesOptions: ['AI 101 for beginners', 'AI at work', 'Build a first AI workflow', 'AI agents in practice', 'AI for founders and leaders', 'Not sure yet'],
    sizes: ['Fewer than 15', '15 to 30', '31 to 60', 'More than 60'],
    messageLabel: 'About the group',
    messageHint: 'Who will attend, what they do and what they hope to get out of it.',
    datesLabel: 'Preferred dates',
    datesHint: 'For example, a weekday afternoon in February',
    optional: '(optional)',
    consent: 'Details are used only for this request.',
    submit: 'Send request',
    linkError: 'Please keep links to two or fewer, so the request reaches us.',
  },
  faq: [
    { q: 'Do participants need a technical background?', a: 'No. Workshops are in plain English and built around everyday work tasks. AI 101 for beginners is made for people starting from zero.' },
    { q: 'Which series should someone start with?', a: 'Anyone new to AI, or who tried it and stopped, should start with AI 101 for beginners. People already using AI every week can join AI at work or Build a first AI workflow.' },
    { q: 'What should participants bring?', a: 'One real task from their own work. Each booking page lists anything else to bring.' },
    { q: 'How much does a workshop cost?', a: 'Each session shows its price and what is included on its booking page.' },
    { q: 'Can a company book a private workshop?', a: 'Yes. Use the event request form on this page, and the team will plan a session around the group’s own work.' },
  ],
  thanks: {
    seoTitle: 'Request sent | Human Horizon Academy',
    description: 'Event request received by Human Horizon Academy.',
    title: 'Request received, thank you',
    body: 'Thank you for the details. The team will be in touch to plan the session with you.',
  },
  close: { title: 'Start with one workshop', cta: { label: 'See upcoming workshops', href: '#calendar' } },
};
