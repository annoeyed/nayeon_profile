"use client";

import { useEffect, useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";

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

// 색: 이력서 포인트 색(딥틸)을 그대로 가져와 사이트와 이력서를 맞춤
const PALETTE: Record<Theme, Record<string, string>> = {
  light: {
    "--bg": "#ffffff",
    "--surface": "#f4f7f8",
    "--tint": "#e7f1f3",
    "--ink": "#142026",
    "--body": "#3a4650",
    "--muted": "#67727c",
    "--line": "#dfe5e8",
    "--accent": "#0f5c6b",
    "--on-accent": "#ffffff",
  },
  dark: {
    "--bg": "#0d1618",
    "--surface": "#132024",
    "--tint": "#12292e",
    "--ink": "#ecf1f2",
    "--body": "#c3ccd0",
    "--muted": "#8c989e",
    "--line": "#22323a",
    "--accent": "#7cc7d3",
    "--on-accent": "#0d1618",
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

// 고객 대응 순서 (실제 순서가 있는 내용이라 번호를 붙임)
const steps = [
  {
    title: "Briefing",
    text: "Introduce Falcon to the customer's security team and answer their questions in writing, with sources.",
  },
  {
    title: "PoC",
    text: "Agree on scope and success criteria, run the tests, and report the results.",
  },
  {
    title: "Deployment",
    text: "Write the deployment plan and roll sensors out to Windows and macOS endpoints, in Korea and overseas.",
  },
  {
    title: "Support",
    text: "Answer first-line technical questions and keep install and deployment guides current.",
  },
];

// 고객사 이름은 공개 페이지이므로 업종으로만 표기
const engagements: { group: string; title: string; period: string; text: string }[] = [
  {
    group: "Deployments",
    title: "CrowdStrike Falcon EDR, AI startup",
    period: "Nov 2026 – present",
    text: "Handled the introduction and PoC myself, then the deployment for company endpoints in Korea and overseas. Wrote the deployment plan.",
  },
  {
    group: "Deployments",
    title: "CrowdStrike Falcon EDR and Next-Gen SIEM, enterprise IT services company",
    period: "Nov 2026 – present",
    text: "EPP/EDR deployment and first-line technical support for a security monitoring platform upgrade.",
  },
  {
    group: "PoCs and proposals",
    title: "CrowdStrike Falcon EPP/EDR PoCs (3)",
    period: "Dec 2026, planned",
    text: "Server EPP (2) and corporate PC endpoints (1).",
  },
  {
    group: "PoCs and proposals",
    title: "EPP/EDR RFP response, e-commerce company",
    period: "Sep – Nov 2026",
    text: "Proposal work and technical documents (security requirement answers, deployment and Jamf guides). Handled the customer's PoC questions.",
  },
  {
    group: "PoCs and proposals",
    title: "Chrome Enterprise Premium PoC, food manufacturer",
    period: "Jul – Aug 2026",
    text: "Verified the PoC test items and contributed to the results report.",
  },
  {
    group: "Support and documentation",
    title: "Prospective customers (5)",
    period: "Sep – Nov 2026",
    text: "Written answers, proposal reviews, competitive comparisons, and emergency install support.",
  },
  {
    group: "Support and documentation",
    title: "Guides and internal sessions",
    period: "2026",
    text: "Multi-OS sensor deployment guide, PoC scenarios, and an internal CrowdStrike platform session.",
  },
];

const GROUPS = ["Deployments", "PoCs and proposals", "Support and documentation"];

const projects: {
  name: string;
  period: string;
  note: string;
  summary: string;
  points: string[];
  links: Link[];
}[] = [
  {
    name: "HALO Assessor",
    period: "Apr – May 2026",
    note: "Excellence Award, MEGATHON 2026. AI and backend.",
    summary:
      "An AI assistant on Amazon Bedrock that turns cloud security findings into ISMS-P audit responses.",
    points: [
      "Built the AI and backend: Bedrock (Claude) integration, RAG and prompt design, and the API",
      "Re-evaluates risk from auditor-style Q&A and drafts remediation plans, with human approval before any change",
    ],
    links: [{ label: "Event article", href: LINKS.megathon }],
  },
  {
    name: "AUTOISMS",
    period: "Jan – Feb 2026",
    note: "Excellent Project Award, Hyundai AutoEver Mobility SW School. Project lead.",
    summary:
      "Automated vulnerability checks and remediation for Ubuntu and Rocky Linux servers, based on the KISA guide (U-01 – U-67).",
    points: [
      "Led the team across planning, design, and development",
      "SSH/Ansible checks, bulk remediation with backups, regression alerts, and reports",
    ],
    links: [{ label: "GitHub", href: LINKS.autoisms }],
  },
  {
    name: "Forticode",
    period: "Jul – Aug 2025",
    note: "3rd KISIA Information Security Developer Hackathon. Project lead.",
    summary: "Detects code vulnerabilities and opens patch PRs using LLM and RAG.",
    points: [
      "LLM patch pipeline with a CWE/OWASP RAG index, built on Semgrep and Bandit findings",
      "Opens patch PRs through the GitHub API, supporting 8+ languages",
    ],
    links: [{ label: "GitHub", href: LINKS.forti }],
  },
  {
    name: "Bosolbosol",
    period: "Sep – Nov 2024",
    note: "Honorable Mention, KISA cybersecurity talent hackathon. Project lead.",
    summary: "An integrated model for automatic masking by data type and anomaly detection.",
    points: [
      "YOLO-based masking rules and a Python blur/pixelation pipeline",
      "Cut the masking failure rate from 40% to under 8%",
    ],
    links: [{ label: "KISA press release", href: LINKS.kisa }],
  },
];

const skills = [
  { label: "Security solutions", value: "CrowdStrike Falcon (EDR, EPP, Cloud Security), Chrome Enterprise Premium" },
  { label: "Cloud and AI", value: "AWS, Amazon Bedrock, LLM / RAG" },
  { label: "Development", value: "Python, PowerShell, Bash, Docker, Ansible" },
  { label: "OS", value: "Windows, macOS, Linux" },
];

const credentials: { date: string; text: string; links?: Link[] }[] = [
  { date: "Nov 2026", text: "CrowdStrike Certified Falcon Administrator (CCFA)" },
  { date: "Jun 2026", text: "Excellent Project Award, Hyundai AutoEver Mobility SW School (AUTOISMS)" },
  {
    date: "May 2026",
    text: "Excellence Award, MEGATHON 2026, MegazoneCloud (HALO Assessor)",
    links: [{ label: "Article", href: LINKS.megathon }],
  },
  {
    date: "May 2025",
    text: "Outstanding Paper Award, KIPS ASK 2025, first author (multi-agent systems survey)",
    links: [
      { label: "Paper", href: LINKS.askPaper },
      { label: "Article", href: LINKS.askNews },
    ],
  },
  {
    date: "Dec 2024",
    text: "Honorable Mention, KISA Integrated Hackathon for Cybersecurity Talent Development (Bosolbosol)",
    links: [{ label: "Press release", href: LINKS.kisa }],
  },
];

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#awards", label: "Awards" },
  { href: "#contact", label: "Contact" },
];

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="font-medium text-[var(--accent)] underline decoration-1 underline-offset-4 hover:decoration-2"
    >
      {children}
    </a>
  );
}

