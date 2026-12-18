"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import SectionHeading from "./SectionHeading";
import styles from "./Projects.module.css";
import { ArrowUpRightIcon, GithubIcon } from "./icons";

/** Architecture panel shown for projects with no live site to screenshot. */
type Panel = {
  label: string;
  steps: string[];
  tags: string[];
};

type Project = {
  title: string;
  tagline: string;
  description: string;
  highlights: { topic: string; text: string }[];
  stack: string[];
  link?: string;
  github?: string;
  githubLabel?: string;
  badge?: string;
  /** Live screenshot. Projects without one fall back to `panel`. */
  image?: string;
  panel?: Panel;
};

// Copy follows the resume, with architecture detail filled in from each
// project's README.
const featured: Project[] = [
  {
    title: "CloudClimb",
    tagline: "AWS Track Lead for a containerized app with private PostgreSQL",
    description:
      "An ongoing team project deploying Memos on AWS with Terraform-managed networking, a private RDS PostgreSQL database, and scoped access to secrets and infrastructure.",
    highlights: [
      {
        topic: "Deployment",
        text: "Deployed Dockerized Memos on EC2 with private RDS PostgreSQL, Secrets Manager, and scoped IAM; troubleshot SSH connectivity and verified database persistence",
      },
      {
        topic: "Network",
        text: "Provisioned six subnets across two Availability Zones with Terraform, including route tables and security groups; documented the setup and reviewed peer pull requests",
      },
    ],
    stack: [
      "EC2",
      "RDS PostgreSQL",
      "Docker",
      "Terraform",
      "VPC",
      "Secrets Manager",
      "IAM",
    ],
    github: "https://github.com/CloudClimb/cloudclimb-projects/tree/main/project-01/aws",
    githubLabel: "Project repo",
    badge: "Ongoing",
    panel: {
      label: "private AWS application stack",
      steps: [
        "Dockerized Memos on EC2",
        "six subnets across two AZs",
        "private RDS PostgreSQL",
        "Secrets Manager + IAM",
      ],
      tags: ["Terraform", "VPC routing", "security groups", "peer review"],
    },
  },
  {
    title: "AWS Cost Watchdog",
    tagline: "A FinOps watchdog that found a $21/month zombie subscription on day one",
    description:
      "Serverless FinOps monitoring for AWS: daily cost digests, idle-resource detection, tag enforcement, and anomaly alerts, all running for under $2/month.",
    highlights: [
      {
        topic: "Alerts",
        text: "Automated daily cost and waste monitoring (spend digests, idle-resource detection, tag-compliance checks via AWS Config, and cost-anomaly detection) across four event-driven Python Lambdas on EventBridge Scheduler and SNS, pushing findings to Slack and Telegram in real time",
      },
      {
        topic: "Dashboard",
        text: "Persisted findings to DynamoDB and surfaced them in a React dashboard served through an API Gateway HTTP API and S3/CloudFront",
      },
      {
        topic: "Security",
        text: "Provisioned the whole stack as code with Terraform (remote S3 state, DynamoDB locking) and shipped it via GitHub Actions CI/CD using OIDC federation, with zero static AWS credentials",
      },
    ],
    stack: [
      "Terraform",
      "Lambda",
      "EventBridge Scheduler",
      "SNS",
      "DynamoDB",
      "API Gateway",
      "Python",
      "React",
    ],
    github: "https://github.com/medysaly/aws-cost-watchdog",
    badge: "FinOps",
    panel: {
      label: "event-driven finops stack",
      steps: [
        "EventBridge cron",
        "4 × Python Lambda",
        "DynamoDB findings",
        "Slack + Telegram",
        "React dashboard",
      ],
      tags: ["Terraform", "OIDC", "AWS Config", "< $2/mo"],
    },
  },
  {
    title: "StockWatch",
    tagline: "A daily market brief that writes itself, for a few dollars a month",
    description:
      "A serverless AI market brief on AWS. Pulls real price and news data, summarizes it with Claude, and runs hands-free on a daily schedule, every piece of it provisioned as code.",
    highlights: [
      {
        topic: "Pipeline",
        text: "Automated a daily AI market brief that pulls price and news data via yfinance and summarizes it with Claude, running hands-free on an EventBridge daily schedule",
      },
      {
        topic: "Testing",
        text: "Guarded the LLM output with automated pytest checks (non-empty, no refusals) enforced in a GitHub Actions pipeline alongside ruff linting and a terraform plan gate",
      },
      {
        topic: "Deployment",
        text: "Deployed as an ARM64 container image on ECR with zero static AWS credentials via GitHub OIDC, with API keys in a single Secrets Manager secret behind a least-privilege IAM policy",
      },
    ],
    stack: [
      "Python",
      "Lambda (ARM64)",
      "ECR",
      "EventBridge",
      "Terraform",
      "GitHub Actions",
      "Claude API",
      "Docker",
    ],
    github: "https://github.com/medysaly/stockwatch",
    badge: "Serverless AI",
    panel: {
      label: "daily brief pipeline",
      steps: [
        "EventBridge (daily)",
        "Lambda (arm64)",
        "yfinance → data",
        "Claude → summary",
        "CloudWatch logs",
      ],
      tags: ["ECR", "Secrets Manager", "Terraform", "OIDC"],
    },
  },
  {
    title: "Unkommon.ai",
    tagline: "An AI receptionist that answers the phone and books the meeting",
    description:
      "A full-stack AI website on a serverless AWS backend: a React site with an AI chatbot and a Vapi voice receptionist that answer questions, book appointments, and capture leads.",
    highlights: [
      {
        topic: "Platform",
        text: "Built and deployed the site and serverless backend end to end, across three Lambdas behind API Gateway, with infrastructure as code in AWS SAM",
      },
      {
        topic: "Latency",
        text: "Cut chatbot latency and Bedrock spend by front-running a Trie-based intent classifier ahead of Claude Haiku 4.5 streaming responses, so common questions never reach the model",
      },
      {
        topic: "Security",
        text: "Hardened it with a WAFv2 web ACL, HMAC-verified webhooks, least-privilege IAM, and Secrets Manager, over a DynamoDB data layer with Global Secondary Indexes, tested through a GitHub Actions pytest pipeline",
      },
    ],
    stack: [
      "React",
      "TypeScript",
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "Bedrock",
      "AWS SAM",
      "WAF",
      "Vapi",
    ],
    link: "https://unkommon.ai",
    github: "https://github.com/medysaly/unkommon",
    badge: "Flagship",
    image: "/projects/unkommon.jpg",
  },
  {
    title: "Company Policy RAG",
    tagline: "Ask your documents anything, then measure whether it answered well",
    description:
      "Retrieval-augmented generation over policy documents, with hybrid retrieval and cross-encoder reranking, scored against a real evaluation set rather than vibes.",
    highlights: [
      {
        topic: "Retrieval",
        text: "Built a RAG pipeline with hybrid retrieval (dense embeddings and BM25) and cross-encoder reranking, measured with RAGAS at 1.00 faithfulness and 1.00 context precision on a 10-question evaluation set",
      },
      {
        topic: "Evaluation",
        text: "Engineered the ingestion and chunking pipeline with unit tests and a GitHub Actions CI pipeline, documenting the key retrieval design tradeoffs",
      },
      {
        topic: "Deployment",
        text: "Served it through a FastAPI backend with a Streamlit UI, containerized with Docker and deployed on Hugging Face Spaces",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "Streamlit",
      "BM25",
      "Cross-encoder",
      "RAGAS",
      "Docker",
    ],
    link: "https://huggingface.co/spaces/medysaly/company-policy-rag",
    github: "https://github.com/medysaly/company-policy-rag",
    // Not "Live demo". The Hugging Face Space is currently returning a
    // capacity error, so the badge points at the measured result instead.
    badge: "RAGAS 1.00",
    panel: {
      label: "retrieval pipeline",
      steps: [
        "query",
        "hybrid retrieve",
        "cross-encoder rerank",
        "generate",
        "RAGAS score",
      ],
      tags: ["FastAPI", "Streamlit", "Docker", "1.00 faith."],
    },
  },
  {
    title: "Bees Knees AI",
    tagline: "A marketing site with a chatbot that costs 90% less to run",
    description:
      "Live marketing site for an AI agency with an embedded chatbot (Buzz) built on Claude. Streaming responses over SSE, prompt caching, per-IP rate limiting, and a full security header policy.",
    highlights: [
      {
        topic: "Cost",
        text: "Prompt caching cut inference cost roughly 90%",
      },
      {
        topic: "Security",
        text: "Hardened with HSTS, CSP, and Permissions-Policy headers",
      },
      {
        topic: "Design",
        text: "Cal.com booking flow and a custom WebGL shader hero",
      },
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Claude API",
      "Cal.com",
      "WebGL",
      "Vercel",
    ],
    link: "https://beesknees.ai",
    github: "https://github.com/medysaly/beesknees-website",
    badge: "Live site",
    image: "/projects/beesknees.jpg",
  },
];

/** Stand-in for projects with no live site: a real pipeline, not a mock UI. */
function SpecPanel({ panel }: { panel: Panel }) {
  return (
    // Wash lives on the parent column so screenshot and panel cards match.
    <div className="flex h-full w-full flex-col justify-center gap-3 px-5 py-5 sm:gap-5 sm:px-9 sm:py-8">
      <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
        {panel.label}
      </p>

      <ul className="space-y-2">
        {panel.steps.map((step, i) => (
          <li key={step} className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] text-muted">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              aria-hidden
              className="h-px flex-shrink-0 bg-line"
              style={{ width: 14 + i * 10 }}
            />
            <span className="font-display text-[13px] font-semibold tracking-[-0.02em] text-ink sm:text-[14px]">
              {step}
            </span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1.5">
        {panel.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-line bg-white/70 px-2 py-0.5 font-mono text-[11px] text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectDetails({ project, index }: { project: Project; index: number }) {
  const [selected, setSelected] = useState(0);
  const id = `project-${index}`;
  const details = project.highlights;

  return (
    <div className={styles.details}>
      <div role="tablist" aria-label={`${project.title} details`} className={styles.topics}>
        {details.map(({ topic }, i) => (
          <button
            type="button"
            key={topic}
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={selected === i}
            aria-controls={`${id}-detail-${i}`}
            tabIndex={selected === i ? 0 : -1}
            onClick={() => setSelected(i)}
            onKeyDown={(event) => {
              const count = details.length;
              let next;
              switch (event.key) {
                case "ArrowRight": next = (i + 1) % count; break;
                case "ArrowLeft": next = (i + count - 1) % count; break;
                case "Home": next = 0; break;
                case "End": next = count - 1; break;
                default: return;
              }
              event.preventDefault();
              setSelected(next);
              document.getElementById(`${id}-tab-${next}`)?.focus({ preventScroll: true });
            }}
          >
            {topic}
          </button>
        ))}
      </div>
      {/* Stack the panels in one grid cell so changing topics never moves the controls. */}
      <div className={styles.panels}>
        {details.map(({ topic, text }, i) => (
          <p
            key={topic}
            role="tabpanel"
            id={`${id}-detail-${i}`}
            aria-labelledby={`${id}-tab-${i}`}
            aria-hidden={i !== selected}
            tabIndex={i === selected ? 0 : -1}
          >
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({
  project, index, active, onSelect,
}: {
  project: Project;
  index: number;
  active: boolean;
  onSelect: (index: number) => void;
}) {
  return (
    <article
      className={styles.card}
      aria-label={project.title}
      aria-current={active || undefined}
      aria-hidden={!active}
    >
      {!active && (
        <button
          type="button"
          className={styles.preview}
          onClick={() => onSelect(index)}
          tabIndex={-1}
          aria-label={`Show ${project.title}`}
        />
      )}
      {/* Visual. The screenshots are 16:10, but this column is tall and narrow,
          so cropping them to fill it slices the page mid-word. So the shot sits
          whole inside a browser frame, centred on the same wash the
          architecture panels use, and the two card types stay consistent. */}
      <div className="relative flex w-full flex-shrink-0 items-center justify-center overflow-hidden border-b border-line-soft bg-[linear-gradient(150deg,#f7f9fc_0%,#eef2fb_100%)] sm:w-[42%] sm:border-b-0 sm:border-r">
        {project.image ? (
          <div className="w-full p-6 sm:p-7">
            <div className="overflow-hidden rounded-lg border border-line bg-white shadow-card">
              <div className="flex items-center gap-1.5 border-b border-line-soft bg-paper-soft px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-line" />
                <span className="h-2 w-2 rounded-full bg-line" />
                <span className="h-2 w-2 rounded-full bg-line" />
                {project.link && (
                  <span className="ml-1.5 truncate font-mono text-[10px] text-muted-light">
                    {new URL(project.link).hostname.replace(/^www\./, "")}
                  </span>
                )}
              </div>
              <div className="relative aspect-[16/10] w-full">
                {/* Eager on purpose. These cards live in a horizontally
                    translated track, so the browser reads the far ones as
                    off-screen and defers them: the last screenshot then
                    arrives blank and pops in mid-scroll. Two images. */}
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  loading="eager"
                  sizes="(max-width: 640px) 80vw, 340px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        ) : (
          project.panel && <SpecPanel panel={project.panel} />
        )}
      </div>

      {/* Caption */}
      <div
        ref={(caption) => {
          if (caption) caption.inert = !active;
        }}
        className="flex min-w-0 flex-1 flex-col p-5 sm:p-6 lg:p-7"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className={styles.number}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display text-[20px] font-bold tracking-[-0.03em] text-ink sm:text-[22px]">
            {project.title}
          </h3>
          {project.badge && (
            <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[11.5px] text-accent">
              {project.badge}
            </span>
          )}
        </div>

        <p className="mt-1.5 font-body text-[14.5px] text-accent sm:text-[15px]">
          {project.tagline}
        </p>

        <p className="mt-3 font-body text-[14px] leading-[1.6] text-ink-soft sm:text-[14.5px]">
          {project.description}
        </p>

        <ProjectDetails project={project} index={index} />

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-paper-soft px-2 py-1 font-mono text-[11.5px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2.5 pt-5">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 font-display text-[13px] font-semibold text-white transition-opacity duration-300 hover:opacity-80"
            >
              View live
              <ArrowUpRightIcon className="h-3 w-3" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-[13px] font-semibold transition-colors duration-300 ${
                project.link
                  ? "border border-line bg-white text-ink hover:border-ink"
                  : "bg-ink text-white transition-opacity hover:opacity-80"
              }`}
            >
              <GithubIcon className="h-3 w-3" />
              {project.githubLabel ?? (project.link ? "Source" : "View source")}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

type Controls = {
  active: number;
  onSelect: (index: number) => void;
};

function Cards({ active, onSelect }: Controls) {
  return featured.map((project, i) => (
    <ProjectCard
      key={project.title}
      project={project}
      index={i}
      active={i === active}
      onSelect={onSelect}
    />
  ));
}

function ProgressCue({ active, onSelect }: Controls) {
  return (
    <div className={styles.controls} role="group" aria-label="Project navigation">
      <button
        type="button"
        aria-label="Previous project"
        aria-disabled={active === 0}
        onClick={() => active > 0 && onSelect(active - 1)}
      >
        <Arrow />
      </button>
      <div className={styles.position} aria-live="polite" aria-atomic="true">
        <span>{String(active + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}</span>
        <strong>{featured[active].title}</strong>
      </div>
      <div className={styles.steps}>
        {featured.map((project, i) => (
          <button
            key={project.title}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Go to ${project.title}`}
            aria-current={i === active}
          />
        ))}
      </div>
      <button
        type="button"
        aria-label="Next project"
        aria-disabled={active === featured.length - 1}
        onClick={() => active < featured.length - 1 && onSelect(active + 1)}
      >
        <Arrow />
      </button>
    </div>
  );
}

function Arrow() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

/** Plain swipeable rail for touch, narrow screens, and anyone who has asked
 *  for reduced motion. */
function Rail() {
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const syncActive = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const travel = rail.scrollWidth - rail.clientWidth;
    const last = featured.length - 1;
    const index = travel > 0 ? Math.round(rail.scrollLeft / travel * last) : 0;
    setActive(Math.max(0, Math.min(index, last)));
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(syncActive);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [syncActive]);

  const goTo = (i: number) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollTo({ left: (rail.scrollWidth - rail.clientWidth) * i / (featured.length - 1) });
  };

  return (
    <div className="mt-6">
      <ProgressCue active={active} onSelect={goTo} />
      <div ref={railRef} onScroll={syncActive} className={`${styles.track} ${styles.rail} no-scrollbar`}>
        <Cards active={active} onSelect={goTo} />
      </div>
    </div>
  );
}

/** Pinned mode: the section holds the viewport while downward scroll is spent
 *  travelling sideways across the cards, then releases the page. The wrapper is
 *  one viewport tall plus exactly the horizontal distance, so no scroll is
 *  invented or swallowed. It is the same scroll, redirected. */
function PinnedTrack() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const wrapper = wrapperRef.current;
    const stage = track?.parentElement;
    if (!track || !wrapper || !stage) return;
    const measure = () => {
      // A translated flex track can omit the final gutter from scrollWidth.
      const first = track.firstElementChild as HTMLElement;
      const last = track.lastElementChild as HTMLElement;
      setDistance(last.offsetLeft - first.offsetLeft);

      // Trim the space left by centring the cards. Cap the top overlap so
      // jumping to #projects always lands before horizontal travel starts.
      const gutter = Math.max(0, stage.clientHeight - track.offsetTop - track.offsetHeight);
      wrapper.style.marginBlockStart = `-${Math.min(gutter + 30, 160)}px`;
      wrapper.style.marginBlockEnd = `-${gutter}px`;
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.round(p * (featured.length - 1)));
  });

  const goTo = (i: number) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const ratio = featured.length > 1 ? i / (featured.length - 1) : 0;
    window.scrollTo({
      top: wrapper.offsetTop + ratio * distance,
    });
  };

  return (
    // `relative` is load-bearing, not decoration. useScroll measures this
    // element's offset, and against a statically positioned target Framer
    // warns that the offset may be wrong, which is the number the whole
    // sideways travel is derived from.
    <div
      ref={wrapperRef}
      className="relative"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className={`${styles.pinned} sticky top-0 flex h-screen flex-col justify-center overflow-clip pt-[62px]`}>
        <ProgressCue active={active} onSelect={goTo} />
        <motion.div ref={trackRef} style={{ x }} className={styles.track}>
          <Cards active={active} onSelect={goTo} />
        </motion.div>
      </div>
    </div>
  );
}

export default function Projects() {
  // Pinning takes over the wheel, so it is opt-in: pointer-precise devices with
  // room to show a card, and never when reduced motion is requested. Everyone
  // else keeps the plain rail. Resolved after mount so SSR markup stays stable.
  const [pinned, setPinned] = useState(false);
  const initialTarget = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 1024px) and (min-height: 700px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const apply = () => setPinned(query.matches);
    // The browser follows a fragment before the pinned track adds its height.
    // Preserve that initial destination without pulling readers back on resize.
    if (query.matches && window.location.hash) {
      initialTarget.current = document.querySelector<HTMLElement>(
        "#projects ~ :target, #projects ~ * :target"
      );
    }
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!pinned || !initialTarget.current) return;
    const frame = requestAnimationFrame(() => {
      initialTarget.current?.scrollIntoView({ behavior: "instant" });
      initialTarget.current = null;
    });
    return () => cancelAnimationFrame(frame);
  }, [pinned]);

  return (
    <section id="projects" aria-label="Selected work" aria-roledescription="carousel" className="scroll-mt-20 py-8 lg:py-10">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          title="Selected work"
          lead="cloud infrastructure, automation, and AI work from architecture through deployment"
        />
      </div>

      {pinned ? <PinnedTrack /> : <Rail />}
    </section>
  );
}
