import atalaHero from "@/assets/atala/hero.png";
import atalaResearch from "@/assets/atala/research.webp";
import atalaSolution1 from "@/assets/atala/solution-1.png";
import atalaSolution2 from "@/assets/atala/solution-2.png";
import atalaSolution3 from "@/assets/atala/solution-3.png";

import aiforceHero from "@/assets/aiforce/hero.png";
import aiforceResearch from "@/assets/aiforce/research.png";
import aiforceSolution1 from "@/assets/aiforce/solution-1.png";
import aiforceSolution2 from "@/assets/aiforce/solution-2.png";
import aiforceSolution3 from "@/assets/aiforce/solution-3.png";

import cxdHero from "@/assets/cxd/hero.png";
import cxdResearch from "@/assets/cxd/research.png";
import cxdSolution1 from "@/assets/cxd/solution-1.png";
import cxdSolution2 from "@/assets/cxd/solution-2.png";
import cxdoverview from "@/assets/cxd/overview.png";
import cxdSolution3 from "@/assets/cxd/solution-3.png";

import travelHero from "@/assets/travel/travelCaseHero.png";
import travelChallenge from "@/assets/travel/travelChallenge.png";
import travelSolution1 from "@/assets/travel/solution-1.png";
import travelSolution2 from "@/assets/travel/solution-2.png";
import travelSolution3 from "@/assets/travel/solution-3.png";

