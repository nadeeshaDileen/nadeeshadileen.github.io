import {
  siAuth0,
  siCss,
  siDotnet,
  siExpress,
  siGithubactions,
  siGraphql,
  siHtml5,
  siJavascript,
  siJira,
  siMqtt,
  siMui,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siSap,
  siShadcnui,
  siStorybook,
  siStripe,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

export type SkillIcon =
  | { kind: "svg"; path: string; color: string; onDark: boolean }
  | { kind: "image"; src: string };

// Keyed by the exact skill label in content/skills.ts. Skills without an
// entry (concepts, internal tools) render as text-only pills.
const svgIcons: Record<string, SimpleIcon> = {
  React: siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  MUI: siMui,
  "Tailwind CSS": siTailwindcss,
  shadcn: siShadcnui,
  Storybook: siStorybook,
  HTML: siHtml5,
  CSS: siCss,
  "GitHub Actions": siGithubactions,
  "Node.js": siNodedotjs,
  Express: siExpress,
  NestJS: siNestjs,
  GraphQL: siGraphql,
  "C#/.NET": siDotnet,
  Python: siPython,
  Java: siOpenjdk,
  PHP: siPhp,
  "SAP ABAP": siSap,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  Stripe: siStripe,
  Auth0: siAuth0,
  MQTT: siMqtt,
  Jira: siJira,
};

// Official AWS Architecture Icons (from the `diagrams` asset set), 64x64 PNG.
const awsIcon = (name: string): SkillIcon => ({
  kind: "image",
  src: `/icons/aws/${name}.png`,
});

const imageIcons: Record<string, SkillIcon> = {
  "AWS Lambda": awsIcon("lambda"),
  AppSync: awsIcon("appsync"),
  "Media Services": awsIcon("media-services"),
  CDK: awsIcon("cdk"),
  DynamoDB: awsIcon("dynamodb"),
  S3: awsIcon("s3"),
  EventBridge: awsIcon("eventbridge"),
  SQS: awsIcon("sqs"),
  SNS: awsIcon("sns"),
  "API Gateway": awsIcon("api-gateway"),
};

function isLight(hex: string): boolean {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 180;
}

export function getSkillIcon(label: string): SkillIcon | undefined {
  const svg = svgIcons[label];
  if (svg) {
    return {
      kind: "svg",
      path: svg.path,
      color: `#${svg.hex}`,
      // Very light brand colors (JavaScript yellow, React cyan) vanish on the
      // light pill, so they get a dark chip behind them.
      onDark: isLight(svg.hex),
    };
  }
  return imageIcons[label];
}
