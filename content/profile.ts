export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface Profile {
  name: string;
  shortName: string;
  /** Alternate spellings/transliterations of the name, for SEO and entity disambiguation. */
  alternateNames: string[];
  title: string;
  location: string;
  hometown: string;
  email: string;
  siteUrl: string;
  headline: string;
  /** Overview paragraphs, rendered as separate <p> elements on the homepage. */
  about: string[];
  languages: string[];
  interests: string[];
  links: SocialLink[];
}

export const profile: Profile = {
  name: "Nadeesha Nawagaththegama",
  shortName: "Nadeesha",
  alternateNames: ["Nadeesha Navagaththegama", "Nadeesha Nawagattegama"],
  title: "Senior Full-Stack Engineer | AWS Serverless",
  location: "Sri Lanka",
  hometown: "Colombo",
  email: "nadeeshadileen@gmail.com",
  siteUrl: "https://nadeeshadileen.github.io",
  headline: "I design and build SaaS platforms on React, Next.js and AWS serverless.",
  about: [
    "Senior Full-Stack Engineer with 10+ years of professional software development experience, specializing in building SaaS platforms and production-ready applications. Experienced in developing modern frontend applications using React, Next.js and TypeScript, alongside scalable backend systems and serverless AWS architectures using Lambda, AppSync, DynamoDB and other cloud services.",
    "Currently working as a Technical Lead at QrioMatrix, combining hands-on engineering with technical leadership, solution design and end-to-end product delivery. My experience spans video streaming, healthcare, restaurant management and enterprise applications, with a strong focus on building reliable, maintainable and cost-effective software solutions.",
  ],
  languages: ["English", "Sinhala"],
  interests: ["Travelling", "Reading"],
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nadeeshadileen",
      handle: "in/nadeeshadileen",
    },
    {
      label: "GitHub",
      href: "https://github.com/nadeeshaDileen",
      handle: "@nadeeshaDileen",
    },
    {
      label: "Medium",
      href: "https://medium.com/@nadeeshadileen",
      handle: "@nadeeshadileen",
    },
    {
      label: "Upwork",
      href: "https://www.upwork.com/freelancers/~01d1ae869910209aa9",
      handle: "Freelance profile",
    },
    {
      label: "Bluesky",
      href: "https://bsky.app/profile/nadeeshadileen.bsky.social",
      handle: "@nadeeshadileen.bsky.social",
    },
  ],
};
