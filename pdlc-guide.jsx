"use client";

import { useState } from "react";
import styles from "./pdlc-guide.module.css";

const phases = [
  {
    id: 1,
    phase: "Discovery",
    tagline: "What problem is worth solving?",
    color: "#E8D5B7",
    accent: "#C4922A",
    icon: "◎",
    description: "Before writing a single line of code or designing a single screen, the PM's job is to figure out whether a problem is real, painful, and large enough to justify investment. This phase prevents the most expensive mistake in product: building something nobody needs.",
    steps: [
      {
        title: "Market Research",
        what: "Understand the landscape you're entering — the size of the opportunity, who the competitors are, and what macro trends are at play.",
        how: [
          "TAM/SAM/SOM sizing: Use bottom-up estimation (number of target users × average revenue per user) rather than top-down (\"capture 1% of a $10B market\") — investors and PMs both distrust top-down numbers.",
          "Competitive mapping: List every direct and indirect competitor. For each, note their primary user segment, pricing, and the one thing they do better than everyone else. This reveals whitespace.",
          "Industry reports & trend signals: Read reports (Gartner, CB Insights, Tracxn for India). Cross-reference with Google Trends, app store review volume, and LinkedIn job posting spikes in a domain — a company hiring 40 ML engineers signals strategic investment.",
          "PESTLE analysis: Political, Economic, Social, Technological, Legal, Environmental factors that could accelerate or kill your market. For Inquinion's context: India's NEP 2020, CUET adoption, and AICTE curriculum changes are structural tailwinds."
        ]
      },
      {
        title: "User Research",
        what: "Get out of the building and talk to real humans. The goal is to understand their world — their jobs, frustrations, workarounds, and desires — before you have any solution in mind.",
        how: [
          "Problem interviews (not solution interviews): Ask \"Tell me about the last time you struggled with X\" not \"Would you use a product that does Y?\" People are polite; they'll say yes to hypotheticals. Behavior is the truth.",
          "Ethnographic observation: Watch users do the actual task in their natural environment. A B.Tech student studying at 11 PM with 5 browser tabs open tells you more than 20 survey responses.",
          "Jobs-to-be-Done (JTBD) framing: For every user, ask \"What job are they hiring this product to do?\" A student using YouTube for lectures isn't hiring YouTube — they're hiring it to understand a concept their professor failed to explain. That's the real competitor.",
          "Recruit 8-12 users per segment for qualitative depth. More than 15 rarely yields new themes — diminishing returns kicks in fast.",
          "Affinity mapping: After interviews, write each insight on a sticky note (digital or physical). Group them into clusters. The largest clusters with the highest emotional intensity are your signal."
        ]
      },
      {
        title: "Problem Definition",
        what: "Translate research into a crisp, falsifiable problem statement. Vague problems produce vague solutions.",
        how: [
          "Problem statement formula: [User segment] struggles to [do X] because [root cause], which results in [measurable negative outcome]. Example: \"Final-year B.Tech students in Tier 2 colleges struggle to identify knowledge gaps 2 weeks before exams because no system monitors their understanding over time, which results in last-minute cramming and poor placement outcomes.\"",
          "5 Whys: Ask \"Why does this problem exist?\" five times in sequence. Each level reveals a deeper root cause. Stop when you hit a structural constraint (regulatory, behavioral, technical) you cannot change.",
          "Opportunity scoring (JTBD lens): Rate each problem on Importance (how critical is this job?) and Satisfaction (how well are existing solutions doing it?). High importance + low satisfaction = the most attractive opportunity.",
          "Validate the problem has a business model: A real problem that users won't pay to solve is a charity, not a startup."
        ]
      },
      {
        title: "Hypothesis Formation",
        what: "Convert your problem understanding into testable beliefs about users, solutions, and business models.",
        how: [
          "Structure: \"We believe [user segment] will [behavior] because [assumption]. We'll know we're right if [metric] changes by [threshold] within [timeframe].\"",
          "Separate and rank hypotheses by risk: Desirability (do users want it?), Viability (can we build a business?), Feasibility (can we build it?). Test the highest-risk assumption first — the one that, if wrong, kills everything.",
          "Assumption mapping: Draw a 2x2 of \"How much does this assumption matter?\" vs. \"How confident are we it's true?\" Focus experiments on the top-left quadrant: high importance, low confidence."
        ]
      }
    ]
  },
  {
    id: 2,
    phase: "Strategy & Prioritization",
    tagline: "What are we building, and in what order?",
    color: "#D4E8D5",
    accent: "#2A7A3B",
    icon: "◈",
    description: "Having validated the problem, the PM now decides where to focus. Strategy is the art of intelligent exclusion. Every \"yes\" to a feature is a \"no\" to three others. This phase produces the roadmap and prevents the team from building everything for everyone.",
    steps: [
      {
        title: "Vision & North Star Metric",
        what: "Define the future state you're creating and the single number that measures whether you're getting there.",
        how: [
          "Vision statement: One sentence. Specific enough to make trade-off decisions, broad enough to allow pivots. \"The proactive study companion that eliminates knowledge gaps for every Indian engineering student before they become failures\" is a vision. \"A platform for students\" is not.",
          "North Star Metric (NSM): The single metric that captures the core value you deliver to users AND predicts long-term revenue. For Inquinion, a strong NSM candidate: \"Weekly Active Learners who received at least one proactive intervention\" — because it measures both engagement and the core differentiator simultaneously.",
          "NSM decomposition: Break the NSM into 3-5 input metrics (levers you control). This is the metric tree. Every feature initiative should move at least one input metric."
        ]
      },
      {
        title: "Roadmap Creation",
        what: "A roadmap is a communication tool, not a commitment calendar. It communicates strategic bets and their sequence, not delivery dates.",
        how: [
          "Outcome-based roadmaps (not feature-based): Instead of \"Build notification system (Q2)\", write \"Reduce Day-7 drop-off from 60% to 35% (Q2).\" Features are the means; outcomes are the goal.",
          "Timeboxes: Now / Next / Later (or Q1/Q2/H2). Resist dating anything beyond 3 months — the world changes faster than 6-month plans can adapt.",
          "Alignment loop: Share the roadmap with engineering, design, and business stakeholders before finalizing. Misalignment discovered in a slide deck costs zero. Misalignment discovered in sprint week 8 costs everything."
        ]
      },
      {
        title: "Prioritization Frameworks",
        what: "When you have 50 ideas and capacity for 10, you need a rigorous, defensible method to choose.",
        how: [
          "RICE scoring: Reach (users affected per quarter) × Impact (0.25 to 3x) × Confidence (%) ÷ Effort (person-weeks). Gives every initiative a comparable score. Sorts argument-by-gut into argument-by-data.",
          "ICE scoring: Simpler version — Impact × Confidence × Ease. Good for early-stage when data is sparse.",
          "Opportunity solution tree (Teresa Torres): Root node is desired outcome → branch to opportunities → branch to solutions → branch to experiments. Forces traceability: every feature can be traced back to a user problem and a business outcome.",
          "MoSCoW for release scope: Must Have / Should Have / Could Have / Won't Have. Useful for sprint and release planning when the roadmap gets executed.",
          "Anti-pattern to avoid: HiPPO prioritization (Highest Paid Person's Opinion). Strategy built on seniority, not evidence, will eventually collide with reality at the worst possible moment."
        ]
      },
      {
        title: "OKR Setting",
        what: "Objectives and Key Results connect the product roadmap to company strategy and give teams a 90-day coordination mechanism.",
        how: [
          "Objective: Qualitative, aspirational, motivating. \"Make Inquinion the exam-prep tool B.Tech students recommend to their juniors.\"",
          "Key Results: 3-5 measurable outcomes that would prove the Objective was achieved. \"Day-30 retention reaches 45%\", \"NPS rises from 28 to 50\", \"Exam Radar triggers 10,000 student sessions in Q3.\"",
          "Grading: 0.7 out of 1.0 is the ideal score. Consistently hitting 1.0 means your targets were too easy. Consistently hitting 0.3 means they were unrealistic or the strategy was wrong.",
          "Cascade: Company OKRs → Product OKRs → Team/Squad OKRs. Every sprint goal should trace to a KR."
        ]
      }
    ]
  },
  {
    id: 3,
    phase: "Design & Specification",
    tagline: "What exactly are we building?",
    color: "#D5D4E8",
    accent: "#3B2A7A",
    icon: "◇",
    description: "This phase converts strategy into executable specifications. The PM's output here is clarity — eliminating ambiguity before it enters engineering. Every hour of ambiguity in this phase costs roughly 10x in engineering time downstream.",
    steps: [
      {
        title: "User Story Writing",
        what: "Translate requirements into the language of user behavior, not system behavior.",
        how: [
          "Format: As a [specific user type], I want to [do something specific] so that [I achieve a measurable goal]. Bad: \"User can view notifications.\" Good: \"As a final-year B.Tech student, I want to receive a 'gap alert' 7 days before my Digital Circuits exam so that I can revise the topics I'm weakest in before it's too late.\"",
          "Acceptance criteria (Given/When/Then): Given [precondition], When [action], Then [observable outcome]. This is the definition of done. If you cannot write acceptance criteria, the story is not ready for engineering.",
          "INVEST checklist: Each story should be Independent, Negotiable, Valuable, Estimable, Small, Testable. Stories that fail this test should be broken down or discarded."
        ]
      },
      {
        title: "Wireframing & Prototyping",
        what: "Make ideas tangible before they're expensive. The goal is to test assumptions about user flows, not to make something beautiful.",
        how: [
          "Fidelity progression: Sketches (paper, 5 minutes) → Low-fi wireframes (Balsamiq/Figma frames, grey boxes) → High-fi mockups (visual design, real copy) → Interactive prototype (Figma interactions or coded). Move to the next level only when the current level stops answering questions.",
          "User flow mapping first: Before any screen, map the end-to-end user journey. What triggers the flow? What are the decision points? What's the happy path? What are the edge cases and error states?",
          "Prototype with real content: Using \"Lorem ipsum\" in prototypes is the single biggest source of false validation. Real headlines, real error messages, and real numbers change how users react dramatically.",
          "Design system alignment: Every component in the mockup should come from (or be added to) the design system. This prevents the \"every screen looks slightly different\" syndrome that signals design debt."
        ]
      },
      {
        title: "PRD (Product Requirements Document)",
        what: "The PRD is the single source of truth that aligns engineering, design, QA, marketing, and leadership on what is being built and why.",
        how: [
          "Essential PRD sections: Problem statement, User personas, Success metrics (with baselines), Scope (In/Out), User stories with acceptance criteria, Edge cases and error states, Non-functional requirements (performance, security, accessibility), Open questions log, Launch criteria.",
          "Write for the reader who wasn't in the meeting: Every decision that seems obvious in the room becomes ambiguous 3 weeks later in a Slack thread. Document the \"why\" behind every major decision, not just the \"what.\"",
          "Living document: PRDs evolve. Version them. When scope changes (it always does), update the PRD and communicate the delta explicitly — don't silently edit."
        ]
      },
      {
        title: "Technical Scoping with Engineering",
        what: "Get engineering's assessment of complexity, risk, and feasibility before committing to a timeline.",
        how: [
          "3-amigos session: PM + Designer + Tech Lead review each story together. PM owns the \"why\", Designer owns the \"what it looks like\", Tech Lead owns the \"how it works\". Gaps and conflicts surface here, not in production.",
          "Story pointing: Engineering estimates relative complexity (Fibonacci scale: 1, 2, 3, 5, 8, 13). A story estimated at 13 is a red flag — it needs to be broken down.",
          "Identify technical dependencies and risks early: \"This feature requires a new data pipeline that doesn't exist yet\" is a blocker that kills timelines if discovered during development.",
          "Definition of Ready: A story enters a sprint only when it has acceptance criteria, design mockups, no unresolved dependencies, and a story point estimate. This is the quality gate."
        ]
      }
    ]
  },
  {
    id: 4,
    phase: "Development & Execution",
    tagline: "Build the thing correctly.",
    color: "#E8D4D4",
    accent: "#7A2A2A",
    icon: "◉",
    description: "This is where the product gets built. The PM's role shifts from creator to unblocked enabler — removing obstacles, clarifying ambiguity, and protecting the team's focus. The PM does not tell engineers how to code. The PM ensures engineers are never waiting for an answer.",
    steps: [
      {
        title: "Sprint Planning",
        what: "Convert the prioritized backlog into a concrete 2-week execution plan with a clear sprint goal.",
        how: [
          "Sprint goal: One sentence that describes the user-facing value the sprint delivers. Not \"Complete 34 story points.\" But: \"Users can receive and act on Exam Radar alerts.\" The goal survives even if individual stories get swapped.",
          "Capacity planning: Account for meetings, code reviews, on-call rotations, and engineer PTO. A 10-engineer team at 70% capacity delivers 7 engineer-weeks of output. Plan for reality, not best-case.",
          "Pull, don't push: Engineers pull stories from the top of the backlog in priority order. They don't get assigned work; they choose from a well-groomed queue. This produces ownership."
        ]
      },
      {
        title: "Backlog Grooming",
        what: "A continuously maintained, prioritized list of work items that are ready to be executed. Grooming is the weekly maintenance that keeps the backlog from becoming a graveyard of stale ideas.",
        how: [
          "Weekly grooming session (30-60 min): Top 2 sprints' worth of stories should be fully groomed (acceptance criteria written, designs attached, story points estimated) at all times.",
          "DEEP backlog: Detailed (near-term items), Estimated, Emergent (regularly added to), Prioritized. This is the health check for a groomed backlog.",
          "Kill zombie tickets: If a story hasn't moved in 3 months and nobody asks about it, archive it. A cluttered backlog is cognitive overhead for the entire team."
        ]
      },
      {
        title: "Daily Standups & Unblocking",
        what: "A 15-minute daily synchronization that surfaces blockers before they cost a day.",
        how: [
          "Three questions: What did I complete? What am I working on? What's blocking me? The PM's job is to take every blocker offline and resolve it before the next standup.",
          "Async standups: For distributed teams, a Slack thread at 9 AM can replace sync standups. The PM reads every update and responds to blockers within 2 hours.",
          "Burndown chart monitoring: Track story points completed vs. planned daily. If the team is behind by Wednesday, the PM has enough signal to scope-cut before Friday's sprint end — not after."
        ]
      },
      {
        title: "Stakeholder Communication",
        what: "Keep leadership, sales, marketing, and customer success informed without pulling engineers into status meetings.",
        how: [
          "Weekly written update: 3 sections — What shipped, What's in progress, What's at risk. Keeps everyone informed asynchronously. Eliminates 80% of status meetings.",
          "Demo culture: Show working software, not slide decks, at every sprint review. Working software is the only real measure of progress (Agile Manifesto principle 7).",
          "Expectation management: Communicate bad news early. A slip discovered on Day 1 of a sprint is manageable. A slip discovered on the day of a customer commitment is a crisis."
        ]
      }
    ]
  },
  {
    id: 5,
    phase: "Testing & Quality Assurance",
    tagline: "Does it work the way users actually need it to?",
    color: "#E8E4D4",
    accent: "#7A6A2A",
    icon: "◑",
    description: "Testing is not the QA team's job alone. It is a shared responsibility across PM, design, engineering, and QA. The PM's specific role is to validate that the product solves the problem it was designed to solve — not just that it technically functions.",
    steps: [
      {
        title: "Functional Testing",
        what: "Does the product do what the acceptance criteria say it should do?",
        how: [
          "Test against acceptance criteria, not against intuition: Every acceptance criterion in the PRD becomes a test case. If you didn't write acceptance criteria, you cannot define done.",
          "Edge case coverage: Empty states (no data), error states (network failure, API timeout), boundary conditions (0 users, 1 million users), and invalid inputs. Most production bugs live in edge cases, not happy paths.",
          "Regression testing: Every new feature must not break existing features. Automated regression suites are the only scalable solution. A PM who launches without regression tests is borrowing against future stability."
        ]
      },
      {
        title: "User Acceptance Testing (UAT)",
        what: "Put the product in front of real users (or close proxies) before release and observe whether it solves their actual problem.",
        how: [
          "Task-based testing: Give users a task, not instructions. \"Find out which topics you need to study before your Networks exam\" not \"Click the Exam Radar button.\" The difference between these two protocols reveals whether the product's navigation is intuitive.",
          "Think-aloud protocol: Ask users to narrate their thought process as they use the product. \"I'm confused because I expected this button to be here\" is infinitely more valuable than a survey saying \"slightly dissatisfied.\"",
          "Pass/fail criteria: Define in advance what UAT passing looks like. \"8 out of 10 users complete the core flow without assistance\" is measurable. \"Users seem to like it\" is not."
        ]
      },
      {
        title: "Performance & Load Testing",
        what: "Does the product stay responsive and reliable under real-world usage conditions?",
        how: [
          "Baseline benchmarks: Set performance budgets (e.g., p95 API response time < 300ms, page load < 2s on a 4G connection). Every release must not regress below these budgets.",
          "Load testing: Simulate peak concurrent users (use tools like k6 or Locust). For Inquinion, peak load is the night before a major university exam — not an average Tuesday.",
          "Chaos engineering (advanced): Deliberately kill services and observe degradation. Systems that fail gracefully (with informative error messages, cached fallbacks) provide far better user experience than systems that fail silently."
        ]
      },
      {
        title: "A/B Testing Design",
        what: "When you have two viable design or copy choices, run a controlled experiment rather than debating opinions.",
        how: [
          "Minimum detectable effect (MDE): Calculate the sample size needed to detect a meaningful lift (e.g., 10% improvement in click-through rate) at 95% statistical confidence. Underpowered tests produce misleading results.",
          "One variable at a time: Change one element between variants (button color, headline, CTA copy). Changing multiple elements makes it impossible to attribute the outcome.",
          "Pre-register your hypothesis: Write down what you expect to happen and why before the test runs. Post-hoc rationalization of unexpected results (\"p-hacking\") is a common source of bad product decisions."
        ]
      }
    ]
  },
  {
    id: 6,
    phase: "Launch",
    tagline: "Get the product to the right users at the right moment.",
    color: "#D4E4E8",
    accent: "#2A6A7A",
    icon: "◐",
    description: "Launch is not a single event. It is a controlled sequence of gates designed to maximize learning while minimizing risk. A good launch teaches you something. A great launch teaches you something and drives adoption.",
    steps: [
      {
        title: "Go-to-Market (GTM) Strategy",
        what: "Define who you're launching to, through what channels, with what message, and at what pace.",
        how: [
          "ICP for launch: Identify the 100 users most likely to love V1. Launch to them first. Their behavior and feedback are more valuable than 10,000 passive users who signed up from an ad.",
          "Positioning statement: For [ICP], who struggle with [problem], [Product] is a [category] that [key benefit]. Unlike [competitor], we [differentiator]. Every marketing message, sales conversation, and support response should derive from this.",
          "Channel strategy: Match channel to ICP behavior. If your users are active on Reddit engineering forums, launch there. If they're in WhatsApp study groups, infiltrate there. Don't default to Instagram because it's familiar."
        ]
      },
      {
        title: "Feature Flags & Staged Rollout",
        what: "Release to progressively larger cohorts to detect failures at small scale before they affect all users.",
        how: [
          "Canary release: Deploy to 1% → 5% → 20% → 50% → 100% of users. Monitor error rates, latency, and core engagement metrics at each gate. Roll back if any metric degrades beyond a defined threshold.",
          "Feature flags: Decouple deployment from release. Code goes to production but the feature is off. You can turn it on for beta testers, specific user segments, or specific geographies — without a new deployment.",
          "Kill switch: Every major feature must have a feature flag that disables it instantly. This is your emergency brake. The cost of building it is 2 engineer-hours. The cost of not having it during an incident is measured in user churn."
        ]
      },
      {
        title: "Launch Communication",
        what: "Internal teams and users must both know what changed, why it changed, and what to do next.",
        how: [
          "Internal launch brief: Send to customer success, sales, and support 48 hours before launch. Include: what the feature does, who gets it, known limitations, FAQs, and the escalation path for edge case issues.",
          "User-facing communication: Release notes written for users, not engineers. \"We fixed an edge case in the notification service\" means nothing. \"You'll now get study reminders at the right time, even if you close the app\" means everything.",
          "In-product onboarding: A new feature that requires a user to discover it organically will be used by 15% of eligible users. A new feature with a 3-step contextual tooltip will be used by 60%. Discoverability is not optional."
        ]
      }
    ]
  },
  {
    id: 7,
    phase: "Post-Launch & Iteration",
    tagline: "Learn fast. Improve faster.",
    color: "#D4D8E8",
    accent: "#2A3A7A",
    icon: "◔",
    description: "The launch is the beginning of learning, not the end of work. The post-launch phase closes the loop between intention and reality. Most product companies die not because they launch badly, but because they fail to iterate intelligently on what they launched.",
    steps: [
      {
        title: "Metrics Monitoring & Analytics",
        what: "Observe how real users behave with the product in production, against the success metrics you defined before building.",
        how: [
          "Instrumentation-first mindset: Before writing a single feature, instrument the events you need to measure it. \"We can't measure that\" after launch is a failure of planning, not a failure of tooling.",
          "Pirate metrics (AARRR) applied: Acquisition (how do users find you?), Activation (do they experience value in session 1?), Retention (do they come back?), Referral (do they tell others?), Revenue (do they pay?). Monitor each cohort-by-cohort, not as a single aggregate.",
          "Cohort analysis: Compare the retention curve of users who signed up in January vs. February vs. March. If newer cohorts retain better, your product is improving. If they retain worse, you broke something or attracted lower-quality users.",
          "Funnel analysis: Map the conversion rate at every step from signup to first value delivery. A 40% drop at step 3 of onboarding is a screaming signal — don't average it away."
        ]
      },
      {
        title: "User Feedback Collection",
        what: "Systematically gather qualitative signal that explains what the quantitative data shows.",
        how: [
          "In-app microsurveys: Triggered at the right moment (after task completion, at churn risk signals). 1-2 questions maximum. Asking 10 questions gets a 3% response rate. Asking 1 question gets 30%.",
          "NPS with follow-up: Net Promoter Score gives you a directional number. The follow-up open field (\"What's the most important thing we could improve?\") gives you the actionable insight. Read every response personally.",
          "Churn interviews: When a user cancels or stops engaging, try to interview them within 48 hours. The memory of why they left is freshest. Churned users will tell you the truth that retained users politely withhold.",
          "User session recordings: Tools like Hotjar or FullStory let you watch anonymized user sessions. Watching 20 sessions of users struggling with the same screen is more persuasive than a 20-slide deck about the problem."
        ]
      },
      {
        title: "Iteration Planning",
        what: "Convert learnings into the next cycle of improvements. This closes the PDLC loop and begins it again at a higher level of knowledge.",
        how: [
          "Weekly learning review: Every Monday, answer 3 questions: What did we ship last week? What did we learn? What do we change as a result? This forces accountability between action and insight.",
          "Ruthless scope reduction: The temptation after launch is to add features to satisfy every piece of feedback. Resist. Every addition increases cognitive load, maintenance burden, and the surface area for bugs. Improve depth before breadth.",
          "Product intuition compounding: Document every decision and its outcome in a product decision log. Over 12 months, this becomes the organization's institutional memory — the difference between a team that makes the same mistake twice and one that doesn't."
        ]
      },
      {
        title: "Deprecation & End-of-Life Planning",
        what: "Remove what doesn't work. Dead weight slows everything: engineering velocity, user comprehension, and organizational clarity.",
        how: [
          "Usage thresholds: Define the minimum usage a feature must achieve within 90 days of launch to earn permanent status. Below that threshold, it enters a deprecation queue.",
          "Graceful sunset: Notify users 30 days before deprecation. Offer migration paths if the feature had meaningful adoption. Don't just delete — explain why the resource is being redeployed.",
          "Code debt accounting: Deprecated features that stay in the codebase as inactive code accrue interest. Every engineer who reads that code pays an attention tax. Delete aggressively."
        ]
      }
    ]
  }
];

