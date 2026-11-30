"use client";

import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

type Theme = "light" | "dark";
type Link = { label: string; href: string };

// 재직 기간: 2026년 2월 입사 (LinkedIn과 같은 방식으로 시작 월 포함해 계산)
const START_YEAR = 2026;
const START_MONTH = 2;

function monthsSinceStart(now: Date) {
  return (now.getFullYear() - START_YEAR) * 12 + (now.getMonth() + 1 - START_MONTH) + 1;
}

function formatTenure(months: number) {
  if (months < 12) return `${months} mo${months === 1 ? "" : "s"}`;
  const y = Math.floor(months / 12);
  const m = months % 12;
  const yr = `${y} yr${y === 1 ? "" : "s"}`;
  return m === 0 ? yr : `${yr} ${m} mo${m === 1 ? "" : "s"}`;
}

// 토스 계열 회색 단계 + 이력서와 같은 청록 포인트
const PALETTE: Record<Theme, Record<string, string>> = {
  light: {
    "--bg": "#ffffff",
    "--box": "#f9fafb",
    "--chip": "#f2f4f6",
    "--ink": "#191f28",
    "--body": "#4e5968",
    "--muted": "#6b7684",
    "--accent": "#087a8c",
    "--accent-soft": "#e7f4f6",
    "--accent-ink": "#ffffff",
  },
  dark: {
    "--bg": "#17171c",
    "--box": "#202027",
    "--chip": "#2c2c35",
    "--ink": "#ececf0",
    "--body": "#c3c3c8",
    "--muted": "#9e9ea6",
    "--accent": "#3cc3d6",
    "--accent-soft": "#1d3438",
    "--accent-ink": "#0d1214",
  },
};

const EMAIL = "nykim727@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/nykim727";
const GITHUB = "https://github.com/annoeyed";
const CALENDAR = "https://calendar.app.google/3YPAYcPyYAySSu8N6";

const LINKS = {
  megathon: "https://iting.co.kr/event-hackathon-megathon-20260512/",
  autoisms: "https://github.com/autoisms/AUTOISMS",
  forti: "https://github.com/annoeyed/Forti",
  kisa: "https://www.kisa.kr/402/form?postSeq=2463&lang_type=KO&page=1",
  askPaper: "https://www.koreascience.kr/article/CFKO202521043204569.view",
  askNews: "https://dhnews.co.kr/news/view/1065579718844184",
};

type Status = "In progress" | "Planned";

// 고객사 이름은 공개 페이지이므로 업종으로만 표기
const engagements: {
  group: string;
  items: { title: string; customer: string; period: string; status?: Status; text: string }[];
}[] = [
  {
    group: "Deployments",
    items: [
      {
        title: "CrowdStrike Falcon EDR",
        customer: "AI startup",
        period: "Nov 2026 –",
        status: "In progress",
        text: "Ran the introduction and PoC myself (Jul – Aug 2026) and now handle the deployment to the company's Windows and macOS endpoints in Korea and overseas. The pilot is under way: MDM for macOS and an installer package for Windows, rolled out company-wide in detection mode before switching to prevention.",
      },
      {
        title: "CrowdStrike Falcon EDR and Next-Gen SIEM",
        customer: "Enterprise IT services company",
        period: "Nov 2026 –",
        status: "In progress",
        text: "Involved from the proposal stage (Oct 2026). Coordinated consortium roles and the WBS; first-line EPP/EDR technical support.",
      },
    ],
  },
  {
    group: "PoCs and proposals",
    items: [
      {
        title: "CrowdStrike Falcon EPP/EDR PoCs, 3 customers",
        customer: "Server EPP on AWS EC2 (2), corporate PCs (1)",
        period: "Dec 2026",
        status: "Planned",
        text: "Preparing now: agreeing on scope and success criteria and writing technical responses.",
      },
      {
        title: "CrowdStrike Falcon EPP/EDR RFP",
        customer: "E-commerce company",
        period: "Sep – Nov 2026",
        text: "Wrote the proposal slides on how Falcon compares with competing products and answered the security requirements with evidence. Wrote guides for the sensor network allowlist (with Splunk integration), VDI golden-image deployment, and Jamf/PPPC setup, and handled PoC questions.",
      },
      {
        title: "Chrome Enterprise Premium PoC",
        customer: "Food manufacturer",
        period: "Jul – Aug 2026",
        text: "Tested every validation item and contributed to the results report.",
      },
    ],
  },
];