function SectionHeading({ children, lead }: { children: ReactNode; lead?: ReactNode }) {
  return (
    <div className="mb-8 md:mb-10">
      <h2 className="text-[28px] leading-tight font-semibold tracking-tight text-[var(--ink)] md:text-[32px]">
        {children}
      </h2>
      {lead && <p className="mt-3 max-w-[60ch] text-[var(--muted)]">{lead}</p>}
    </div>
  );
}

export default function Home() {
  const [theme, setTheme] = useState<Theme>("light");
  const [tenure, setTenure] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
    setTenure(formatTenure(monthsSinceStart(new Date())));
  }, []);

  const isDark = theme === "dark";

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = (formData.get("name") || "").toString();
    const email = (formData.get("email") || "").toString();
    const message = (formData.get("message") || "").toString();

    const subject = encodeURIComponent(`Portfolio contact - ${name || "No name"}`);
    const body = encodeURIComponent(
      `From: ${name || "Anonymous"} <${email || "no-email-provided"}>\n\n${message}`,
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    form.reset();
  };

  const field =
    "w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5 text-[15px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)]";

  return (
    <div
      id="top"
      style={PALETTE[theme] as CSSProperties}
      className="min-h-screen bg-[var(--bg)] text-[17px] leading-[1.65] text-[var(--body)] transition-colors duration-300 motion-reduce:transition-none [&_a:focus-visible]:rounded-sm [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-[var(--accent)] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-[var(--accent)]"
    >
      {/* Navigation */}
      <header className="sticky top-0 z-10 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_90%,transparent)] backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-6">
          <a href="#top" className="font-semibold text-[var(--ink)]">
            Nayeon Kim
          </a>
          <div className="flex items-center gap-5 text-[15px] md:gap-7">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`text-[var(--body)] hover:text-[var(--ink)] ${n.href === "#contact" ? "" : "hidden sm:inline"}`}
              >
                {n.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="rounded-full border border-[var(--line)] px-3 py-1 text-[13px] text-[var(--muted)] hover:text-[var(--ink)]"
            >
              {isDark ? "Light theme" : "Dark theme"}
            </button>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="grid items-center gap-10 pt-16 pb-14 md:grid-cols-[1fr_auto] md:pt-24 md:pb-20">
          <div>
            <p className="font-medium text-[var(--ink)]">
              Nayeon Kim, Security Solution Engineer at MegazoneCloud
            </p>
            <h1 className="mt-5 max-w-[20ch] text-[40px] leading-[1.08] font-semibold tracking-tight text-[var(--ink)] md:text-[56px]">
              From the first briefing to a working deployment of CrowdStrike Falcon.
            </h1>
            <p className="mt-6 max-w-[52ch] text-lg">
              I help customers adopt Falcon: introductions, PoCs, deployments, and technical
              support. CrowdStrike Certified Falcon Administrator (CCFA), with a background in
              AI security research.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${EMAIL}`}
                className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-[15px] font-medium text-[var(--on-accent)] hover:opacity-90"
              >
                Email me
              </a>
              <a
                href="#projects"
                className="rounded-full border border-[var(--line)] px-5 py-2.5 text-[15px] font-medium text-[var(--ink)] hover:border-[var(--accent)]"
              >
                See projects
              </a>
            </div>
          </div>

          {/* Memoji: 원본 이미지에서 얼굴 부분만 보이도록 잘라서 표시 */}
          <div className="relative order-first aspect-square w-28 overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-[var(--line)] md:order-none md:w-64 md:rounded-[2rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/KakaoTalk_20251211_203532349_02.png"
              alt="Nayeon's memoji"
              className="absolute max-w-none select-none"
              style={{ width: "153.6%", left: "-24.8%", top: "-66.75%" }}
            />
          </div>
        </section>

        {/* Now */}
        <section className="rounded-2xl bg-[var(--tint)] px-6 py-5 md:px-8">
          <p className="text-[var(--ink)]">
            <span className="font-semibold text-[var(--accent)]">Now</span>
            <span className="mx-3 text-[var(--muted)]">/</span>
            Two Falcon EDR deployments in progress, and three EPP/EDR PoCs planned for December
            2026.
          </p>
        </section>

        {/* How I work */}
        <section className="pt-20 md:pt-28">
          <SectionHeading lead="The four stages I work through with customers, from the first meeting to day-to-day support.">
            How I work with customers
          </SectionHeading>
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="bg-[var(--bg)] p-6">
                <p className="text-[15px] font-semibold text-[var(--accent)] tabular-nums">{i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold text-[var(--ink)]">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-20 pt-20 md:pt-28">
          <SectionHeading
            lead={
              <>
                MegazoneCloud, HALO ISV Security Solution Unit. Feb 2026 – present
                {tenure ? ` (${tenure})` : ""}. CrowdStrike Falcon since Jun 2026.
              </>
            }
          >
            Work
          </SectionHeading>
          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {GROUPS.map((g) => (
              <div key={g} className="grid gap-4 py-8 md:grid-cols-[13rem_1fr] md:gap-10">
                <h3 className="font-semibold text-[var(--ink)]">{g}</h3>
                <div className="space-y-6">
                  {engagements
                    .filter((e) => e.group === g)
                    .map((e) => (
                      <div key={e.title}>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                          <p className="font-medium text-[var(--ink)]">{e.title}</p>
                          <p className="text-[15px] text-[var(--muted)] tabular-nums">{e.period}</p>
                        </div>
                        <p className="mt-1 max-w-[65ch]">{e.text}</p>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-20 pt-20 md:pt-28">
          <SectionHeading lead="Hackathon and school projects, mostly as project lead.">Projects</SectionHeading>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <article
                key={p.name}
                className="flex flex-col rounded-2xl border border-[var(--line)] p-6 md:p-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-xl font-semibold text-[var(--ink)]">{p.name}</h3>
                  <p className="text-[15px] text-[var(--muted)] tabular-nums">{p.period}</p>
                </div>
                <p className="mt-1 text-[15px] text-[var(--muted)]">{p.note}</p>
                <p className="mt-4 text-[var(--ink)]">{p.summary}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed marker:text-[var(--muted)]">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <p className="mt-auto flex flex-wrap gap-x-5 pt-5 text-[15px]">
                  {p.links.map((l) => (
                    <TextLink key={l.href + l.label} href={l.href}>
                      {l.label}
                    </TextLink>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Awards */}
        <section id="awards" className="scroll-mt-20 pt-20 md:pt-28">
          <SectionHeading>Certifications and awards</SectionHeading>
          <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {credentials.map((a) => (
              <li key={a.text} className="grid gap-x-10 gap-y-1 py-4 sm:grid-cols-[7rem_1fr]">
                <span className="text-[15px] text-[var(--muted)] tabular-nums">{a.date}</span>
                <span className="text-[var(--ink)]">
                  {a.text}
                  {a.links && (
                    <span className="ml-3 inline-flex flex-wrap gap-x-4 text-[15px]">
                      {a.links.map((l) => (
                        <TextLink key={l.href + l.label} href={l.href}>
                          {l.label}
                        </TextLink>
                      ))}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Skills and education */}
        <section className="grid gap-14 pt-20 md:grid-cols-2 md:gap-10 md:pt-28">
          <div>
            <SectionHeading>Skills</SectionHeading>
            <dl className="space-y-4">
              {skills.map((s) => (
                <div key={s.label}>
                  <dt className="text-[15px] text-[var(--muted)]">{s.label}</dt>
                  <dd className="text-[var(--ink)]">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <SectionHeading>Education</SectionHeading>
            <div className="space-y-5">
              <div>
                <p className="font-semibold text-[var(--ink)]">Sungshin Women&apos;s University</p>
                <p>B.S. in Convergence Security Engineering</p>
                <p className="text-[15px] text-[var(--muted)] tabular-nums">Mar 2021 – Aug 2025</p>
              </div>
              <div>
                <p className="font-semibold text-[var(--ink)]">TAIS Lab, undergraduate researcher</p>
                <p>Multi‑agent LLM systems: architecture, scalability, and security</p>
                <p className="text-[15px] text-[var(--muted)] tabular-nums">Oct 2024 – Sep 2025</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 pt-20 pb-20 md:pt-28">
          <div className="grid gap-10 rounded-3xl bg-[var(--tint)] p-7 md:grid-cols-2 md:p-12">
            <div>
              <h2 className="text-[28px] leading-tight font-semibold tracking-tight text-[var(--ink)] md:text-[32px]">
                Contact
              </h2>
              <p className="mt-3 max-w-[40ch]">
                Email is the fastest way to reach me. I usually reply within a day.
              </p>
              <p className="mt-6 text-xl">
                <TextLink href={`mailto:${EMAIL}`}>{EMAIL}</TextLink>
              </p>
              <dl className="mt-6 space-y-1.5 text-[15px]">
                <div className="flex gap-3">
                  <dt className="w-20 text-[var(--muted)]">LinkedIn</dt>
                  <dd>
                    <TextLink href={LINKEDIN}>in/nykim727</TextLink>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-20 text-[var(--muted)]">GitHub</dt>
                  <dd>
                    <TextLink href={GITHUB}>@annoeyed</TextLink>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-20 text-[var(--muted)]">Discord</dt>
                  <dd className="text-[var(--ink)]">an.noeyed</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-20 text-[var(--muted)]">Calendar</dt>
                  <dd>
                    <TextLink href={CALENDAR}>Book a call</TextLink>
                  </dd>
                </div>
              </dl>
            </div>

            <form onSubmit={handleContactSubmit} className="grid content-start gap-3">
              <label className="grid gap-1 text-[14px] text-[var(--muted)]">
                Name
                <input name="name" type="text" placeholder="Your name" className={field} />
              </label>
              <label className="grid gap-1 text-[14px] text-[var(--muted)]">
                Email
                <input name="email" type="email" placeholder="you@example.com" className={field} />
              </label>
              <label className="grid gap-1 text-[14px] text-[var(--muted)]">
                Message
                <textarea name="message" rows={4} className={`resize-none ${field}`} />
              </label>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-[15px] font-medium text-[var(--on-accent)] hover:opacity-90"
                >
                  Write email
                </button>
                <span className="text-[13px] text-[var(--muted)]">Opens your email app.</span>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-6 py-6 text-[14px] text-[var(--muted)]">
          <span>© 2026 Nayeon Kim</span>
          <span>Updated Nov 2026</span>
        </div>
      </footer>
    </div>
  );
}
