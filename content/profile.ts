export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface Profile {
  name: string;
  shortName: string;
  title: string;
  location: string;
  hometown: string;
  email: string;
  siteUrl: string;
  headline: string;
  about: string;
  languages: string[];
  interests: string[];
  links: SocialLink[];
}

export const profile: Profile = {
  name: "Nadeesha Nawagaththegama",
  shortName: "Nadeesha",
  title: "Senior Full-Stack Engineer | AWS Serverless",
  location: "Sri Lanka",
  hometown: "Colombo",
  email: "nadeeshadileen@gmail.com",
  siteUrl: "https://nadeeshadileen.github.io",
  headline: "I design and build SaaS platforms on React, Next.js and AWS serverless.",
  about:
    "Senior full-stack engineer with 10+ years in software, the last four building SaaS platforms end to end on React and Next.js front ends and serverless AWS backends (Lambda, AppSync, DynamoDB, Media Services), with API integrations and CI/CD pipelines throughout. I currently lead a small engineering team as Technical Lead at QrioMatrix, while still building the systems myself. I've shipped video streaming, restaurant management, and healthcare platforms.",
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
