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
    "--ink": "#172026",
    "--body": "#38434c",
    "--muted": "#66717b",
    "--line": "#e1e6e9",
    "--accent": "#0f5c6b",
  },
  dark: {
    "--bg": "#0e1719",
    "--surface": "#152225",
    "--ink": "#eef2f3",
    "--body": "#c6ced2",
    "--muted": "#8f9ba1",
    "--line": "#24333a",
    "--accent": "#7cc7d3",
  },
};

const LINKS = {
  megathon: "https://iting.co.kr/event-hackathon-megathon-20260512/",
  autoisms: "https://github.com/autoisms/AUTOISMS",
  forti: "https://github.com/annoeyed/Forti",
  kisa: "https://www.kisa.kr/402/form?postSeq=2463&lang_type=KO&page=1",
  askPaper: "https://www.koreascience.kr/article/CFKO202521043204569.view",
  askNews: "https://dhnews.co.kr/news/view/1065579718844184",
};

// 고객사 이름은 공개 페이지이므로 업종으로만 표기
const engagements: { group: string; title: string; period: string; points: string[] }[] = [
  {
    group: "Deployments",
    title: "CrowdStrike Falcon EDR deployment, AI startup",
    period: "Nov 2026 – present",
    points: [
      "Handled the introduction and PoC myself, then the deployment for company endpoints in Korea and overseas; wrote the deployment plan",
    ],
  },
  {
    group: "Deployments",
    title: "CrowdStrike Falcon EDR and Next-Gen SIEM deployment, enterprise IT services company",
    period: "Nov 2026 – present",
    points: ["EPP/EDR deployment and first-line technical support for a security monitoring platform upgrade"],
  },
  {
    group: "PoCs and proposals",
    title: "CrowdStrike Falcon EPP/EDR PoCs (3)",
    period: "Dec 2026, planned",
    points: ["Server EPP (2), corporate PC endpoints (1)"],
  },
  {
    group: "PoCs and proposals",
    title: "EPP/EDR RFP response, e-commerce company",
    period: "Sep – Nov 2026",
    points: [
      "Proposal work and technical documents (security requirement answers, deployment and Jamf guides); handled the customer's PoC questions",
    ],
  },
  {
    group: "PoCs and proposals",
    title: "Chrome Enterprise Premium PoC, food manufacturer",
    period: "Jul – Aug 2026",
    points: ["Verified the PoC test items and contributed to the results report"],
  },
  {
    group: "Support and documentation",
    title: "",
    period: "",
    points: [
      "Technical responses for 5 prospective customers: written answers, proposal reviews, competitive comparisons, emergency install support",
      "Multi-OS sensor deployment guide, PoC scenarios, and an internal CrowdStrike platform session",
    ],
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
    note: "Excellence Award, MEGATHON 2026 (MegazoneCloud internal hackathon, 40 teams). AI and backend.",
    summary:
      "An AI assistant on Amazon Bedrock that turns cloud security findings into ISMS-P audit responses.",
    points: [
      "Built the AI and backend: Bedrock (Claude) integration, RAG and prompt design, and the API",
      "Re-evaluates risk from auditor-style Q&A and drafts remediation plans and reports, with human approval before any change",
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
      "SSH/Ansible checks and bulk remediation with backups, regression alerts, and PDF/Excel/JSON reports",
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
    note: "Honorable Mention, KISA Integrated Hackathon for Cybersecurity Talent Development. Project lead.",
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

// 섹션: 넓은 화면에서는 왼쪽에 제목, 오른쪽에 내용 (이력서와 같은 2단 구조)
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-[var(--line)] py-10 md:grid-cols-[10.5rem_1fr] md:gap-10">
      <h2 className="text-[15px] font-semibold text-[var(--accent)]">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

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

    window.location.href = `mailto:nykim727@gmail.com?subject=${subject}&body=${body}`;
    form.reset();
  };

  const field =
    "rounded-md border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-[15px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)]";

  return (
    <main
      style={PALETTE[theme] as CSSProperties}
      className="min-h-screen bg-[var(--bg)] text-[17px] leading-[1.65] text-[var(--body)] transition-colors duration-300 motion-reduce:transition-none [&_a:focus-visible]:rounded-sm [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-[var(--accent)] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-[var(--accent)]"
    >
      <div className="mx-auto max-w-4xl px-6 pb-20">
        {/* Top bar */}
        <div className="flex justify-end pt-6">
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="rounded-full border border-[var(--line)] px-3 py-1 text-[13px] text-[var(--muted)] hover:text-[var(--ink)]"
          >
            {isDark ? "Light theme" : "Dark theme"}
          </button>
        </div>

        {/* Hero */}
        <header className="flex flex-col-reverse gap-8 pt-10 pb-14 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-[38rem]">
            <h1 className="text-[2.75rem] leading-[1.1] font-semibold tracking-tight text-[var(--ink)] md:text-6xl">
              Nayeon Kim
            </h1>
            <p className="mt-4 text-xl text-[var(--ink)] md:text-[22px]">
              Security Solution Engineer at MegazoneCloud
            </p>
            <p className="mt-4">
              I work with customers on CrowdStrike Falcon, from introductions and PoCs to
              deployment and technical support. CrowdStrike Certified Falcon Administrator
              (CCFA).
            </p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              <TextLink href="mailto:nykim727@gmail.com">nykim727@gmail.com</TextLink>
              <TextLink href="https://www.linkedin.com/in/nykim727">LinkedIn</TextLink>
              <TextLink href="https://github.com/annoeyed">GitHub</TextLink>
            </p>
          </div>

          {/* Memoji: 원본 이미지에서 얼굴 부분만 보이도록 잘라서 표시 */}
          <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-3xl bg-white ring-1 ring-[var(--line)] md:w-40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/KakaoTalk_20251211_203532349_02.png"
              alt="Nayeon's memoji"
              className="absolute max-w-none select-none"
              style={{ width: "153.6%", left: "-24.8%", top: "-66.75%" }}
            />
          </div>
        </header>

        <Section title="About">
          <p className="max-w-[65ch]">
            I&apos;ve been interested in where security and AI meet since college, when I
            researched multi‑agent LLM systems at TAIS Lab and received the Outstanding Paper
            Award at KIPS ASK 2025 as first author. Now I work on endpoint security with
            CrowdStrike Falcon at MegazoneCloud.
          </p>
        </Section>

        <Section title="Experience">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="text-lg font-semibold text-[var(--ink)]">MegazoneCloud</h3>
            <p className="text-[15px] text-[var(--muted)] tabular-nums">
              Feb 2026 – present{tenure ? ` (${tenure})` : ""}
            </p>
          </div>
          <p className="text-[var(--ink)]">Security Solution Engineer, HALO ISV Security Solution Unit</p>
          <p className="mt-1 text-[15px] text-[var(--muted)]">
            CrowdStrike Falcon since Jun 2026: customer introductions, PoCs, deployments, and
            technical support.
          </p>

          <div className="mt-8 space-y-8">
            {GROUPS.map((g) => (
              <div key={g}>
                <h4 className="mb-3 text-[15px] font-semibold text-[var(--ink)]">{g}</h4>
                <div className="space-y-4">
                  {engagements
                    .filter((e) => e.group === g)
                    .map((e, i) => (
                      <div key={e.title || `${g}-${i}`}>
                        {e.title && (
                          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                            <p className="font-medium text-[var(--ink)]">{e.title}</p>
                            <p className="text-[15px] text-[var(--muted)] tabular-nums">{e.period}</p>
                          </div>
                        )}
                        <ul className="mt-1 max-w-[65ch] list-disc space-y-1 pl-5 marker:text-[var(--muted)]">
                          {e.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Projects">
          <div className="space-y-9">
            {projects.map((p) => (
              <article key={p.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-lg font-semibold text-[var(--ink)]">{p.name}</h3>
                  <p className="text-[15px] text-[var(--muted)] tabular-nums">{p.period}</p>
                </div>
                <p className="text-[15px] text-[var(--muted)]">{p.note}</p>
                <p className="mt-2 max-w-[65ch] text-[var(--ink)]">{p.summary}</p>
                <ul className="mt-1 max-w-[65ch] list-disc space-y-1 pl-5 marker:text-[var(--muted)]">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <p className="mt-2 flex flex-wrap gap-x-5 text-[15px]">
                  {p.links.map((l) => (
                    <TextLink key={l.href + l.label} href={l.href}>
                      {l.label}
                    </TextLink>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section title="Skills">
          <dl className="space-y-2">
            {skills.map((s) => (
              <div key={s.label} className="grid gap-x-6 sm:grid-cols-[10rem_1fr]">
                <dt className="text-[15px] text-[var(--muted)]">{s.label}</dt>
                <dd className="text-[var(--ink)]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Certifications and awards">
          <ul className="space-y-3">
            {credentials.map((a) => (
              <li key={a.text} className="grid gap-x-6 sm:grid-cols-[6rem_1fr]">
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
        </Section>

        <Section title="Education">
          <div className="space-y-5">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-semibold text-[var(--ink)]">Sungshin Women&apos;s University</h3>
                <p className="text-[15px] text-[var(--muted)] tabular-nums">Mar 2021 – Aug 2025</p>
              </div>
              <p>B.S. in Convergence Security Engineering</p>
            </div>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-semibold text-[var(--ink)]">TAIS Lab, undergraduate researcher</h3>
                <p className="text-[15px] text-[var(--muted)] tabular-nums">Oct 2024 – Sep 2025</p>
              </div>
              <p>Multi‑agent LLM systems: architecture, scalability, and security.</p>
            </div>
          </div>
        </Section>

        <Section title="Contact">
          <dl className="space-y-2">
            {[
              { k: "Email", v: <TextLink href="mailto:nykim727@gmail.com">nykim727@gmail.com</TextLink> },
              { k: "LinkedIn", v: <TextLink href="https://www.linkedin.com/in/nykim727">in/nykim727</TextLink> },
              { k: "GitHub", v: <TextLink href="https://github.com/annoeyed">@annoeyed</TextLink> },
              { k: "Discord", v: <span className="text-[var(--ink)]">an.noeyed</span> },
            ].map((row) => (
              <div key={row.k} className="grid gap-x-6 sm:grid-cols-[6rem_1fr]">
                <dt className="text-[15px] text-[var(--muted)]">{row.k}</dt>
                <dd>{row.v}</dd>
              </div>
            ))}
          </dl>

          <form
            onSubmit={handleContactSubmit}
            className="mt-8 grid max-w-xl gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5"
          >
            <p className="text-[15px] text-[var(--muted)]">
              Send a message. This opens your email app with the message filled in.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1 text-[14px] text-[var(--muted)]">
                Name
                <input name="name" type="text" placeholder="Your name" className={field} />
              </label>
              <label className="flex flex-col gap-1 text-[14px] text-[var(--muted)]">
                Email
                <input name="email" type="email" placeholder="you@example.com" className={field} />
              </label>
            </div>
            <label className="flex flex-col gap-1 text-[14px] text-[var(--muted)]">
              Message
              <textarea name="message" rows={3} className={`resize-none ${field}`} />
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="rounded-full bg-[var(--accent)] px-5 py-2 text-[15px] font-medium text-[var(--bg)] hover:opacity-90"
              >
                Write email
              </button>
              <TextLink href="https://calendar.app.google/3YPAYcPyYAySSu8N6">Book a call</TextLink>
            </div>
          </form>
        </Section>
      </div>
    </main>
  );
}
