"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import styles from "./Experience.module.css";

type Entry = {
  org: string;
  title: string;
  meta?: string;
  location?: string;
  dates: string | { since: string };
  logo: string;
  summary: string;
  detail: string[];
};

type Role = Entry & { clientEngagement?: Entry };

const roles: Role[] = [
  {
    org: "Unkommon.ai",
    title: "Founder & Cloud/AI Engineer",
    meta: "Full-time",
    location: "Stamford, Connecticut, United States",
    dates: { since: "2026-01" },
    logo: "/badges/unkommon.png",
    summary: "Founded Unkommon, a technology studio focused on AI applications, business automation and custom software. I lead business development and technical delivery, working directly with clients from initial requirements through implementation.",
    detail: [
      "Develop AI applications, intelligent assistants and automated workflows, with cloud infrastructure and integrations to support them.",
      "Provide custom software development, modern websites, internal tools and customer portals based on each project’s requirements.",
      "Currently delivering a paid Shopify website engagement, including development, integrations and ongoing technical coordination.",
      "Define project scope, prepare proposals and manage client communication and delivery.",
      "Built Unkommon’s own cloud-native AI platform using Python and AWS, with infrastructure as code and automated testing through GitHub Actions.",
    ],
    clientEngagement: {
      org: "ISA GRUTMAN",
      title: "Technical Solutions Engineer",
      meta: "Contract",
      location: "Miami, Florida, United States · Remote",
      dates: { since: "2026-09" },
      logo: "/badges/isa-grutman.png",
      summary: "Providing cloud migration, IT administration, and web development services for Isa Grutman through my consultancy, Unkommon.",
      detail: [
        "Leading a Microsoft 365 to Google Workspace migration, including email, contacts, calendars, and tasks.",
        "Configuring Google Workspace accounts, licenses, and email aliases to support the transition between platforms.",
        "Troubleshooting migration errors, reviewing import logs, and managing incremental data imports ahead of the email cutover.",
        "Customizing Shopify theme code and CSS to build reusable page templates, refine navigation, and improve responsive layouts.",
        "Developing and reviewing storefront changes in an unpublished theme before release.",
        "Coordinating technical requirements with business stakeholders and external creative and marketing teams.",
        "Documenting configurations, implementation decisions, and validation steps to support ongoing maintenance and handoff.",
      ],
    },
  },
  {
    org: "Funktasy",
    title: "Technology & Automation Lead",
    meta: "Remote",
    dates: "Aug–Nov 2026",
    logo: "/badges/funktasy.png",
    summary: "I automated release handoffs on AWS, ClickUp workflows, and AI content production.",
    detail: [
      "Worked on ClickUp workflow automation to replace slow manual processes",
      "Built event-driven release workflow automations on AWS with Terraform, Lambda, and EventBridge to streamline handoffs across teams",
      "Built Python AI content automation tools for the social media team using multi-agent workflows, LLMs through MCP, and source data from Apify",
    ],
  },
  {
    org: "Extern",
    title: "AI Agent Engineering Extern",
    meta: "Wayfair · Remote",
    dates: "Jul–Sep 2026",
    logo: "/badges/extern.png",
    summary: "I built AI agents to analyze the rug market for Wayfair.",
    detail: [
      "Built AI business-intelligence agents in n8n (self-hosted on Docker) that turned market and product data into decision-ready reports for Wayfair's rugs category",
      "Orchestrated multiple LLM providers (Google Gemini, Mistral, OpenRouter, Hugging Face) with prompt engineering and multi-step reasoning for classification, normalization, and analysis",
      "Engineered data pipelines that pulled product data from multiple retailers through APIs and web scraping, normalized it into clean JSON, and assembled it into styled HTML reports",
    ],
  },
];

const organizations = roles.flatMap(({ org, clientEngagement }) =>
  clientEngagement ? [org, clientEngagement.org] : [org]
);

function formatDuration(totalMonths: number) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts = [];
  if (years) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (months) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  return parts.join(" ");
}

function OngoingDates({ since }: { since: string }) {
  // Count both the starting month and the current month on this static page.
  const [months, setMonths] = useState<number | null>(null);
  useEffect(() => {
    const [year, month] = since.split("-").map(Number);
    const now = new Date();
    setMonths((now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month) + 1);
  }, [since]);

  const start = new Date(since).toLocaleDateString("en-US", {
    month: "short", year: "numeric", timeZone: "UTC",
  });
  return (
    <>
      <time dateTime={since}>{start}</time> - Present
      {months !== null && months > 0 && (
        <span className={styles.duration}>{formatDuration(months)}</span>
      )}
    </>
  );
}

function TimelineEntry({
  entry,
  clientOf,
  open,
  onToggle,
}: {
  entry: Entry;
  clientOf?: string;
  open: boolean;
  onToggle: (org: string) => void;
}) {
  const id = "work-" + entry.org.toLowerCase().replaceAll(" ", "-");
  const Heading = clientOf ? "h4" : "h3";

  return (
    <div className={clientOf ? styles.client : styles.role}>
      <div className={styles.header}>
        <span className={styles.dates}>
          {typeof entry.dates === "string" ? entry.dates : <OngoingDates since={entry.dates.since} />}
        </span>
        {clientOf ? (
          <span className={styles.branch} aria-hidden />
        ) : (
          <span className={styles.logo}>
            <Image src={entry.logo} alt="" width={144} height={144} sizes="56px" />
          </span>
        )}
        <div className={styles.copy}>
          {clientOf && (
            <p className={styles.eyebrow}>
              Client engagement<span className="sr-only"> via {clientOf}</span>
            </p>
          )}
          <Heading>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={id}
              onClick={() => onToggle(entry.org)}
              className={styles.toggle}
            >
              {clientOf ? (
                <Image
                  src={entry.logo}
                  alt={entry.org}
                  width={1200}
                  height={99}
                  sizes="192px"
                  className={styles.wordmark}
                />
              ) : entry.org}
              <span className={styles.icon} aria-hidden />
            </button>
          </Heading>
          <p className={styles.title}>
            {entry.title}
            {entry.meta && <span>{entry.meta}</span>}
          </p>
          {entry.location && <p className={styles.location}>{entry.location}</p>}
        </div>
        <p className={styles.summary}>{entry.summary}</p>
      </div>
      <div className={styles.details} id={id} aria-hidden={!open}>
        <div>
          <ul>
            {entry.detail.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const [expanded, setExpanded] = useState<string[]>([]);
  const allOpen = expanded.length === organizations.length;

  function toggle(org: string) {
    setExpanded((current) => current.includes(org)
      ? current.filter((name) => name !== org)
      : [...current, org]
    );
  }

  return (
    <section id="experience" aria-label="Experience" className="scroll-mt-20 pb-20 pt-12 lg:pt-14">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className={styles.heading}>
          <SectionHeading title="Experience" />
          <button
            type="button"
            className={styles.expandAll}
            onClick={() => setExpanded(allOpen ? [] : organizations)}
          >
            <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d={allOpen ? "m4 2 4 4 4-4M4 14l4-4 4 4" : "m4 6 4-4 4 4M4 10l4 4 4-4"} />
            </svg>
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>
        <ol className={styles.timeline}>
          {roles.map((role) => (
            <li key={role.org}>
              <TimelineEntry entry={role} open={expanded.includes(role.org)} onToggle={toggle} />
              {role.clientEngagement && (
                <TimelineEntry
                  entry={role.clientEngagement}
                  clientOf={role.org}
                  open={expanded.includes(role.clientEngagement.org)}
                  onToggle={toggle}
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
