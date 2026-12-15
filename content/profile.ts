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
  title: "Technical Lead | Full-Stack Cloud Architect",
  location: "Sri Lanka",
  hometown: "Anuradhapura",
  email: "nadeeshadileen@gmail.com",
  siteUrl: "https://nadeeshadileen.github.io",
  headline: "I design and build SaaS and AI-native platforms on AWS serverless.",
  about:
    "Technical Lead and Full-Stack Cloud Architect with 8+ years of experience. I work across the whole lifecycle, from responsive React and Next.js front ends to serverless AWS backends, API integrations and CI/CD pipelines. I have led teams delivering video streaming and restaurant management platforms, and worked on healthcare systems.",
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
