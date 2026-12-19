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
  /** e.g. "Company project", "Client project", "Product" */
  category?: string;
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
  /** Verified outcomes only. Leave empty if there are no real numbers. */
  results?: string[];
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
  /** Demo videos in /public. Titles show only in the popup; alt is for accessibility. */
  demoVideos?: {
    title: string;
    src: string;
    alt: string;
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
    category: "Company project",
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
    slug: "colombo-airport-taxi",
    title: "Colombo Airport Taxi booking platform",
    organization: "Falcky",
    category: "Client project",
    status: "Live",
    links: [{ label: "Visit colomboairporttaxi.com", href: "https://colomboairporttaxi.com" }],
    summary:
      "An online booking platform for an airport transfer business in Sri Lanka: customers get a fixed quote, book and pay on the website, and staff run vehicles, pricing, trips and reports from an admin panel.",
    architectureTags: ["Frontend", "API", "Data", "Events"],
    mapPosition: [0.5, 1.6, -6.0],
    problem:
      "Airport transfers need a price known before the trip, a vehicle that fits the passengers and luggage, and a simple way to pay online. The business also needed to stop managing bookings by hand and to be found by travellers searching for airport routes.",
    results: [
      "32 confirmed and paid bookings processed through the platform since July 2026",
      "5 vehicles managed through the admin panel, each with its own price rules",
    ],
    role: "Sole engineer. Designed and built the customer website, the admin panel, the serverless backend and the infrastructure, and delivered the project for the client end to end.",
    whatIBuilt: [
      "Built a serverless AWS backend with a GraphQL API, Cognito authentication and one group of Lambda functions per domain, all defined in AWS CDK",
      "Designed a DynamoDB single-table model with five secondary indexes, plus a second table of running totals kept up to date from the table's change stream",
      "Built the pricing engine: admins draw areas on a map and set per-vehicle prices for each area-to-area route, and the quote search filters vehicles by passengers, luggage and distance",
      "Built the booking flow on a Next.js 16 website with address search, a route map, one-way, return and hourly trips, online payment and PDF receipts",
      "Integrated Stripe payment intents with a signed webhook that updates payment and trip status, and added PayPal checkout on the website",
      "Sent booking emails to passengers and staff from the table's change stream through SES",
      "Built the admin panel in Next.js with dashboard charts, user and role management, vehicle photo upload, map-based area drawing, and trip list and calendar views",
      "Published airport-to-destination, route and blog pages with a sitemap for search traffic, and showed Google reviews on the home page, refreshed daily by a scheduled job",
      "Set up four environments (DEV, SQA, UAT and PRD) with deploy scripts, per-environment secrets sync, and Google sign-in through Cognito",
    ],
    gallery: [
      {
        src: "/projects/colombo-airport-taxi-booking.webp",
        alt: "Colombo Airport Taxi booking screen with a four-step progress bar, trip type tabs, pickup and drop-off, a route map with distance and estimated duration, and vehicle cards with one-way and return prices",
        caption: "Booking: route map with distance and duration, then vehicles filtered for the trip with one-way and return prices",
        width: 1440,
        height: 1490,
      },
      {
        src: "/projects/colombo-airport-taxi-route.webp",
        alt: "Colombo Airport Taxi route page for Colombo Airport to Kandy, showing the route map, pickup and drop-off, a starting price and the start of a search-friendly travel article",
        caption: "Route page: map, starting price and a written guide for each airport destination, built for search traffic",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/colombo-airport-taxi-admin-trips.webp",
        alt: "Colombo Airport Taxi admin panel Trip Management page with search, status, payment and direction filters and a table of trips with route, distance, status, payment and amount",
        caption: "Admin panel: trip management with search, filters, route and distance, payment status and a calendar view",
        width: 1023,
        height: 557,
      },
      {
        src: "/projects/colombo-airport-taxi-admin-vehicles.webp",
        alt: "Colombo Airport Taxi admin panel Vehicle Management page listing five vehicles with photos, type, passenger and luggage capacity, pricing and status",
        caption: "Admin panel: fleet management with photos, capacity, per-kilometre and fixed pricing, and status",
        width: 1023,
        height: 557,
      },
      {
        src: "/projects/colombo-airport-taxi-admin-geo-areas.webp",
        alt: "Colombo Airport Taxi admin panel Geo Area Management page with an interactive Google map showing service areas drawn as blue polygons around Colombo",
        caption: "Admin panel: service areas drawn on an interactive map, the base for area-to-area pricing rules",
        width: 1023,
        height: 557,
      },
      {
        src: "/projects/colombo-airport-taxi-reviews.webp",
        alt: "Colombo Airport Taxi home page section showing a 5.0 Google rating from 83 reviews and three recent review cards",
        caption: "Google reviews on the home page, cached and refreshed daily by a scheduled job",
        width: 1440,
        height: 860,
      },
    ],
    architectureDiagrams: [
      {
        title: "Full application architecture",
        svg: "/projects/colombo-airport-taxi-architecture.svg",
        png: "/projects/colombo-airport-taxi-architecture.png",
        alt: "Colombo Airport Taxi layered architecture: visitors, passengers and admins use a Next.js customer website and admin panel, which call an AppSync GraphQL API with Cognito authentication, domain Lambda functions, a DynamoDB single table with stream consumers, an aggregation table, SES email and a Stripe webhook.",
        width: 1700,
        height: 1130,
      },
      {
        title: "AWS infrastructure",
        svg: "/projects/colombo-airport-taxi-aws.svg",
        png: "/projects/colombo-airport-taxi-aws.png",
        alt: "Colombo Airport Taxi serverless architecture on AWS: customer website and admin panel call AppSync with Cognito sign-in, domain Lambda functions read and write a DynamoDB single table, a change stream feeds consumer Lambdas that send SES emails and update an aggregation table, an API Gateway webhook receives Stripe results, EventBridge refreshes Google reviews daily, and AWS CDK provisions four environments.",
        width: 2760,
        height: 1454,
      },
    ],
    keyDecisions: [
      "Serverless on AWS with CDK: the business pays only for what it uses and there are no servers to run, at the cost of cold starts and some AWS lock-in",
      "One typed GraphQL API for both the website and the admin panel, with Cognito roles (user, admin, super admin), so access rules are defined in one place",
      "Prices come from admin-defined area-to-area rules instead of live distance pricing, so the client controls every route price. The trade-off is that every route needs a rule",
      "A DynamoDB single table with indexes for the main lookups (by user, vehicle, status, driver and payment), chosen for fast reads at low cost. The trade-off is that access patterns must be planned up front",
      "Dashboard totals are pre-computed from the change stream, so the admin dashboard stays fast as the number of trips grows, at the cost of an extra table to keep correct",
      "Booking emails are triggered by the change stream, so every change to a trip sends the right email regardless of which app made it",
      "Google reviews are cached and refreshed once a day, so the home page never waits on Google and shows only real reviews",
      "Route, destination and blog pages live in data files, so the site generates search-friendly pages without a CMS. The trade-off is that content changes need a deploy",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "AWS Amplify",
      "AWS AppSync",
      "GraphQL",
      "AWS Lambda",
      "DynamoDB",
      "Amazon Cognito",
      "Amazon S3",
      "Amazon SES",
      "EventBridge",
      "API Gateway",
      "Stripe",
      "PayPal",
      "Google Maps",
      "AWS CDK",
    ],
  },
  {
    slug: "healthcare-platform-modernization",
    title: "Healthcare platform modernization",
    organization: "QrioMatrix",
    category: "Company project",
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
    category: "Company project",
    summary:
      "A live-music streaming and ticketing platform where artists run paid live events and fans buy tickets, watch DRM-protected live and on-demand streams, chat in real time and subscribe to their favourite artists, with artist payouts through Stripe Connect.",
    screenshot: "/projects/musicbuff-home.webp",
    architectureTags: ["Media", "API", "Events", "Frontend", "Data"],
    mapPosition: [3.8, 2.0, -7.2],
    problem:
      "Independent artists need a way to sell tickets to live performances and get paid, while fans want to watch in good quality, chat with the crowd and keep supporting the artists they follow. Musicbuff combines ticketing, protected streaming, recordings, subscriptions and payouts in one platform.",
    role: "Led the full software development lifecycle (SDLC): designed the serverless architecture, built the backend, the fan site and the artist console, and set up infrastructure as code and CI/CD.",
    whatIBuilt: [
      "Designed the platform as three parts: a serverless AWS backend, a fan-facing Next.js 15 site and an artist and admin console, plus reusable CI/CD workflow templates shared across the repositories",
      "Built the live streaming pipeline with MediaLive, MediaPackage V2, MediaTailor and CloudFront, with Axinom DRM keys delivered through SPEKE, and resources provisioned automatically ahead of each scheduled event",
      "Built the on-demand recording flow: live streams are harvested and encrypted for DRM-protected playback after the event",
      "Built ticket purchase with Stripe embedded checkout, with payments confirmed by signed webhooks that create transactions, purchases and artist wallet balances",
      "Implemented monthly and yearly artist subscriptions on Stripe, plus a tip jar, with webhook-driven status updates for renewals, failed payments and cancellations",
      "Integrated Stripe Connect so artists onboard from the admin console, view revenue and receive payouts, including a scheduled weekly payout job",
      "Implemented the GraphQL API on AppSync with Lambda resolvers on a DynamoDB single-table design, and Cognito sign-up with custom branded emails and phone verification",
      "Built real-time features: group chat for live events and direct chat with artists over API Gateway WebSocket, and push notifications through SQS FIFO and AppSync subscriptions",
      "Added discovery with recommendations, global search and weekly trending, and an artist follow system with event reminders sent before each show",
      "Built both Next.js 15 apps as static exports hosted on S3 and CloudFront, using Redux Toolkit, TanStack Query and Amplify v6, with Cypress end-to-end tests for the fan site",
      "Provisioned everything with AWS CDK across DEV, SQA, UAT and production environments, with GitHub Actions pipelines promoting changes from feature branches to main, uat and prd",
    ],
    gallery: [
      {
        src: "/projects/musicbuff-home.webp",
        alt: "Musicbuff fan site home page showing a live event banner with ticket price and viewer count",
        caption: "Home page: live event spotlight with ticket price and live viewer count",
        width: 1023,
        height: 497,
      },
      {
        src: "/projects/musicbuff-channels.webp",
        alt: "Musicbuff recommended channels grid showing live and upcoming artist streams",
        caption: "Discovery: recommended channels grid driven by the recommendation and search API",
        width: 1023,
        height: 502,
      },
      {
        src: "/projects/musicbuff-live-watch.webp",
        alt: "Musicbuff live watch page with the stream player and real-time stage chat",
        caption: "Live watch page: DRM-protected stream with real-time group chat alongside",
        width: 1024,
        height: 459,
      },
      {
        src: "/projects/musicbuff-genre.webp",
        alt: "Musicbuff genre listing page showing ticketed events with prices and watch buttons",
        caption: "Genre page: ticketed events with per-event pricing",
        width: 1024,
        height: 501,
      },
    ],
    demoVideos: [
      {
        title: "Fan site walkthrough",
        src: "/projects/musicbuff-fan-walkthrough.mp4",
        alt: "Video walkthrough of the Musicbuff fan site",
        width: 1000,
        height: 562,
      },
      {
        title: "Artist console",
        src: "/projects/musicbuff-artist-console.mp4",
        alt: "Video demo of the Musicbuff artist console",
        width: 1000,
        height: 562,
      },
    ],
    architectureDiagrams: [
      {
        title: "Full application architecture",
        svg: "/projects/musicbuff-architecture.svg",
        png: "/projects/musicbuff-architecture.png",
        alt: "Musicbuff layered architecture: fans and artists use a Next.js fan site and an artist console, which call an AppSync GraphQL API and a WebSocket chat API, backed by Lambda functions, a DynamoDB single table, Stripe payments and Connect payouts, and a live and on-demand media pipeline.",
        width: 1700,
        height: 1130,
      },
      {
        title: "AWS infrastructure",
        svg: "/projects/musicbuff-aws.svg",
        png: "/projects/musicbuff-aws.png",
        alt: "Musicbuff serverless architecture on AWS: static Next.js sites on S3 and CloudFront, AppSync and API Gateway HTTP and WebSocket APIs, Lambda functions, DynamoDB, Cognito, SQS FIFO and EventBridge for events, MediaLive, MediaPackage V2, MediaTailor and CloudFront for streaming with Axinom DRM, Stripe webhooks, and AWS CDK with GitHub Actions for delivery.",
        width: 3400,
        height: 1869,
      },
    ],
    keyDecisions: [
      "Serverless end to end on AWS with CDK, so each environment is one stack that can be created and torn down on demand, and the platform scales with ticket sales and audience size",
      "Live video on managed AWS Media Services with DRM: MediaLive and MediaPackage V2 for ingest and packaging, MediaTailor for ad insertion and Axinom keys over SPEKE, so paid streams cannot be freely copied",
      "Streaming resources are created shortly before each event by a scheduled job and cleaned up afterwards, so media services are only running when an event needs them",
      "One AppSync GraphQL API for both apps, with Lambda resolvers grouped by domain and a DynamoDB single table for fast reads at low cost",
      "Payments confirmed only by signed Stripe webhooks, so a purchase or subscription is never trusted from the browser alone",
      "Stripe Connect for artist payouts, with per-event wallets and a scheduled weekly job for subscription revenue",
      "Notifications and chat built on queues: SQS FIFO fan-out for notifications and SNS with SQS FIFO for chat, so delivery stays ordered and bursts are absorbed",
      "Static-export Next.js apps on S3 and CloudFront, giving fast page loads and low hosting cost, with Amplify v6 handling auth and GraphQL calls",
      "Reusable GitHub Actions workflow templates shared by every repository, with ephemeral per-branch stacks for checks and branch-based promotion from feature to main, uat and prd",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Redux Toolkit",
      "TanStack Query",
      "AWS Amplify",
      "AWS AppSync",
      "GraphQL",
      "AWS Lambda",
      "DynamoDB",
      "Amazon Cognito",
      "AWS MediaLive",
      "AWS MediaPackage V2",
      "AWS MediaTailor",
      "Amazon CloudFront",
      "Amazon S3",
      "Axinom DRM",
      "Stripe",
      "Stripe Connect",
      "EventBridge",
      "SQS FIFO",
      "API Gateway",
      "Cypress",
      "AWS CDK",
      "GitHub Actions",
    ],
  },
  {
    slug: "qr-flash-restaurant-management",
    title: "QR Flash restaurant management system",
    organization: "QrioMatrix",
    category: "Company project",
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
    category: "Company project",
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
