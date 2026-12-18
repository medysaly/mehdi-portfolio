"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const ease = [0.16, 1, 0.3, 1] as const;

type SkillGroup = {
  name: string;
  items: string[];
  /** Wide groups take the full row instead of half of it. */
  full?: boolean;
};

const skills: SkillGroup[] = [
  {
    name: "AWS",
    full: true,
    items: [
      "Lambda",
      "API Gateway",
      "DynamoDB",
      "S3",
      "EventBridge",
      "SNS",
      "CloudWatch",
      "ECR",
      "Secrets Manager",
      "WAF",
      "AWS Config",
      "Cost Anomaly Detection",
      "Bedrock",
      "IAM",
      "VPC",
    ],
  },
  {
    name: "AI",
    full: true,
    items: [
      "Amazon Bedrock",
      "Amazon SageMaker",
      "Hugging Face",
      "OpenRouter",
      "LLMs",
      "RAG",
      "prompt engineering",
    ],
  },
  {
    name: "Infrastructure as Code",
    items: ["Terraform", "AWS SAM", "CloudFormation"],
  },
  {
    name: "Containers & CI/CD",
    items: ["Docker", "GitHub Actions", "CI/CD pipelines"],
  },
  {
    name: "Security",
    items: [
      "IAM least-privilege",
      "WAF",
      "OIDC",
      "HMAC-verified webhooks",
      "Secrets Manager",
    ],
  },
  {
    name: "Languages & Tools",
    items: ["Python", "Bash", "Linux", "Git", "YAML", "JavaScript/TypeScript", "SQL"],
  },
];

// One bordered container subdivided by hairlines, not a grid of separate
// cards. That is the defining trait of the reference's grouped lists.
//
// The hairlines used to be a hand-written array indexed by position, which
// silently produced a broken grid the moment a group moved or a `full` flag
// changed. This walks the groups instead and works out each cell's row and
// column, so the borders stay correct whatever order the list is in.
function cellLayout(groups: SkillGroup[]) {
  const cells: { row: number; col: number; full: boolean }[] = [];
  let row = 0;
  let col = 0;

  for (const group of groups) {
    if (group.full) {
      if (col === 1) row += 1; // close a half-filled row first
      cells.push({ row, col: 0, full: true });
      row += 1;
      col = 0;
    } else {
      cells.push({ row, col, full: false });
      if (col === 1) {
        row += 1;
        col = 0;
      } else {
        col = 1;
      }
    }
  }

  const lastRow = cells.reduce((max, c) => Math.max(max, c.row), 0);

  return cells.map((c) => {
    const hasNeighbour = cells.some((o) => o.row === c.row && o.col === 1);
    return [
      c.full ? "sm:col-span-2" : "",
      c.row !== lastRow ? "border-b" : "",
      !c.full && c.col === 0 && hasNeighbour ? "sm:border-r" : "",
    ]
      .filter(Boolean)
      .join(" ");
  });
}

const cellBorders = cellLayout(skills);

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-10 lg:py-12">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading title="The short version" />

        <div className="mt-7 grid gap-8 md:grid-cols-2 lg:mt-8 lg:gap-12">
          {/* Portrait + bio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease }}
          >
            <div className="aspect-square w-full max-w-[300px] overflow-hidden rounded-2xl border border-line bg-paper-soft">
              <Image
                src="/mehdi-portrait.jpg"
                alt="Mehdi Salhi"
                width={1000}
                height={1000}
                sizes="300px"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-6 space-y-4 text-pretty font-body text-lead text-ink-soft">
              <p>
                I&apos;m Mehdi, a cloud and AI engineer who loves building
                things from scratch. There&apos;s nothing better than watching
                an idea turn into a working system, whether that&apos;s the
                infrastructure running on AWS or the AI agents and apps that
                live on top of it.
              </p>
              <p>
                Right now I&apos;m going deeper into AI engineering and agentic
                AI, building projects on AWS and having fun with hackathons
                along the way. Always open to chatting about new ideas and
                opportunities!
              </p>
            </div>
          </motion.div>

          {/* Tech I use */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1, ease }}
          >
            <p className="font-mono text-[14px] text-muted">tech I use</p>

            <div className="mt-3 grid overflow-hidden rounded-xl border border-line sm:grid-cols-2">
              {skills.map((group, i) => (
                <div
                  key={group.name}
                  className={`border-line-soft p-4 lg:px-5 ${cellBorders[i]}`}
                >
                  <h3 className="font-display text-[16px] font-semibold tracking-[-0.03em] text-ink">
                    {group.name}
                  </h3>

                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-paper-soft px-2.5 py-1 font-mono text-[12.5px] text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