const support: { title: string; text: string }[] = [
  {
    title: "Policies and sensors",
    text: "Prevention and Sensor Update policies, install and uninstall scripts for Windows and Linux, firewall allowlists.",
  },
  {
    title: "Prospective customers (5)",
    text: "Written answers, requirement reviews such as on-premises and Device Control, and emergency install support.",
  },
  {
    title: "Competitive battle cards",
    text: "Falcon Endpoint battle cards against five competitors: differentiators, likely objections, and proposal structure.",
  },
  {
    title: "Attack reproduction",
    text: "Reproduced MITRE ATT&CK techniques such as LSASS dumping with Atomic Red Team and wrote up how Falcon detected them.",
  },
  {
    title: "Test environment and guides",
    text: "Built a multi-OS test environment on AWS, wrote the sensor deployment guide and PoC scenarios, and ran an internal CrowdStrike intro session.",
  },
];

const projects: {
  name: string;
  period: string;
  award: string;
  role: string;
  summary: string;
  points: string[];
  links: Link[];
}[] = [
  {
    name: "HALO Assessor",
    period: "Apr – May 2026",
    award: "Excellence Award, MEGATHON 2026 (40 teams)",
    role: "Engineer, all AI and backend work",
    summary:
      "An AI assistant on Amazon Bedrock that turns cloud security findings into ISMS-P audit responses.",
    points: [
      "Bedrock integration, RAG and prompts grounded in CIS Benchmarks and AWS security best practices, and the API",
      "Maps CSPM findings to ISMS-P controls with rules; the LLM only explains and answers audit questions, to limit hallucination",
      "Re-scores risk from AI auditor questions and owner answers, then drafts remediation plans and audit reports",
      "Never changes resources directly: fixes are simulated first, then approved by a person",
    ],
    links: [{ label: "Event article", href: LINKS.megathon }],
  },
  {
    name: "AUTOISMS",
    period: "Feb 2026",
    award: "Excellent Project Award, Hyundai AutoEver Mobility SW School",
    role: "Project lead (technical), team of 5",
    summary:
      "Automated vulnerability checks and remediation for Ubuntu and Rocky Linux servers (KISA U-01 – U-67).",
    points: [
      "Designed the architecture (FastAPI control server, SSH and Ansible engine, SQLite history) and integrated the team's scripts",
      "SSH checks for all 67 KISA items, automatic fixes for 46 with config backups, Ansible for multi-server checks",
      "Before/after config diffs, regression alerts on re-check, and PDF, CSV, and JSON reports",
    ],
    links: [{ label: "GitHub", href: LINKS.autoisms }],
  },
  {
    name: "Forticode",
    period: "Aug 2025",
    award: "3rd KISIA Information Security Developer Hackathon",
    role: "Project lead (technical), team of 4",
    summary: "Finds code vulnerabilities and opens patch pull requests using an LLM and RAG.",
    points: [
      "LLM patch pipeline with a FAISS RAG index of CWE and OWASP documents",
      "Puts Bandit and Semgrep findings and source documents into the prompt to generate git diff patches with explanations",
      "Automates branch-to-PR through the GitHub API, demoed on a deliberately vulnerable test app",
    ],
    links: [{ label: "GitHub", href: LINKS.forti }],
  },
  {
    name: "Bosolbosol",
    period: "Sep – Nov 2024",
    award: "Honorable Mention, KISA cybersecurity talent hackathon",
    role: "Project lead (technical), team of 4",
    summary:
      "Automatic masking for operating-room CCTV, plus anomaly detection on personal-data access logs, in one solution.",
    points: [
      "Planned the solution and led role assignment and weekly mentoring sessions",
      "Built the masking myself: YOLO-Face detection, OpenCV Gaussian blur, cron for new videos",
      "Anomaly detection: per-minute access counts run through Azure Anomaly Detector to flag spikes and drops, validated on synthetic data",
      "Designed image and text (regex) masking and the processing status and access-risk dashboards",
    ],
    links: [{ label: "KISA press release", href: LINKS.kisa }],
  },
];

