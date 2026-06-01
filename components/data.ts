export const ORIGINAL_SUMMARY = {
  p1: 'Detail-oriented Computer Science student with strong foundations in full-stack development, data structures, and algorithms. Passionate about building scalable, efficient solutions and eager to contribute to engineering teams tackling real-world challenges.',
  p2: 'Proficient in Python, JavaScript, and Java, with hands-on experience through coursework and academic projects. Quick learner with a collaborative mindset, actively seeking a software engineering internship to deepen technical expertise and deliver meaningful impact.',
}

export const REVISED_SUMMARY = {
  p1: [
    { text: 'Computer Science student with a ', highlight: false },
    { text: 'track record of building and shipping', highlight: true },
    { text: ' — including a full-stack task management app with real-time sync and ', highlight: false },
    { text: 'contributions to two open-source Python projects', highlight: true },
    { text: '. Proficient in Python, JavaScript, React, and Node.js, with a 3.8 GPA earned alongside active project work.', highlight: false },
  ],
  p2: [
    { text: 'Placed top 15% at a regional hackathon and ', highlight: false },
    { text: 'led a team of four', highlight: true },
    { text: ' through a semester-long capstone project. Motivated by problems that require both careful design and fast execution. Actively seeking a software engineering internship where I can ', highlight: false },
    { text: 'contribute from day one', highlight: true },
    { text: '.', highlight: false },
  ],
}

export const REASONING_ITEMS = [
  {
    icon: 'cpu',
    title: 'Emphasized technical skills',
    detail: 'The prompt signals a competitive technical role, so the model led with proficiency signals recruiters scan for first.',
  },
  {
    icon: 'scan',
    title: 'Optimized for ATS screening',
    detail: 'Keywords like "full-stack," "scalable," and "algorithms" improve match rates in automated applicant tracking systems.',
  },
  {
    icon: 'graduation-cap',
    title: 'Highlighted academic experience',
    detail: 'Without work history provided, coursework and projects are treated as the primary evidence of capability.',
  },
  {
    icon: 'align-left',
    title: 'Used recruiter-friendly language',
    detail: 'Short paragraphs, action verbs, and confident framing follow conventions that hold recruiter attention longer.',
  },
]

export const ASSUMPTIONS = [
  {
    title: 'Targeting entry-level / internship roles',
    note: 'Summary length and framing reflect this. A PhD or senior role needs a very different structure.',
  },
  {
    title: 'User has project or coursework experience',
    note: 'References to "hands-on experience" assume at least some applied work exists to support the claim.',
  },
  {
    title: 'Prefers a concise two-paragraph format',
    note: 'Some companies expect a single sentence. Others want four lines. This is a reasonable default but not universal.',
  },
  {
    title: 'Software engineering is the primary target',
    note: 'A more specialized role — ML, embedded systems, security — would need a different emphasis entirely.',
  },
]

export const MISSING_CONTEXT = [
  {
    icon: 'briefcase',
    title: 'Prior internship or work experience',
    hint: 'Even part-time or volunteer technical work significantly changes what you should lead with.',
  },
  {
    icon: 'users',
    title: 'Leadership or team activities',
    hint: 'Club leadership, hackathon organizing, or TA roles demonstrate more than academic ability alone.',
  },
  {
    icon: 'git-branch',
    title: 'Open-source contributions',
    hint: 'Public commits are concrete proof of skill — far stronger than self-described proficiency claims.',
  },
  {
    icon: 'trophy',
    title: 'Competitive achievements',
    hint: 'Hackathon placements, competitive programming results, or awards are high-signal differentiators worth naming.',
  },
]

export const ALTERNATIVE_ORIGINAL = `Detail-oriented Computer Science student with strong foundations in full-stack development, data structures, and algorithms. Passionate about building scalable, efficient solutions and eager to contribute to engineering teams tackling real-world challenges.

Proficient in Python, JavaScript, and Java, with hands-on experience through coursework and academic projects. Quick learner with a collaborative mindset, actively seeking a software engineering internship to deepen technical expertise and deliver meaningful impact.`

export const ALTERNATIVE_PROJECT = `CS student who ships. Built a full-stack task manager with real-time sync, contributed fixes to two open-source Python libraries, and placed in the top 15% at a regional hackathon — all while maintaining a 3.8 GPA.

Strongest in React and Node.js, comfortable across the stack, and motivated by problems that require both careful design and fast iteration. Looking for an internship where I can build things that matter.`

export const UNCERTAINTY_ITEMS = [
  {
    level: 'strong' as const,
    label: 'Strong foundation',
    description: 'The structure, formatting, and ATS-optimization logic is well-established. These conventions are broadly applicable across software engineering roles.',
  },
  {
    level: 'context' as const,
    label: 'Context dependent',
    description: 'Tone and emphasis will vary by company culture. A startup may value directness and specificity; a large tech firm may weigh credentials differently.',
  },
  {
    level: 'verify' as const,
    label: 'Needs your verification',
    description: 'Whether this summary accurately reflects your real achievements, specific skills, and experience level. Only you can confirm this — the model cannot.',
  },
]

export const FIT_FOR_PURPOSE = [
  {
    level: 'strong' as const,
    label: 'Strong fit',
    suitable: [
      'Software engineering internships',
      'Entry-level technical roles',
      'ATS-screened applications',
    ],
    explanation: 'The structure, keyword density, and academic framing align closely with what hiring systems and early-career recruiters expect. This summary is purpose-built for this use case.',
  },
  {
    level: 'moderate' as const,
    label: 'Moderate fit',
    suitable: [
      'Startups and fast-paced teams',
      'Product-focused engineering roles',
      'Research-oriented positions',
    ],
    explanation: 'These contexts often reward personality, specificity, and unconventional framing over polished generality. The current tone may read as too conventional — adaptation is likely needed.',
  },
  {
    level: 'limited' as const,
    label: 'Limited fit',
    suitable: [
      'Senior software engineering roles',
      'Experienced professionals',
      'Technical leadership positions',
    ],
    explanation: 'The framing explicitly positions this as an early-career summary. For roles requiring demonstrated impact, team leadership, or deep specialization, a fundamentally different approach is needed.',
  },
]

export const REVISION_CHANGES = [
  { type: 'added' as const, items: ['Project-focused evidence', 'Leadership indicators', 'Competitive achievement signal'] },
  { type: 'improved' as const, items: ['ATS keyword alignment', 'Technical specificity', 'Differentiation from generic candidates'] },
]

export const CHECKLIST_ITEMS = [
  'Reflects my actual experience',
  'Includes my strongest achievements',
  'Matches the target role',
  'Requires no unsupported claims',
]

export const TABS = [
  { id: 'reasoning', label: 'Reasoning' },
  { id: 'assumptions', label: 'Assumptions' },
  { id: 'missing', label: 'Missing context' },
  { id: 'fit', label: 'Fit for purpose' },
  { id: 'alternatives', label: 'Alternatives' },
  { id: 'uncertainty', label: 'Uncertainty' },
]
