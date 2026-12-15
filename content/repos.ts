export interface PublicRepo {
  name: string;
  url: string;
  language?: string;
  summary: string;
  tags: string[];
  isExample?: boolean;
}

/**
 * Public GitHub repositories to showcase.
 * Currently displays `airport-ride-ai` as an example layout (companion code
 * for the "Building an AI assistant on AWS" Medium series). Add or replace entries here.
 */
export const publicRepos: PublicRepo[] = [
  {
    name: "airport-ride-ai",
    url: "https://github.com/nadeeshaDileen/airport-ride-ai",
    language: "TypeScript",
    summary:
      "Companion TypeScript repository for the Medium series: step-by-step Amazon Bedrock assistant for Palmway Transfers using Converse API, tool use, Knowledge Bases (S3 Vectors), Guardrails, and Strands Agents SDK.",
    tags: ["TypeScript", "Node.js", "Amazon Bedrock", "Strands Agents", "S3 Vectors"],
    isExample: true,
  },
];