function renderPoint(point) {
  const colonIndex = point.indexOf(":");
  const hasLead = colonIndex > 0 && colonIndex < 60;

  if (!hasLead) {
    return point;
  }

  return (
    <>
      <span className={styles.pointLead}>{point.slice(0, colonIndex)}</span>
      <span>{point.slice(colonIndex)}</span>
    </>
  );
}

export default function PDLCGuide() {
  const [activePhase, setActivePhase] = useState(0);
  const [activeStep, setActiveStep] = useState(null);
  const phase = phases[activePhase];

  const phaseTheme = {
    "--phase-accent": phase.accent,
    "--phase-accent-line": `${phase.accent}20`,
    "--phase-accent-soft": `${phase.accent}30`,
    "--phase-accent-border": `${phase.accent}45`,
    "--phase-accent-faint": `${phase.accent}15`,
  };

  const toggleStep = (index) => {
    setActiveStep((currentStep) => (currentStep === index ? null : index));
  };

  return (
    <div className={styles.shell} style={phaseTheme}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.eyebrow}>Product Development Lifecycle</span>
          <h1 className={styles.title}>The Complete PM Playbook</h1>
          <p className={styles.subtitle}>7 phases · 28 sub-steps · end-to-end execution</p>
        </div>
      </header>

      <div className={styles.workspace}>
        <aside className={styles.sideNav}>
          <div className={styles.sideNavHeader}>
            <div className={styles.sideNavLabel}>Phase navigation</div>
            <div className={styles.sideNavCount}>{activePhase + 1} / {phases.length}</div>
          </div>

          <nav className={styles.phaseNavWrap} aria-label="Phase navigation">
            <div className={styles.phaseNav}>
              {phases.map((item, index) => {
                const isActive = activePhase === index;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActivePhase(index);
                      setActiveStep(null);
                    }}
                    className={`${styles.phaseTab} ${isActive ? styles.phaseTabActive : ""}`}
                    style={isActive ? { "--tab-accent": item.accent } : undefined}
                    aria-pressed={isActive}
                  >
                    <span className={styles.phaseTabIndex}>{index + 1}</span>
                    <span className={styles.phaseTabIcon}>{item.icon}</span>
                    <span className={styles.phaseTabText}>{item.phase}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </aside>

        <main className={styles.main}>
          <section className={styles.phaseIntro}>
            <div className={styles.phaseSummary}>
              <div className={styles.phaseHeadline}>
                <span className={styles.phaseIcon}>{phase.icon}</span>
                <div>
                  <div className={styles.phaseLabel}>Phase {phase.id} of {phases.length}</div>
                  <h2 className={styles.phaseTitle}>{phase.phase}</h2>
                </div>
              </div>
              <p className={styles.phaseTagline}>{phase.tagline}</p>
              <p className={styles.phaseDescription}>{phase.description}</p>
            </div>

            <aside className={styles.phaseMetaCard}>
              <div className={styles.metaLabel}>Sub-steps</div>
              <div className={styles.metaList}>
                {phase.steps.map((step, index) => {
                  const isActive = activeStep === index;

                  return (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => toggleStep(index)}
                      className={`${styles.metaButton} ${isActive ? styles.metaButtonActive : ""}`}
                      aria-expanded={isActive}
                    >
                      {index + 1}. {step.title}
                    </button>
                  );
                })}
              </div>
            </aside>
          </section>

          <section className={styles.steps} aria-label={`${phase.phase} steps`}>
            {phase.steps.map((step, index) => {
              const isActive = activeStep === index;

              return (
                <article
                  key={step.title}
                  className={`${styles.stepCard} ${isActive ? styles.stepCardActive : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleStep(index)}
                    className={styles.stepToggle}
                    aria-expanded={isActive}
                  >
                    <span className={styles.stepIndex}>{String(index + 1).padStart(2, "0")}</span>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <span className={`${styles.stepChevron} ${isActive ? styles.stepChevronActive : ""}`}>
                      ›
                    </span>
                  </button>

                  {isActive && (
                    <div className={styles.stepBody}>
                      <div className={styles.stepSection}>
                        <div className={styles.sectionLabel}>What this is</div>
                        <p className={styles.whatText}>{step.what}</p>
                      </div>

                      <div className={styles.stepSection}>
                        <div className={styles.sectionLabel}>How to do it</div>
                        <div className={styles.points}>
                          {step.how.map((point) => (
                            <div key={point} className={styles.point}>
                              <span className={styles.pointArrow}>→</span>
                              <p className={styles.pointCopy}>{renderPoint(point)}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </section>

          <div className={styles.phasePager}>
            <button
              type="button"
              onClick={() => {
                setActivePhase((currentPhase) => Math.max(0, currentPhase - 1));
                setActiveStep(null);
              }}
              disabled={activePhase === 0}
              className={`${styles.navButton} ${activePhase === 0 ? styles.navButtonDisabled : ""}`}
            >
              ← Previous Phase
            </button>

            <span className={styles.phaseCounter}>{activePhase + 1} / {phases.length}</span>

            <button
              type="button"
              onClick={() => {
                setActivePhase((currentPhase) => Math.min(phases.length - 1, currentPhase + 1));
                setActiveStep(null);
              }}
              disabled={activePhase === phases.length - 1}
              className={`${styles.navButton} ${activePhase === phases.length - 1 ? styles.navButtonDisabled : styles.navButtonPrimary}`}
            >
              Next Phase →
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