const credentials: { date: string; text: string; links?: Link[] }[] = [
  { date: "Nov 2026", text: "CrowdStrike Certified Falcon Administrator (CCFA)" },
  { date: "Aug 2026", text: "CrowdStrike Champions Associate (5 pillars)" },
  { date: "Jun 2026", text: "Excellent Project Award, Hyundai AutoEver Mobility SW School (AUTOISMS)" },
  {
    date: "May 2026",
    text: "Excellence Award, MEGATHON 2026, MegazoneCloud (HALO Assessor)",
    links: [{ label: "Article", href: LINKS.megathon }],
  },
  {
    date: "May 2025",
    text: "Outstanding Paper Award, KIPS ASK 2025, first author",
    links: [
      { label: "Paper", href: LINKS.askPaper },
      { label: "Article", href: LINKS.askNews },
    ],
  },
  {
    date: "Dec 2024",
    text: "Honorable Mention, KISA Integrated Hackathon for Cybersecurity Talent (Bosolbosol)",
    links: [{ label: "Press release", href: LINKS.kisa }],
  },
];

const skills = [
  { label: "Security", items: ["CrowdStrike Falcon (EPP, EDR)", "Chrome Enterprise Premium"] },
  { label: "Cloud and AI", items: ["AWS", "Amazon Bedrock", "LLM / RAG"] },
  { label: "Development", items: ["Python", "PowerShell", "Bash", "Docker", "Ansible"] },
  { label: "OS", items: ["Windows", "macOS", "Linux"] },
];

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#awards", label: "Awards" },
];

