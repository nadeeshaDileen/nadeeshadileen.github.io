export interface WritingPost {
  title: string;
  url: string;
  publishedAt?: string;
  excerpt?: string;
  categories?: string[];
  partNumber?: number;
}

export const writingSeries = {
  title: "Building an AI assistant on AWS",
  subtitle: "A step-by-step series about a fictional airport taxi company in Sri Lanka.",
  mediumProfileUrl: "https://medium.com/@nadeeshadileen",
  feedUrl: "https://medium.com/feed/@nadeeshadileen",
};

export const fallbackPosts: WritingPost[] = [
  {
    partNumber: 1,
    title: "Your first Amazon Bedrock call from Node.js",
    url: "https://medium.com/@nadeeshadileen/your-first-amazon-bedrock-call-from-node-js-be0744ac89e5",
    categories: ["aws", "amazon-bedrock", "nodejs", "typescript"],
  },
  {
    partNumber: 2,
    title: "Teaching the assistant to remember a booking",
    url: "https://medium.com/@nadeeshadileen/teaching-the-assistant-to-remember-a-booking-211c3198938b",
    categories: ["aws", "amazon-bedrock", "typescript"],
  },
  {
    partNumber: 3,
    title: "Letting the model check fares and flights",
    url: "https://medium.com/@nadeeshadileen/letting-the-model-check-fares-and-flights-ad1ce1881e71",
    categories: ["aws", "amazon-bedrock", "ai-agent", "typescript"],
  },
  {
    partNumber: 4,
    title: "Answering from the company’s own policies",
    url: "https://medium.com/@nadeeshadileen/answering-from-the-companys-own-policies-fc23a51cfaf0",
    categories: ["aws", "amazon-bedrock", "knowledge-bases"],
  },
  {
    partNumber: 5,
    title: "Saying no: guardrails for a taxi assistant",
    url: "https://medium.com/@nadeeshadileen/saying-no-guardrails-for-a-taxi-assistant-336154b3de55",
    categories: ["aws", "amazon-bedrock", "guardrails"],
  },
  {
    partNumber: 6,
    title: "Building a complete agent loop",
    url: "https://medium.com/@nadeeshadileen/building-a-complete-agent-loop-34bb32e51be7",
    categories: ["aws", "amazon-bedrock", "ai-agent"],
  },
  {
    partNumber: 7,
    title: "Building the same agent with Strands Agents for airport taxi transfers",
    url: "https://medium.com/@nadeeshadileen/building-the-same-agent-with-strands-agents-for-airport-taxi-transfers-ae6d14be8703",
    categories: ["aws", "amazon-bedrock", "ai-agent", "typescript"],
  },
];
