export type ArchitectureTag = "Frontend" | "API" | "Events" | "Data" | "Media" | "AI";

export const ARCHITECTURE_TAGS: ArchitectureTag[] = [
  "Frontend",
  "API",
  "Events",
  "Data",
  "Media",
  "AI",
];

export interface ArchitectureNode {
  id: string;
  label: string;
  detail?: string;
  tag?: ArchitectureTag;
  column: 0 | 1 | 2;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface FeaturedProject {
  slug: string;
  title: string;
  organization?: string;
  /** e.g. "Live", "Waitlist open" */
  status?: string;
  /** External links such as the live site or product page */
  links?: ProjectLink[];
  summary: string;
  architectureTags: ArchitectureTag[];
  /** Optional relative path under /public/projects/, e.g. "/projects/qr-flash.png" */
  screenshot?: string;
  /** Position in the 3D Anuradhapura architecture map (x, y, z in world units) */
  mapPosition: [number, number, number];
  problem?: string;
  role: string;
  whatIBuilt: string[];
  /** Extra product screenshots shown in a gallery on the project page. */
  gallery?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }[];
  /** Pre-rendered diagrams in /public. When set, shown instead of the node diagram. */
  architectureDiagrams?: {
    title: string;
    svg: string;
    png: string;
    alt: string;
    width: number;
    height: number;
  }[];
  architecture?: {
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
  keyDecisions?: string[];
  stack: string[];
}

export interface EarlierWorkItem {
  title: string;
  summary: string;
  tags?: string[];
}

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "dreammeets",
    title: "DreamMeets",
    organization: "QrioMatrix",
    status: "Live · waitlist open",
    links: [
      { label: "Visit DreamMeets", href: "https://dreameets.com/" },
      { label: "Product page at QrioMatrix", href: "https://qriomatrix.com/products/dreammeets/" },
    ],
    summary:
      "A premium time-marketplace that lets fans book short, real moments with verified celebrities and industry experts, with identity verification, host-controlled access and secure payments.",
    architectureTags: ["Frontend", "API", "Events", "Data"],
    mapPosition: [-2.8, 1.4, -8.5],
    problem:
      "Meeting a favourite public figure or industry leader is out of reach for most people, and busy personalities have no safe, structured way to open up their spare time. DreamMeets turns idle micro-time, such as travel breaks, meals and downtime between events, into bookable experiences, while keeping the personality in control of who they meet and on what terms.",
    role: "Played the main engineering role on the QrioMatrix team: designed the serverless architecture end to end, built the web app and backend integration, and implemented the PayHere payment flow.",
    whatIBuilt: [
      "Designed the full-stack architecture: a Next.js 16 web app talking to a serverless AWS backend through a single AppSync GraphQL API",
      "Built the frontend with React 19, TypeScript and Tailwind, using Amplify v6 for auth and TanStack Query for caching, optimistic updates and real-time notification pushes",
      "Implemented the backend as one Lambda function per business domain (profiles and organizations, availability and requests, meetups and payments, subscriptions, verification and platform admin, notifications) on a DynamoDB single-table design",
      "Modelled the booking lifecycle with state machines: request, platform shortlist, Dream Person approval, payment, meeting coordination and completion with a one-time code",
      "Integrated PayHere for one-off booking payments and recurring premium subscriptions, with signed checkout requests and webhook verification",
      "Implemented authentication and access control with Cognito (email and Google sign-in, guest access), organization roles for Dream Person teams, and platform admin groups",
      "Built event-driven processing with EventBridge and one-time schedules for payment deadlines and grace periods, plus email through SES and SMS one-time codes",
      "Provisioned everything as code with AWS CDK and set up CI/CD with GitHub Actions across DEV, SQA, UAT and production environments",
    ],
    gallery: [
      {
        src: "/projects/dreammeets-dashboard.webp",
        alt: "DreamMeets Dream Person dashboard with pending reviews, active slots, monthly earnings, quick actions and performance metrics",
        caption: "Dream Person dashboard: pending reviews, active slots, earnings and performance at a glance",
        width: 1600,
        height: 728,
      },
      {
        src: "/projects/dreammeets-shortlist.webp",
        alt: "DreamMeets platform shortlist showing availability slots with platform-curated fan requests and a privacy-first matching notice",
        caption: "Platform shortlist: the platform pre-screens fan requests, and fan identities stay protected until the Dream Person accepts",
        width: 1600,
        height: 728,
      },
      {
        src: "/projects/dreammeets-requests.webp",
        alt: "DreamMeets fan requests page with status tabs and a verification required prompt",
        caption: "Fan requests: track every request by status, with verification required before a fan can submit",
        width: 1600,
        height: 768,
      },
      {
        src: "/projects/dreammeets-account.webp",
        alt: "DreamMeets account settings page with profile information, verification prompt and a notifications panel",
        caption: "Account settings with in-app notifications delivered in real time",
        width: 1600,
        height: 768,
      },
    ],
    architectureDiagrams: [
      {
        title: "Full application architecture",
        svg: "/projects/dreammeets-app-architecture.svg",
        png: "/projects/dreammeets-app-architecture.png",
        alt: "DreamMeets layered application architecture: people, the Next.js frontend with Amplify client, an integration layer of Cognito, AppSync GraphQL, S3 and a payment webhook, domain Lambda functions, DynamoDB, EventBridge, SES and PayHere.",
        width: 1700,
        height: 1130,
      },
      {
        title: "AWS infrastructure",
        svg: "/projects/dreammeets-architecture.svg",
        png: "/projects/dreammeets-architecture.png",
        alt: "DreamMeets serverless AWS architecture: browser client, CloudFront and S3, AppSync GraphQL and API Gateway, Lambda compute, Cognito identity, DynamoDB single table, EventBridge eventing, SES and SNS messaging, with GitHub Actions and AWS CDK for delivery.",
        width: 2700,
        height: 1454,
      },
    ],
    architecture: {
      nodes: [
        { id: "web", label: "Next.js web app", detail: "Hosted on AWS Amplify", tag: "Frontend", column: 0 },
        { id: "api", label: "Serverless API", detail: "Booking, requests and host controls", tag: "API", column: 1 },
        { id: "trust", label: "Verification & ranking", detail: "Verified personalities, user scoring", tag: "API", column: 1 },
        { id: "payhere", label: "PayHere", detail: "Payments for bookings", tag: "API", column: 2 },
        { id: "data", label: "Profiles & bookings data", detail: "Personalities, users, requests", tag: "Data", column: 2 },
      ],
      edges: [
        { from: "web", to: "api", label: "Requests" },
        { from: "api", to: "trust" },
        { from: "api", to: "payhere", label: "Payments" },
        { from: "api", to: "data" },
      ],
    },
    keyDecisions: [
      "One GraphQL contract for every client, with three AppSync auth modes: signed-in users, guests through the identity pool, and an API key. Guests can browse Dream People without an account, while mutations stay restricted to signed-in users",
      "One Lambda per business domain instead of one per resolver, which keeps deployments small and puts each domain's rules in one place",
      "A DynamoDB single-table design with on-demand capacity, chosen for predictable access patterns and low running cost for an early-stage marketplace",
      "Explicit state machines for meetup requests, meetups and payments, so an illegal status change fails loudly and every transition leaves an audit record and publishes an event",
      "EventBridge Scheduler for payment deadlines: two one-time schedules per meetup mark a payment overdue and then cancel it after a grace period, so no polling job is needed",
      "Payments confirmed only by a signed PayHere webhook, never by the browser redirect, so a user cannot mark a booking as paid from the client",
      "Trust built into the product: verified Dream People, identity-verified users, and a platform team that sits between fans and personalities to shortlist and coordinate",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "AWS Amplify",
      "AWS AppSync",
      "GraphQL",
      "AWS Lambda",
      "DynamoDB",
      "Amazon Cognito",
      "EventBridge",
      "Amazon S3",
      "CloudFront",
      "Amazon SES",
      "PayHere",
      "AWS CDK",
      "GitHub Actions",
    ],
  },
  {
    slug: "healthcare-platform-modernization",
    title: "Healthcare platform modernization",
    organization: "QrioMatrix",
    summary:
      "Modernization of a therapy and rehabilitation platform from legacy architecture to microservices, micro-frontends, and serverless AWS with HIPAA safeguards.",
    architectureTags: ["Frontend", "API", "Events", "Data"],
    mapPosition: [-4.2, 1.8, -5.5],
    problem:
      "Modernize a legacy therapy and rehabilitation platform to a cloud-native architecture while supporting incremental migration.",
    role: "Contributed to the modernization and led the migration to microservices, micro-frontends, and serverless on AWS.",
    whatIBuilt: [
      "Built a federated GraphQL gateway on AWS AppSync to support incremental migration",
      "Implemented event-driven processing with AWS Lambda, SQS, and Kinesis",
      "Integrated Auth0 SSO across multiple applications",
      "Applied HIPAA safeguards: encryption in transit and at rest, access control, audit logging, and HIPAA-eligible AWS services",
      "Implemented caching and CQRS for performance",
      "Established trunk-based CI/CD with LaunchDarkly feature flags, Jest, Cypress, Datadog, and performance testing",
    ],
    architecture: {
      nodes: [
        { id: "mfe", label: "React Micro-frontends", detail: "Auth0 SSO", tag: "Frontend", column: 0 },
        { id: "appsync", label: "AppSync Gateway", detail: "Federated GraphQL", tag: "API", column: 1 },
        { id: "lambda", label: "Lambda + CQRS", detail: "Caching & HIPAA audit", tag: "API", column: 1 },
        { id: "events", label: "SQS & Kinesis", detail: "Event-driven workers", tag: "Events", column: 2 },
        { id: "data", label: "DynamoDB & Aurora", detail: "Encrypted at rest", tag: "Data", column: 2 },
      ],
      edges: [
        { from: "mfe", to: "appsync", label: "GraphQL" },
        { from: "appsync", to: "lambda" },
        { from: "lambda", to: "events" },
        { from: "lambda", to: "data" },
      ],
    },
    keyDecisions: [
      "Adopted a federated GraphQL gateway on AppSync to allow incremental migration from legacy services",
      "Separated read and write workloads using CQRS and caching",
      "Enforced HIPAA-eligible AWS services with encryption in transit and at rest, access control, and audit logging",
      "Used trunk-based CI/CD paired with LaunchDarkly feature flags",
    ],
    stack: [
      "TypeScript",
      "Node.js",
      "React",
      "Micro-frontends",
      "AWS AppSync",
      "GraphQL",
      "AWS Lambda",
      "SQS",
      "Kinesis",
      "DynamoDB",
      "Aurora",
      "Auth0",
      "LaunchDarkly",
      "Jest",
      "Cypress",
      "Datadog",
    ],
  },
  {
    slug: "musicbuff-live-streaming",
    title: "Musicbuff live streaming platform",
    organization: "QrioMatrix",
    summary:
      "Serverless live and VOD video streaming platform with AWS Media Services, Stripe monetization, Axinom DRM, and multi-role access.",
    architectureTags: ["Media", "API", "Events"],
    mapPosition: [3.8, 2.0, -7.2],
    role: "Led the full software development lifecycle (SDLC).",
    whatIBuilt: [
      "Architected a serverless video backend with AWS MediaLive, MediaPackage, MediaConvert, and MediaTailor",
      "Integrated Stripe monetization and Axinom DRM for VOD protection",
      "Built multi-role access control, event publishing, and payment flows",
      "Set up feature-branch CI/CD pipelines with GitHub Actions",
    ],
    architecture: {
      nodes: [
        { id: "ingest", label: "Live & VOD Ingest", detail: "Event publishing", tag: "Events", column: 0 },
        { id: "media", label: "AWS Media Services", detail: "MediaLive, MediaPackage, MediaConvert, MediaTailor", tag: "Media", column: 1 },
        { id: "drm", label: "Axinom DRM", detail: "VOD protection", tag: "Media", column: 2 },
        { id: "access", label: "Access & Payments", detail: "Multi-role + Stripe", tag: "API", column: 2 },
      ],
      edges: [
        { from: "ingest", to: "media" },
        { from: "media", to: "drm" },
        { from: "ingest", to: "access" },
      ],
    },
    keyDecisions: [
      "Built the streaming pipeline on serverless AWS Media Services (MediaLive, MediaPackage, MediaConvert, MediaTailor)",
      "Combined Axinom DRM for VOD with Stripe monetization and multi-role access flows",
      "Automated feature-branch CI/CD with GitHub Actions",
    ],
    stack: [
      "AWS MediaLive",
      "AWS MediaPackage",
      "AWS MediaConvert",
      "AWS MediaTailor",
      "Axinom DRM",
      "Stripe",
      "GitHub Actions",
      "AWS CDK",
    ],
  },
  {
    slug: "qr-flash-restaurant-management",
    title: "QR Flash restaurant management system",
    organization: "QrioMatrix",
    summary:
      "Multi-tenant QR-based restaurant management platform spanning 4 core applications with real-time order tracking and AI-powered recommendations.",
    architectureTags: ["Frontend", "API", "Data", "AI"],
    mapPosition: [-1.4, 1.5, -4.0],
    role: "Led end-to-end design and implementation of 4 core applications.",
    whatIBuilt: [
      "Designed and implemented 4 core applications in Next.js and Node.js/TypeScript",
      "Built a multi-tenant serverless backend using AWS Lambda, AppSync, DynamoDB, S3, and CDK",
      "Delivered real-time order tracking and AI-powered recommendations",
      "Configured CI/CD workflows with GitHub Actions",
    ],
    architecture: {
      nodes: [
        { id: "apps", label: "4 Core Next.js Apps", detail: "Multi-tenant UI", tag: "Frontend", column: 0 },
        { id: "api", label: "AppSync & Lambda", detail: "Node.js / TypeScript", tag: "API", column: 1 },
        { id: "ai", label: "AI Recommendations", detail: "Personalized suggestions", tag: "AI", column: 2 },
        { id: "store", label: "DynamoDB & S3", detail: "Provisioned via CDK", tag: "Data", column: 2 },
      ],
      edges: [
        { from: "apps", to: "api", label: "GraphQL / Real-time" },
        { from: "api", to: "ai" },
        { from: "api", to: "store" },
      ],
    },
    keyDecisions: [
      "Modeled multi-tenancy across serverless AppSync, Lambda, DynamoDB, and S3 infrastructure managed with AWS CDK",
      "Used real-time order tracking alongside AI-powered recommendations",
    ],
    stack: [
      "Next.js",
      "Node.js",
      "TypeScript",
      "AWS Lambda",
      "AWS AppSync",
      "DynamoDB",
      "S3",
      "AWS CDK",
      "GitHub Actions",
    ],
  },
  {
    slug: "streameg-live-video-platform",
    title: "Streameg live video streaming platform",
    organization: "QrioMatrix",
    summary:
      "Live video streaming platform for event organizers engineered around serverless AWS Media Services for availability and low latency.",
    architectureTags: ["Frontend", "Media", "API"],
    mapPosition: [1.9, 1.7, -5.0],
    problem:
      "Event organizers needed a live video streaming platform focused on availability and low latency.",
    role: "Led design and development, drove adoption of serverless infrastructure with AWS Media Services, and oversaw full-stack development.",
    whatIBuilt: [
      "Architected serverless live video delivery with AWS Media Services",
      "Oversaw full-stack engineering with React, MUI, and Node.js/TypeScript",
    ],
    architecture: {
      nodes: [
        { id: "client", label: "React + MUI", detail: "Organizer & viewer UI", tag: "Frontend", column: 0 },
        { id: "backend", label: "Node.js / TypeScript", detail: "Control plane API", tag: "API", column: 1 },
        { id: "media", label: "AWS Media Services", detail: "Low-latency serverless streaming", tag: "Media", column: 2 },
      ],
      edges: [
        { from: "client", to: "backend" },
        { from: "backend", to: "media" },
      ],
    },
    keyDecisions: [
      "Adopted serverless infrastructure with AWS Media Services to target availability and low latency for live events",
    ],
    stack: ["React", "MUI", "Node.js", "TypeScript", "AWS Media Services"],
  },
];

export const earlierWork: EarlierWorkItem[] = [
  {
    title: "Rain Bird irrigation interface",
    summary: "Watering management over OPC UA.",
    tags: ["OPC UA"],
  },
  {
    title: "Access control integration (Malaysia)",
    summary:
      "Client connecting an Entrypass EP1 server with the AccessCard app in iViva Cloud, using sockets and Firebird SQL, including on-site implementation.",
    tags: ["iViva Cloud", "Sockets", "Firebird SQL"],
  },
  {
    title: "OPC UA DA subsystem interface",
    summary: "OPC UA client supporting multiple profiles and features.",
    tags: ["OPC UA"],
  },
  {
    title: "Ancient script to Sinhala translator",
    summary:
      "Research software for Brahmi, Pali and Sanskrit writings using EmguCV, neural-network OCR and C#.",
    tags: ["C#", "EmguCV", "OCR"],
  },
  {
    title: "U Build",
    summary:
      "Construction project management system (web and Android), third-year project, PHP and MySQL.",
    tags: ["PHP", "MySQL", "Android"],
  },
  {
    title: "Robotics",
    summary:
      "Line-following, object-carrying Arduino robot for the SAITM Robotics Challenge 2015.",
    tags: ["Arduino"],
  },
];