export const caseStudies = [
  {
    slug: "atala-prism",

    hero: {
      badge: "Decentralized Identity",
      title: "Atala PRISM",
      description:
        "Designing a connected digital credential ecosystem for issuing, receiving, managing, and verifying credentials across web, mobile, and browser experiences.",

      image: atalaHero,
      note: "The screens shown here are a self-initiated redesign. The product shipped in 2020 with an earlier interface, and another team later rebranded it. IOHK was not involved in this version.",
      details: [
        {
          label: "Client",
          value: "IOHK",
        },
        {
          label: "Company",
          value: "ATIX Labs",
        },
        {
          label: "Role",
          value: "Product Designer",
        },
        {
          label: "Scope",
          value: "Web App, Mobile App & Browser Wallet",
        },
      ],

      actions: [
        {
          label: "View Live Demo",
          href: "https://www.youtube.com/watch?v=8sDqtLcyxts&t=42s",
          external: true,
        },
      ],
    },

    context: {
      badge: "The Challenge",
      title: "Making Digital Credentials Easier to Understand",
      description:
        "The product needed to support the creation, issuance, storage, presentation, and verification of different types of digital credentials. The challenge was to translate decentralized identity and KYC processes into interfaces that felt clear, trustworthy, and consistent.",

      opportunity: {
        title: "The opportunity",
        description:
          "Give institutions one place to create and issue credentials, and give people a clear way to receive and share them without having to understand the technology underneath.",
      },

      image: atalaResearch,
    },

    role: {
      title: "My Role",
      items: [
        "Atala PRISM was a decentralized identity product created for IOHK. I joined the project through ATIX Labs and designed interfaces across three connected products: a management console for issuing authorities, a mobile wallet for credential holders, and a browser wallet for reviewing and verifying credentials.",
        "I joined the project after the initial research phase. Working from the research and product requirements already defined by the team, I translated those findings into user flows and interfaces across the management console, mobile wallet, and browser wallet.",
        "Turning early sketches into complete flows with the PM and PO",
        "UX/UI design for the console, mobile wallet, and browser wallet",
        "Front-end layout in React alongside developers",
      ],
    },

    learnings: {
      title: "What Guided the Interface",

      tags: [
        "Digital Identity",
        "Credential Issuance",
        "KYC",
        "Cross-Platform Design",
        "Trust",
      ],

      cards: [
        {
          number: "01",
          label: "Guidance",
          title: "Say Why Before Asking",
          description:
            "Holders were asked for sensitive documents inside a new kind of app. Every verification step explained why the data was needed and what would happen next, so a blurry photo or a pending status didn't feel like a dead end.",
        },
        {
          number: "02",
          label: "Consistency",
          title: "One Credential, Three Products",
          description:
            "A university issues a degree in the console, a student keeps it in the mobile wallet, and an employer reviews it through the browser wallet. The credential kept the same structure and visual identity in all three, so each person recognized it as the same degree.",
        },
        {
          number: "03",
          label: "Control",
          title: "Review Before Anything Is Final",
          description:
            "Issuing or sharing a credential can't be undone. Issuers reviewed a credential before issuing it to a group, and holders saw exactly what was being requested before approving.",
        },
      ],
    },
    designDecisions: [
      {
        number: "01",
        title: "Complex Identity Flows",

        problem:
          "Issuers needed to customize credentials and assign them to groups of people, in a process that involved decentralized identity and KYC.",

        decision:
          "Issuers started from a template instead of a blank form, and saw a preview of the credential as the student would receive it before issuing. Templates limited how much they could customize, but made issuing to a whole group faster and harder to get wrong.",

        why: "Organize the tool around the issuer's task, not the technology behind it.",

        image: atalaSolution1,

        imageLabel: "Management Console",

        takeaway: {
          label: "Starting from zero",
          description:
            "With no earlier version to improve, I had to understand how issuing worked before deciding what belonged on each screen.",
        },
      },
      {
        number: "02",
        title: "Three Connected Products",

        problem:
          "The management console, mobile wallet, and browser wallet needed to behave as one coherent ecosystem.",

        decision:
          "I designed the flows for all three products, following a credential from the console where it is issued to the wallet where it is kept. Identity verification was the hardest part of the mobile app: people were asked for sensitive documents inside a new kind of app, and any blurry photo or unclear status could end the process. I focused on explaining why each step was needed and what would happen next.",

        why: "A credential should be recognizable wherever it appears.",

        image: atalaSolution2,

        imageLabel: "Mobile Wallet",

        takeaway: {
          label: "One credential, three products",
          description:
            "Each product serves a different person, but they all handle the same credential. That gave me a shared starting point for the design.",
        },
      },
      {
        number: "03",
        title: "Trust and Security",

        problem:
          "Sensitive identity actions needed to communicate control and clarity without overwhelming users with technical complexity.",

        decision:
          "I researched smart contracts before designing the browser wallet, then focused the interface on reviewing a credential request before acting on it.",

        why: "People should know what they are approving before they approve it.",

        image: atalaSolution3,

        imageLabel: "Browser Wallet",

        takeaway: {
          label: "Clarity before approval",
          description:
            "I needed to understand the technical process well enough to decide what people had to see and what could stay in the background.",
        },
      },
    ],
    solutionOverview: {
      title: "Designing Across the Credential Lifecycle",
      description:
        "I designed interfaces for the key moments of the credential lifecycle: creating and issuing credentials, receiving and managing them, and reviewing credential requests through a browser-based wallet.",

      items: [
        {
          number: "01",
          title: "Credential Creation and Customization",
          description:
            "I designed the web experience used by issuing authorities to create, manage, and personalize different types of digital credentials while keeping the configuration workflow structured and predictable.",
          image: atalaSolution1,
        },
        {
          number: "02",
          title: "Receiving and Managing Credentials",
          description:
            "The mobile wallet enabled credential holders, including students, to complete identity-related steps, receive credentials, and manage them from a personal app.",
          image: atalaSolution2,
        },
        {
          number: "03",
          title: "Reviewing Credential Requests",
          description:
            "The browser wallet helped users review credential requests and make informed decisions before approving or rejecting them.",
          image: atalaSolution3,
        },
      ],
    },
    evaluation: {
      title: "How the design was reviewed",

      description:
        "I worked through the flows with the PM and PO, and the PO left feedback directly in Figma. Building layouts in React with developers also kept the designs close to what we could ship. We didn't run usability tests, so today I would start by testing KYC and credential requests with first-time users.",

      criteria: [
        "Flow discussions with the PM and PO",
        "PO feedback in Figma",
        "Front-end work with developers",
      ],
    },
    outcomes: {
      title: "From Design to Production",

      metrics: [
        {
          value: "5,000+",
          label: "Android Downloads",
        },
        {
          value: "~25",
          label: "Core Flows",
        },
        {
          value: "3",
          label: "Connected Products",
        },
      ],

      description:
        "The product was released to production as a connected ecosystem spanning web, mobile, and browser experiences. The project strengthened my ability to work within a technically complex domain and collaborate closely with engineering. The mobile app launched on iOS and Android in mid-2020 and passed 5,000 downloads on Android. At the time, IOHK was running a pilot in Georgia to let employers verify graduate qualifications.",
    },
    validation: {
      title: "What I took from the project",

      paragraphs: [
        "Understanding the domain is essential before simplifying a complex technical workflow.",
        "Designing three products together made it easier to spot where the same credential needed to look and behave the same way.",
        "Credential customization needs to balance organizational flexibility with a clear and controlled workflow.",
        "Collaborating directly with developers connected design decisions with reusable React components.",
      ],
    },
  },

  {
    slug: "travel-insurance-audit",

    hero: {
      badge: "Travel Insurance",
      title: "Making Travel Insurance Easier to Understand and Compare",
      description:
        "I audited AMA's travel insurance journey against 3 competitors (Allianz, Assist Card and InsureMyTrip) across 5 criteria: navigation, language, visual design, cognitive load, and trust.",

      highlight: {
        value: "20%",
        label:
          "drop in completed purchases, reported by the Product Owner. My job was to find out why and propose a fix.",
      },
      image: travelHero,
      details: [
        {
          label: "Role",
          value: "UX Researcher & Product Design Proposal",
        },
        {
          label: "Scope",
          value: "UX audit, Competitive Benchmark and redesign proposal",
        },
        {
          label: "Methods",
          value: "Heuristic Evaluation & Benchmark",
        },
        {
          label: "Platform",
          value: "Responsive Web",
        },
      ],

      actions: [
        {
          label: "View current AMA site",
          href: "https://www.amatravel.ca/",
          external: true,
        },
      ],
    },

    context: {
      badge: "The challenge",
      title: "A cross-product with a difficult decision journey",
      description:
        "Travel insurance is a high-consideration product. People need to understand coverage, exclusions, and pricing while making decisions under uncertainty. The existing journey made those decisions harder by spreading information across multiple steps and presenting plans in ways that were difficult to compare.",

      opportunity: {
        title: "The opportunity",
        description:
          "Reduce uncertainty by simplifying the journey, improving plan comparison, and helping users understand what matters before committing to a purchase.",
      },

      image: travelChallenge,
    },

    role: {
      title: "My Role",
      items: [
        "Evaluated the end-to-end travel insurance experience, benchmarked AMA against leading competitors, identified recurring UX patterns and friction points, and translated those findings into design recommendations and interface concepts.",
        "UX heuristic evaluation",
        "Competitive benchmarking & flow analysis",
        "Information architecture, interaction and UI recommendations, redesign concepts",
      ],
    },

    learnings: {
      title: "What I learned before designing",

      tags: [
        "Navigation",
        "Language",
        "Visual Design",
        "Cognitive Load",
        "Trust & Confidence",
      ],

      cards: [
        {
          number: "01",
          label: "Speed",
          title: "Too much effort before value",
          description:
            "AMA required 7 steps before showing a price. All 3 competitors showed it in 1. AMA's pages loaded fastest (2s vs 10–15s), so the problem wasn't speed, it was the number of steps.",
        },
        {
          number: "02",
          label: "Comparison",
          title: "Users had to assemble the answer themselves",
          description:
            "Plan categories were separated across tabs, making differences harder to compare at a glance and increasing the amount of information users had to remember.",
        },
        {
          number: "03",
          label: "Clarity",
          title: "The problem wasn’t simply the amount of information",
          description:
            "AMA asked for 6 fields, the same as Allianz, but scored 3/5 on section clarity vs 5/5 for every competitor. Errors appeared late, far from the field, and duplicated at the top of the page.",
        },
      ],
    },
    designDecisions: [
      {
        number: "01",
        title: "Move from a seven-step journey toward a faster path to value",

        problem:
          "The benchmark showed that speed wasn’t only about page performance. AMA loaded quickly, but users still had to complete seven steps before seeing their options.",

        decision:
          "I explored consolidating the fragmented quote journey into a shorter, more continuous interaction so users could reach meaningful options with less navigation overhead.",

        why: "Ask for what is necessary, preserve context, and surface useful plan information earlier.",

        image: travelSolution1,

        imageLabel: "Redesigned Quote Experience",

        takeaway: {
          label: "Why this matters",
          description:
            "Reducing unnecessary transitions lowers interaction cost and gets users to the information they came for sooner.",
        },
      },
      {
        number: "02",
        title: "Turn plan selection into a comparison task",

        problem:
          "The audit showed that users make important decisions directly from plan cards, but AMA’s existing structure made differences difficult to evaluate without switching views.",

        decision:
          "I redesigned plan options around a consistent card structure, exposing price, key coverage, relevant differences, and primary actions in a predictable hierarchy.",

        why: "Keep equivalent information in equivalent positions.",

        image: travelSolution2,

        imageLabel: "Three-plan Quote Results",

        takeaway: {
          label: "Borrowing the right pattern",
          description:
            "The benchmark showed that consistent columns, aligned benefits, and visible decision cues make complex insurance products significantly easier to scan.",
        },
      },
      {
        number: "03",
        title: "Build trust at the moment of purchase",

        problem:
          "The purchase experience asked users to commit without providing enough reassurance around payment security, pricing transparency, and purchase protection.",

        decision:
          "I prioritized four trust cues found across competitors: visible security statements, recognizable payment logos, a transparent price summary and refund guarantees. I left out social proof, because it didn't help people understand coverage.",

        why: "At the point of payment, reducing perceived risk is as important as explaining the product clearly.",

        image: travelSolution3,

        imageLabel: "Improved Travel Insurance Experience",

        takeaway: {
          label: "Design principle",
          description:
            "The goal was to reduce uncertainty at the moment of purchase by making security, pricing, and protection cues more visible and easier to understand.",
        },
      },
    ],
    solutionOverview: {
      title: "The solution",
      description:
        "A clearer path from exploration to confident selection. The resulting direction connects three parts of the experience that previously required too much interpretation: finding the right insurance product, understanding what it offers, and choosing between plans.",

      items: [
        {
          number: "01",
          title: "Earlier access to relevant plans",
          description:
            "A more direct insurance entry experience brings trip details and plan discovery closer together, reducing unnecessary steps before users can evaluate their options.",
          image: travelSolution1,
        },
        {
          number: "02",
          title: "Plans designed to be compared",
          description:
            "Consistent cards align price, coverage, benefits, and actions so users can scan horizontally instead of reconstructing differences from separate views.",
          image: travelSolution2,
        },
        {
          number: "03",
          title: "Coverage explained in context",
          description:
            "Product information is reorganized around the questions users need answered: what is covered, why it matters, and which option fits their trip.",
          image: travelSolution3,
        },
      ],
    },
    evaluation: {
      title: "How I evaluated the solution",

      description:
        "Because this work was an audit and design exploration rather than a launched product experiment, I evaluated the direction against the same criteria used in the benchmark rather than claiming post-launch impact.",

      criteria: [
        "Clarity and visibility",
        "Ease of comparison and cognitive load",
        "Efficiency, error prevention, and decision support",
      ],
    },
    outcomes: {
      title: "What changed in the proposed experience",

      metrics: [
        {
          value: "7 → 4",
          label: "Proposed steps",
        },
        {
          value: "3",
          label: "Competitors benchmarked",
        },
        {
          value: "5",
          label: "Evaluation criteria",
        },
        {
          value: "1",
          label: "Step to price in all competitors",
        },
      ],

      description:
        "The redesign direction addresses the major opportunities identified in the audit: shorten the path to a quote, surface price earlier, standardize plan comparison, strengthen visual decision cues, improve navigation, and reduce unnecessary cognitive load. Stakeholders approved the analysis and the recommendations. The redesign was put on hold until the team could estimate the development cost.",
    },
    validation: {
      title: "What I’d validate next",

      paragraphs: [
        "The next step would be usability testing the redesigned quote and comparison flow with travelers, focusing on whether people can reach a relevant plan faster, explain the differences between options, recover from input errors, and choose coverage with greater confidence.",

        "Complex products don't always need less information. They need better decisions. This project reinforced that reducing cognitive load isn't simply about removing content. In high-consideration products like insurance, hierarchy, comparison, timing, and context determine whether information feels useful or overwhelming.",
      ],
    },
  },

  {
    slug: "rh-ai-product",

    hero: {
      badge: "AI Product Design",
      title: "Airforce AI Workspace",
      description:
        "I designed a recruiting workspace where conversations, CVs, files, and AI-generated information stayed connected instead of living across separate tools.",

      images: [
        aiforceHero,
        aiforceResearch,
        aiforceSolution1,
        aiforceSolution2,
        aiforceSolution3,
      ],

      actions: [],
    },

    overview: {
      badge: "Overview",
      title: "Designing a Conversational Recruiting Workspace",
      description:
        "Airforce was an internal product explored during discovery. Recruiters could create separate workspaces for different hiring processes, upload CVs and files, and use chat to retrieve or generate information without losing the context of each search.",

      details: [
        {
          label: "Company",
          value: "Renaiss AI",
        },
        {
          label: "Role",
          value: "Visual Designer",
        },
        {
          label: "Stage",
          value: "Product Discovery",
        },
        {
          label: "Platform",
          value: "AI Recruiting Workspace",
        },
      ],
    },

    challenge: {
      badge: "The Challenge",
      title: "Helping Recruiters Navigate Complex Information",
      description:
        "A recruiter might be reviewing several roles and dozens of candidates at the same time. The hard part was not simply adding a chat, it was making sure each conversation remembered the right files, candidates, and history.",

      cards: [
        {
          title: "Multiple Workspaces",
          description:
            "Users needed to manage several recruiting processes simultaneously without losing context or conversation history.",
        },
        {
          title: "Conversational Access",
          description:
            "Candidate information needed to be accessible through natural-language interactions instead of relying only on traditional navigation and filters.",
        },
        {
          title: "Context Preservation",
          description:
            "Each workspace needed to retain its own chats, files, CVs, and generated content while remaining easy to navigate.",
        },
      ],
    },

    research: {
      badge: "From Research to Design",
      title: "Translating Research Into Interface Decisions",
      description:
        "I worked within a three-person design team alongside a UX Researcher. My role was to translate research findings and product requirements into interaction flows and polished interfaces, iterating with the team throughout the discovery process.",

      metrics: [
        {
          value: "3",
          label: "Designers",
        },
        {
          value: "AI",
          label: "Product",
        },
        {
          value: "React",
          label: "Implementation",
        },
        {
          value: "Discovery",
          label: "Phase",
        },
      ],

      image: aiforceResearch,
    },

    insights: {
      badge: "Design Principles",
      title: "Translating Insights Into the Interface",
      description:
        "Research findings and product requirements helped define how workspaces, conversations, files, and histories should come together as one connected system.",

      cards: [
        {
          number: "01",
          title: "Workspace First",
          description:
            "Recruiters think in terms of hiring processes and projects, not isolated conversations.",
        },
        {
          number: "02",
          title: "Conversation as Navigation",
          description:
            "The chat became the primary interface for retrieving candidate information, extracting text, generating content, and viewing statistics.",
        },
        {
          number: "03",
          title: "Reduce Context Switching",
          description:
            "Keeping conversations, CVs, files, and generated content together minimized the need to move between different parts of the experience.",
        },
      ],
    },

    solution: {
      badge: "The Solution",
      title: "Building an AI Workspace for Recruiters",
      description:
        "My work focused on the core product experience: creating workspaces, switching between them, preserving chat histories, and supporting recruiters through a conversational interface.",

      features: [
        {
          eyebrow: "Workspace Creation",
          title: "Organizing Recruiting Projects",
          description:
            "I designed the flows for creating, organizing, and switching between workspaces, helping recruiters manage several hiring processes without losing context.",
          image: aiforceSolution1,
        },
        {
          eyebrow: "AI Conversation",
          title: "Designing Tools for AI-Assisted Tasks",
          description:
            'Chat made information easier to reach, but harder to discover: an empty input doesn\'t tell you what you can ask. To fix that, we added slash commands: typing "/" opens a command panel with the available AI actions, such as extracting text, searching information, analyzing files and generating content. People could see what was possible without guessing the right prompt. The tradeoff we accepted: comparing many candidates side by side is still easier in a table, so chat worked best for retrieving and generating, not for scanning.',
          image: aiforceSolution2,
        },
        {
          eyebrow: "Supporting Flows",
          title: "Authentication, Accounts, and Payments",
          description:
            "I also designed supporting flows including login, workspace management, and payment-related screens to create a complete end-to-end experience.",
          image: aiforceSolution3,
        },
      ],
    },

    results: {
      badge: "Results & Learnings",
      title: "What I Learned",
      description:
        "Airforce was developed as a functional internal discovery initiative, although it was not ultimately commercialized. The project strengthened my experience designing AI-first products, translating research into visual solutions, and contributing to React implementation.",

      metrics: [
        {
          value: "~10",
          label: "Core Workflows",
        },
        {
          value: "Discovery → Prototype",
          label: "Taken from discovery to a working prototype",
        },
      ],

      learnings: [
        "AI interactions need to feel predictable, understandable, and connected to a clear product structure.",
        "The workspace model helped users organize several recruiting processes without losing context.",
        "Chat history, files, CVs, and generated content needed to behave as one coherent system.",
        "Collaborating directly with developers connected design decisions with reusable React components",
      ],
    },
  },

  {
    slug: "cxd",

    hero: {
      badge: "Enterprise Platform",
      title: "ConnectXD",
      description:
        "Designing an enterprise platform for creating and delivering personalized employee benefits across messages, forms, email, and digital wallet experiences.",

      images: [cxdHero, cxdResearch, cxdSolution1, cxdoverview, cxdSolution3],

      actions: [],
    },

    overview: {
      badge: "Overview",
      title: "A Platform for Personalized Employee Benefits",
      description:
        "CXD enabled organizations to manage accounts and members, create benefit experiences, and deliver them through different channels. Working from Product Owner requirements, I designed the interfaces that brought these workflows together into a clear and consistent enterprise experience.",

      details: [
        {
          label: "Product",
          value: "CXD",
        },
        {
          label: "Company",
          value: "ConnectXD",
        },
        {
          label: "Role",
          value: "UX/UI Designer",
        },
        {
          label: "Scope",
          value: "Enterprise Web Platform",
        },
      ],
    },

    challenge: {
      badge: "The Challenge",

      title: "Making Complex Benefit Workflows Manageable",

      description:
        "The platform needed to support multiple organizations, members, communication channels, benefit cards, and delivery conditions within the same system. My challenge was to translate Product Owner requirements into interfaces that made these interconnected workflows easier to configure and manage.",

      cards: [
        {
          title: "Multiple Configuration Layers",
          description:
            "Organizations needed to manage accounts, members, content, benefits, and delivery settings without losing context as they moved through the platform.",
        },
        {
          title: "Multiple Communication Channels",
          description:
            "The experience needed to support different types of communication, including text messages, email, forms, alerts, and digital wallet cards.",
        },
        {
          title: "Conditional Delivery",
          description:
            "Benefits and communications could be triggered by different conditions, including timing and location, requiring flexible configuration without making the interface feel overly complex.",
        },
      ],
    },

    research: {
      badge: "Product Understanding",

      title: "Translating Requirements Into Product Flows",

      description:
        "This was not a research-led project. I worked from Product Owner requirements and the existing product logic to understand how organizations, members, messages, triggers, and benefits connected. From there, I translated those requirements into structured interface flows and reusable interaction patterns.",

      metrics: [
        {
          value: "B2B",
          label: "Enterprise Platform",
        },
        {
          value: "1",
          label: "Product Designer",
        },
        {
          value: "Web",
          label: "Management Platform",
        },
        {
          value: "Multi-channel",
          label: "Benefit Delivery",
        },
      ],

      image: cxdResearch,
    },

    insights: {
      badge: "Key Design Principles",

      title: "What Guided the Interface",

      description:
        "The interface needed to give administrators flexibility while keeping complex configuration tasks structured, understandable, and predictable.",

      cards: [
        {
          number: "01",
          title: "Make Complex Flows Sequential",
          description:
            "Multi-step tasks were broken into clear stages so administrators could understand where they were, what they were configuring, and what came next.",
        },
        {
          number: "02",
          title: "Keep Configuration Consistent",
          description:
            "Shared patterns across members, messaging, benefits, and delivery settings reduced the amount of new interaction logic users needed to learn.",
        },
        {
          number: "03",
          title: "Balance Flexibility and Control",
          description:
            "The interface needed to support different channels, audiences, and delivery conditions without turning every workflow into an overwhelming configuration screen.",
        },
      ],
    },

    solution: {
      badge: "The Solution",

      title: "Designing the Benefit Delivery Workflow",

      description:
        "I designed the core interfaces administrators used to configure benefit experiences, from creating the content and selecting an audience to defining how and when it should be delivered.",

      features: [
        {
          eyebrow: "Benefit Configuration",
          title: "Creating Digital Benefit Experiences",
          description:
            "I designed structured workflows for configuring benefit content and digital cards, helping administrators move through complex setup tasks without losing context.",
          image: cxdSolution1,
        },
        {
          eyebrow: "Messaging & Personalization",
          title: "Creating Personalized Communications",
          description:
            "Administrators could create and customize communications for specific audiences using channels such as text messages, email, and forms while previewing the experience before delivery.",
          image: cxdSolution2,
        },
        {
          eyebrow: "Delivery & Automation",
          title: "Controlling When Benefits Reach Members",
          description:
            "I designed interfaces for selecting audiences and configuring delivery conditions, supporting scheduled and contextual experiences such as time- or location-based communications.",
          image: cxdSolution3,
        },
      ],
    },

    results: {
      badge: "Results & Learnings",

      title: "From Requirements to a Scalable Interface",

      description:
        "The project strengthened my ability to translate complex Product Owner requirements into structured enterprise interfaces and to design reusable patterns across interconnected workflows.",

      metrics: [
        {
          value: "B2B",
          label: "Enterprise Experience",
        },
        {
          value: "Multi-channel",
          label: "Benefit Communication",
        },
        {
          value: "React",
          label: "Component Collaboration",
        },
      ],

      learnings: [
        "Complex enterprise workflows become easier to manage when configuration is divided into clear, predictable stages.",
        "Reusable interaction patterns are especially important when a platform supports many different types of content and delivery.",
        "Flexible business rules need strong hierarchy and progressive disclosure to keep configuration manageable.",
        "Working closely with Product Owners and developers helped translate business requirements into reusable interface patterns.",
        "Collaborating directly with developers connected design decisions with reusable React components",
      ],
    },
  },
];
