export interface ExperienceItem {
  role: string;
  organization: string;
  location?: string;
  period: string;
  highlights: string[];
  url?: string;
  logo?: string;
}

export interface EducationItem {
  qualification: string;
  institution: string;
  date?: string;
  url?: string;
  logo?: string;
}

export interface CertificationItem {
  title: string;
  provider?: string;
}

export const workExperience: ExperienceItem[] = [
  {
    role: "Technical Lead",
    organization: "QrioMatrix Technologies",
    url: "https://qriomatrix.com/",
    logo: "/logos/qriomatrix.png",
    location: "Colombo",
    period: "Sep 2025 – Present",
    highlights: [
      "Direct the full SDLC for platforms, managing delivery of business-critical milestones in Jira",
      "Architected and deployed serverless video streaming backends with AWS MediaLive, MediaPackage, MediaConvert and CDK",
      "Engineered multi-tenant SaaS with Next.js, Node.js/TypeScript, AppSync and DynamoDB",
      "Managed multi-role access control and payment flows with Stripe and Axinom DRM",
      "Built CI/CD pipelines in GitHub Actions for feature branching, artifacts and security compliance",
    ],
  },
  {
    role: "Associate Technical Lead",
    organization: "QrioMatrix",
    url: "https://qriomatrix.com/",
    logo: "/logos/qriomatrix.png",
    period: "Jul 2023 – Sep 2025",
    highlights: [
      "Led design and architecture for QR-based restaurant management systems and managed the team",
      "Wrote technical documentation and managed repository governance",
    ],
  },
  {
    role: "Senior Software Engineer",
    organization: "QrioMatrix",
    url: "https://qriomatrix.com/",
    logo: "/logos/qriomatrix.png",
    period: "Feb 2022 – Jul 2023",
    highlights: [
      "Built REST and GraphQL services and event-driven systems with Lambda, API Gateway, SQS and SNS",
    ],
  },
  {
    role: "Software Engineer",
    organization: "IFS R&D International",
    url: "https://www.ifs.com/en",
    logo: "/logos/ifs.png",
    location: "Colombo",
    period: "Jul 2019 – Jan 2022",
    highlights: [
      "Full-stack development of IFS Applications 8, 9 and 10 (IEE, Centura, Aurena), PL/SQL, Report Designer and configuration",
    ],
  },
  {
    role: "Software Engineer",
    organization: "Eutech Cybernetics",
    url: "https://sg.linkedin.com/company/eutech-cybernetic",
    location: "Colombo",
    period: "Jul 2017 – Jul 2019",
    highlights: [
      "OPC UA integrations for building management, with real-time monitoring and control",
      "Access control and irrigation system integrations",
    ],
  },
  {
    role: "Software Engineer Intern",
    organization: "Empite Solutions",
    url: "https://www.empite.com/",
    logo: "/logos/empite.png",
    location: "Colombo",
    period: "Aug – Dec 2016",
    highlights: [
      ".NET 4.0/4.5 and Core 1.1, ASP.NET MVC 5, Entity Framework, LINQ, MSSQL, jQuery",
    ],
  },
];

export const lecturingExperience: ExperienceItem[] = [
  {
    role: "Visiting Lecturer",
    organization: "University of Vocational Technology",
    url: "https://uca.ac.lk/",
    logo: "/logos/uca.png",
    period: "Jan – Jul 2018",
    highlights: [
      "Data Communication and Computer Networking Systems 02, Electronic Technology programme",
    ],
  },
];

export const education: EducationItem[] = [
  {
    qualification: "B.Sc. in Computer Science and Technology (Special)",
    institution: "Uva Wellassa University",
    url: "https://www.uwu.ac.lk/",
    logo: "/logos/uwu.jpg",
    date: "January 2017",
  },
  {
    qualification: "G.C.E. Advanced Level (Biological Sciences) and Ordinary Level",
    institution: "Anuradhapura Central College",
    url: "https://anucentralcollege.com/",
    logo: "/logos/anucc.png",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Diploma in Computerized Accounting",
    provider: "ESoft Metro Campus",
  },
  {
    title: "SAP ABAP Programming",
    provider: "ISM APAC",
  },
  {
    title: "CISI Level 2 Award in Fundamentals of Financial Services",
  },
  {
    title: "Spoken English (Speech and Listening) and Essential Soft Skills for Workplace Success",
    provider: "Open University of Sri Lanka",
  },
  {
    title: "BCS Bronze Award for E-Type",
  },
];
