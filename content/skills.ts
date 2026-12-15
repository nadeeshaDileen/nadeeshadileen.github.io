export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Front end",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "micro-frontends",
      "MUI",
      "Tailwind CSS",
      "shadcn",
      "Storybook",
      "HTML",
      "CSS",
      "Ajax",
    ],
  },
  {
    category: "Cloud and DevOps",
    items: [
      "AWS Lambda",
      "AppSync",
      "Media Services",
      "CDK",
      "DynamoDB",
      "S3",
      "EventBridge",
      "SQS",
      "SNS",
      "API Gateway",
      "serverless",
      "IaC",
      "CI/CD",
      "GitHub Actions",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express",
      "NestJS",
      "GraphQL",
      "REST",
      "C#/.NET",
      "ASP.NET MVC 5",
      "Python",
      "Java",
      "PHP",
      "SAP ABAP",
      "IFS",
      "iViva",
    ],
  },
  {
    category: "Data",
    items: [
      "DynamoDB",
      "PostgreSQL",
      "MySQL",
      "MSSQL",
      "Oracle PL/SQL",
      "Firebird",
      "Entity Framework",
      "ADO.NET",
      "LINQ",
    ],
  },
  {
    category: "Integrations and protocols",
    items: ["Stripe", "Auth0", "Axinom DRM", "OPC UA", "MQTT", "socket programming"],
  },
  {
    category: "Ways of working",
    items: ["Agile", "Jira"],
  },
];