function Chip({
  children,
  tone = "grey",
  wrap = false,
}: {
  children: ReactNode;
  tone?: "grey" | "accent";
  wrap?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-[3px] text-[13px] font-medium ${wrap ? "" : "whitespace-nowrap"} ${
        tone === "accent"
          ? "bg-[var(--accent-soft)] text-[var(--accent)]"
          : "bg-[var(--chip)] text-[var(--body)]"
      }`}
    >
      {children}
    </span>
  );
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-[15px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
    >
      {children}
    </a>
  );
}

function Button({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`inline-flex h-11 items-center rounded-xl px-5 text-[15px] font-semibold transition-transform active:scale-[0.97] ${
        primary
          ? "bg-[var(--accent)] text-[var(--accent-ink)]"
          : "bg-[var(--chip)] text-[var(--ink)] hover:brightness-[0.97]"
      }`}
    >
      {children}
    </a>
  );
}

function Section({
  id,
  title,
  sub,
  children,
}: {
  id?: string;
  title: string;
  sub?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 py-12 md:py-16">
      <h2 className="text-[26px] leading-tight font-bold tracking-[-0.02em] text-[var(--ink)] md:text-[30px]">
        {title}
      </h2>
      {sub && <p className="mt-2 text-[16px] text-[var(--muted)]">{sub}</p>}
      <div className="mt-8 md:mt-10">{children}</div>
    </section>
  );
}

function GroupLabel({ children }: { children: ReactNode }) {
  return <h3 className="mb-2 text-[15px] font-semibold text-[var(--muted)]">{children}</h3>;
}

export default function Home() {
  const [theme, setTheme] = useState<Theme>("light");
  const [tenure, setTenure] = useState<string | null>(null);

  useEffect(() => {
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
    setTenure(formatTenure(monthsSinceStart(new Date())));
  }, []);

  const isDark = theme === "dark";

  return (
    <div
      id="top"
      style={PALETTE[theme] as CSSProperties}
      className="min-h-screen bg-[var(--bg)] text-[16px] leading-[1.65] text-[var(--body)] transition-colors duration-300 [&_a:focus-visible]:rounded-md [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-[var(--accent)] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-[var(--accent)]"
    >
      <header className="sticky top-0 z-20 bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] backdrop-blur-lg">
        <nav className="mx-auto flex h-16 max-w-[1040px] items-center justify-between gap-6 px-6">
          <a href="#top" className="text-[17px] font-bold tracking-[-0.01em] text-[var(--ink)]">
            Nayeon Kim
          </a>
          <div className="flex items-center gap-1 text-[15px] font-medium sm:gap-2">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="hidden rounded-lg px-3 py-2 text-[var(--body)] hover:bg-[var(--chip)] hover:text-[var(--ink)] sm:inline"
              >
                {n.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="rounded-lg px-3 py-2 text-[var(--body)] hover:bg-[var(--chip)] hover:text-[var(--ink)]"
            >
              {isDark ? "Light" : "Dark"}
            </button>
            <a
              href="#contact"
              className="ml-1 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-[14px] font-semibold text-[var(--accent-ink)]"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-[1040px] px-6">
        {/* Intro */}
        <section className="intro pt-12 pb-10 md:pt-20 md:pb-14">
          <div className="flex items-center gap-4">
            {/* Memoji: 작은 프로필 사진처럼. 이미지 바탕이 흰색이라 원 안에 넣음 */}
            <div className="wave relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-full bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/KakaoTalk_20251211_203532349_02.png"
                alt="Nayeon's memoji"
                className="absolute max-w-none select-none"
                style={{ width: "139.6%", left: "-18%", top: "-56.1%" }}
              />
            </div>
            <div>
              <p className="text-[18px] font-bold text-[var(--ink)]">Nayeon Kim</p>
              <p className="text-[15px] text-[var(--muted)]">Security Solution Engineer, MegazoneCloud</p>
            </div>
          </div>

          <h1 className="mt-9 max-w-[22ch] text-[32px] leading-[1.3] font-bold tracking-[-0.025em] text-[var(--ink)] md:text-[44px]">
            I take customers from a first CrowdStrike Falcon briefing to a working deployment.
          </h1>
          <p className="mt-5 text-[17px] text-[var(--body)] md:text-[18px]">
            <span className="font-semibold text-[var(--accent)]">CCFA</span> certified ·{" "}
            <span className="font-semibold text-[var(--accent)]">2</span> deployments in progress ·{" "}
            <span className="font-semibold text-[var(--accent)]">3</span> PoCs planned for Dec 2026
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Button href={`mailto:${EMAIL}`} primary>
              Email me
            </Button>
            <Button href={LINKEDIN}>LinkedIn</Button>
            <Button href={GITHUB}>GitHub</Button>
          </div>
        </section>

        {/* Work */}
        <Section
          id="work"
          title="Work"
          sub={
            <>
              MegazoneCloud, HALO ISV Security Solution Unit · Feb 2026 – present
              {tenure ? ` (${tenure})` : ""} · CrowdStrike Falcon since Jun 2026
            </>
          }
        >
          <div className="space-y-10">
            {engagements.map((g) => (
              <div key={g.group}>
                <GroupLabel>{g.group}</GroupLabel>
                <ul>
                  {g.items.map((it) => (
                    <li
                      key={it.title}
                      className="grid gap-x-8 gap-y-2 py-4 md:grid-cols-[1fr_auto] md:items-start"
                    >
                      <div className="max-w-[640px]">
                        <p className="text-[18px] leading-snug font-semibold text-[var(--ink)]">{it.title}</p>
                        <p className="mt-0.5 text-[15px] text-[var(--muted)]">{it.customer}</p>
                        <p className="mt-2 text-[16px]">{it.text}</p>
                      </div>
                      <div className="flex gap-1.5 md:justify-end md:pt-0.5">
                        {it.status && <Chip tone="accent">{it.status}</Chip>}
                        <Chip>{it.period}</Chip>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <GroupLabel>Support and documentation</GroupLabel>
              <div className="grid gap-x-10 gap-y-6 rounded-2xl bg-[var(--box)] p-6 md:grid-cols-2 md:p-8">
                {support.map((s) => (
                  <div key={s.title}>
                    <p className="text-[16px] font-semibold text-[var(--ink)]">{s.title}</p>
                    <p className="mt-1 text-[15px]">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Projects" sub="Hackathon and school projects">
          <div className="grid gap-3 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.name} className="flex flex-col rounded-2xl bg-[var(--box)] p-6 md:p-7">
                <div>
                  <Chip tone="accent" wrap>
                    {p.award}
                  </Chip>
                </div>
                <h3 className="mt-4 text-[22px] font-bold tracking-[-0.02em] text-[var(--ink)]">{p.name}</h3>
                <p className="text-[14px] text-[var(--muted)] tabular-nums">
                  {p.period} · {p.role}
                </p>
                <p className="mt-3 text-[16px] font-medium text-[var(--ink)]">{p.summary}</p>
                <ul className="mt-2 space-y-1 text-[15px]">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span
                        aria-hidden
                        className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-[var(--muted)]"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-4 pt-5">
                  {p.links.map((l) => (
                    <TextLink key={l.href + l.label} href={l.href}>
                      {l.label}
                    </TextLink>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* Awards */}
        <Section id="awards" title="Certifications and awards">
          <ul className="rounded-2xl bg-[var(--box)] px-6 py-3 md:px-8">
            {credentials.map((a) => (
              <li key={a.text} className="grid gap-x-8 gap-y-1 py-3.5 sm:grid-cols-[6.5rem_1fr]">
                <span className="text-[15px] text-[var(--muted)] tabular-nums">{a.date}</span>
                <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="text-[16px] font-semibold text-[var(--ink)]">{a.text}</span>
                  {a.links?.map((l) => (
                    <TextLink key={l.href + l.label} href={l.href}>
                      {l.label}
                    </TextLink>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Skills and education */}
        <Section title="Skills and education">
          <div className="grid gap-12 md:grid-cols-2">
            <div className="space-y-5">
              {skills.map((s) => (
                <div key={s.label}>
                  <GroupLabel>{s.label}</GroupLabel>
                  <div className="flex flex-wrap gap-1.5">
                    {s.items.map((it) => (
                      <Chip key={it}>{it}</Chip>
                    ))}
                  </div>
                </div>
              ))}
              <div>
                <GroupLabel>English</GroupLabel>
                <p className="text-[15px]">
                  Meetings and email with CrowdStrike&apos;s overseas team on partner training and
                  certification.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-[14px] text-[var(--muted)] tabular-nums">Mar 2021 – Aug 2025</p>
                <p className="text-[17px] font-semibold text-[var(--ink)]">
                  Sungshin Women&apos;s University
                </p>
                <p className="text-[15px]">B.S. in Convergence Security Engineering</p>
              </div>
              <div>
                <p className="text-[14px] text-[var(--muted)] tabular-nums">Oct 2024 – Sep 2025</p>
                <p className="text-[17px] font-semibold text-[var(--ink)]">
                  TAIS Lab, undergraduate researcher
                </p>
                <p className="text-[15px]">
                  Multi‑agent LLM systems: architecture, scalability, and security
                </p>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <footer id="contact" className="mt-10 scroll-mt-16 bg-[var(--box)]">
        <div className="mx-auto max-w-[1040px] px-6 py-14 md:py-16">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[var(--ink)]">Get in touch</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button href={`mailto:${EMAIL}`} primary>
              {EMAIL}
            </Button>
            <Button href={CALENDAR}>Book a call</Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-[var(--muted)]">
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="hover:text-[var(--ink)]">
              LinkedIn
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="hover:text-[var(--ink)]">
              GitHub
            </a>
            <span>Discord: an.noeyed</span>
            <span className="sm:ml-auto">© 2026 Nayeon Kim · Seoul, Korea</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
