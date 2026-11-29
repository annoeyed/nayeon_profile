"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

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
    title: "CrowdStrike Falcon EDR deployment — AI startup",
    period: "Nov 2026 – Present",
    points: [
      "Handled the introduction and PoC myself, then the deployment for company endpoints in Korea and overseas; wrote the deployment plan",
    ],
  },
  {
    group: "Deployments",
    title: "CrowdStrike Falcon EDR + Next-Gen SIEM deployment — enterprise IT services company",
    period: "Nov 2026 – Present",
    points: ["EPP/EDR deployment and first-line technical support for a security monitoring platform upgrade"],
  },
  {
    group: "PoCs & proposals",
    title: "CrowdStrike Falcon EPP/EDR PoCs (3)",
    period: "Dec 2026 – Planned",
    points: ["Server EPP (2), corporate PC endpoints (1)"],
  },
  {
    group: "PoCs & proposals",
    title: "EPP/EDR RFP response — e-commerce company",
    period: "Sep – Nov 2026",
    points: [
      "Proposal work and technical documents (security requirement answers, deployment and Jamf guides); handled the customer's PoC questions",
    ],
  },
  {
    group: "PoCs & proposals",
    title: "Chrome Enterprise Premium PoC — food manufacturer",
    period: "Jul – Aug 2026",
    points: ["Verified the PoC test items and contributed to the results report"],
  },
  {
    group: "Support & enablement",
    title: "",
    period: "",
    points: [
      "Technical responses for 5 prospective customers — written answers, proposal reviews, competitive comparisons, emergency install support",
      "Multi-OS sensor deployment guide, PoC scenarios, and an internal CrowdStrike platform session",
    ],
  },
];

const GROUPS = ["Deployments", "PoCs & proposals", "Support & enablement"];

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
    note: "Excellence Award, MEGATHON 2026 (MegazoneCloud, 40 teams) · AI & backend",
    summary:
      "An AI assistant on Amazon Bedrock that turns cloud security findings into ISMS-P audit responses.",
    points: [
      "Built the AI and backend: Bedrock (Claude) integration, RAG and prompt design, and the API",
      "Re-evaluates risk from auditor-style Q&A and drafts remediation plans and reports, with human approval before any change",
    ],
    links: [{ label: "Event recap", href: LINKS.megathon }],
  },
  {
    name: "AUTOISMS",
    period: "Jan – Feb 2026",
    note: "Excellent Project Award, Hyundai AutoEver Mobility SW School · PL",
    summary:
      "Automated vulnerability checks and remediation for Ubuntu and Rocky Linux servers, based on the KISA guide (U-01 – U-67).",
    points: [
      "Led the team as PL across planning, design, and development",
      "SSH/Ansible checks and bulk remediation with backups, regression alerts, and PDF/Excel/JSON reports",
    ],
    links: [{ label: "GitHub", href: LINKS.autoisms }],
  },
  {
    name: "Forticode",
    period: "Jul – Aug 2025",
    note: "3rd KISIA Information Security Developer Hackathon · PL",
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
    note: "Honorable Mention, KISA Integrated Hackathon for Cybersecurity Talent Development · PL",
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
  { label: "Cloud & AI", value: "AWS, Amazon Bedrock, LLM / RAG" },
  { label: "Development", value: "Python, PowerShell, Bash, Docker, Ansible" },
  { label: "OS", value: "Windows, macOS, Linux" },
];

const credentials: { date: string; text: string; links?: Link[] }[] = [
  { date: "Nov 2026", text: "CrowdStrike Certified Falcon Administrator (CCFA)" },
  { date: "Jun 2026", text: "Excellent Project Award — Hyundai AutoEver Mobility SW School (AUTOISMS, PL)" },
  {
    date: "May 2026",
    text: "Excellence Award — MEGATHON 2026, MegazoneCloud (HALO Assessor)",
    links: [{ label: "Article", href: LINKS.megathon }],
  },
  {
    date: "May 2025",
    text: "Outstanding Paper Award — KIPS ASK 2025, first author (multi-agent systems survey)",
    links: [
      { label: "Paper", href: LINKS.askPaper },
      { label: "Article", href: LINKS.askNews },
    ],
  },
  {
    date: "Dec 2024",
    text: "Honorable Mention — KISA Integrated Hackathon for Cybersecurity Talent Development (Bosolbosol, PL)",
    links: [{ label: "Press release", href: LINKS.kisa }],
  },
];

export default function Home() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [tenure, setTenure] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
    setTenure(formatTenure(monthsSinceStart(new Date())));
  }, []);

  const isDark = theme === "dark";
  const muted = isDark ? "text-zinc-400" : "text-zinc-600";
  const heading = isDark ? "text-zinc-200" : "text-zinc-900";
  const label = "text-xs font-medium tracking-wide text-zinc-500 uppercase";
  const border = isDark ? "border-zinc-800" : "border-zinc-200";
  const chip = isDark ? "border-zinc-700 text-zinc-200" : "border-zinc-300 text-zinc-700";
  const linkCls = `text-xs underline underline-offset-4 ${
    isDark ? "text-zinc-300 hover:text-white" : "text-zinc-700 hover:text-black"
  }`;

  const renderLinks = (links?: Link[]) =>
    links && links.length > 0 ? (
      <span className="ml-2 inline-flex flex-wrap gap-3">
        {links.map((l) => (
          <a key={l.href + l.label} href={l.href} target="_blank" rel="noreferrer" className={linkCls}>
            {l.label} ↗
          </a>
        ))}
      </span>
    ) : null;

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

  return (
    <main
      className={`min-h-screen ${
        isDark ? "bg-black text-zinc-50" : "bg-white text-zinc-900"
      } transition-colors duration-300`}
    >
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col px-6 py-16">
        {/* Hero */}
        <header className="flex-1">
          <div className="mt-6 flex items-start justify-between gap-6">
            <div>
              <div className="text-sm font-medium tracking-[0.24em] text-zinc-500 uppercase">
                Security Solution Engineer · CrowdStrike Falcon
              </div>

              <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight">
                Nayeon Kim
              </h1>

              <p className={`mt-4 max-w-xl text-base md:text-lg leading-relaxed ${muted}`}>
                Security engineer at MegazoneCloud, working on CrowdStrike Falcon from
                introduction and PoC to deployment.
              </p>
            </div>

            {/* Memoji: 원본 이미지에서 얼굴 부분만 보이도록 잘라서 표시 */}
            <div
              className={`relative aspect-square w-24 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 md:w-32 ${
                isDark ? "ring-zinc-800" : "ring-zinc-200"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/KakaoTalk_20251211_203532349_02.png"
                alt="Nayeon's memoji"
                className="absolute max-w-none select-none"
                style={{ width: "153.6%", left: "-24.8%", top: "-66.75%" }}
              />
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {["CrowdStrike Falcon · CCFA", "EDR / EPP", "Cloud Security (AWS)", "AI Security"].map(
              (tag) => (
                <span
                  key={tag}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium ${chip}`}
                >
                  {tag}
                </span>
              ),
            )}
          </div>

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className={`mt-8 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
              isDark
                ? "border-zinc-700/80 text-zinc-300 hover:border-zinc-500 hover:bg-zinc-900/60"
                : "border-zinc-300 text-zinc-600 hover:border-zinc-400 hover:bg-zinc-100"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${isDark ? "bg-zinc-300" : "bg-zinc-700"}`}
            />
            <span>{isDark ? "Dark mode" : "Light mode"}</span>
          </button>
        </header>

        {/* Main content blocks */}
        <section className={`mt-12 space-y-12 border-t pt-10 text-sm md:text-base ${border}`}>
          {/* About */}
          <div className="space-y-2">
            <h2 className={heading}>About</h2>
            <p className={`max-w-2xl leading-relaxed ${muted}`}>
              I&apos;ve been interested in where security and AI meet since college, when I
              researched multi‑agent LLM systems at TAIS Lab and received the Outstanding Paper
              Award at KIPS ASK 2025 as first author. Now I work on endpoint security with
              CrowdStrike Falcon at MegazoneCloud.
            </p>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h2 className={heading}>Experience</h2>
            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium">MegazoneCloud</p>
                <p className="text-xs text-zinc-500">
                  Feb 2026 – Present{tenure ? ` · ${tenure}` : ""}
                </p>
              </div>
              <p className={`text-sm ${muted}`}>
                Security Solution Engineer · HALO ISV Security Solution Unit
              </p>
              <p className={`max-w-2xl pt-1 text-sm leading-relaxed ${muted}`}>
                Since Jun 2026 I&apos;ve covered CrowdStrike Falcon — customer introductions, PoCs,
                deployments, and technical support.
              </p>
            </div>
            <div className={`space-y-7 border-l pl-4 ${border}`}>
              {GROUPS.map((g) => (
                <div key={g} className="space-y-4">
                  <p className="text-[11px] font-medium tracking-[0.18em] text-zinc-500 uppercase">
                    {g}
                  </p>
                  {engagements
                    .filter((e) => e.group === g)
                    .map((e, i) => (
                      <div key={e.title || `${g}-${i}`} className="space-y-1">
                        {e.title && (
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-sm font-medium">{e.title}</p>
                            <p className="text-xs text-zinc-500">{e.period}</p>
                          </div>
                        )}
                        <ul
                          className={`max-w-2xl list-disc space-y-0.5 pl-5 text-sm leading-relaxed ${muted}`}
                        >
                          {e.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-4">
            <h2 className={heading}>Selected projects</h2>
            <div className="space-y-6">
              {projects.map((p) => (
                <div key={p.name} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium">
                      {p.name}
                      {renderLinks(p.links)}
                    </p>
                    <p className="text-xs text-zinc-500">{p.period}</p>
                  </div>
                  <p className={label}>{p.note}</p>
                  <p className={`max-w-2xl leading-relaxed ${muted}`}>{p.summary}</p>
                  <ul className={`max-w-2xl list-disc space-y-0.5 pl-5 leading-relaxed ${muted}`}>
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-3">
            <h2 className={heading}>Skills</h2>
            <ul className="space-y-1.5">
              {skills.map((s) => (
                <li key={s.label} className="grid gap-1 md:grid-cols-[10rem_1fr] md:gap-3">
                  <span className="text-xs leading-6 font-medium text-zinc-500">{s.label}</span>
                  <span className={muted}>{s.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications & awards */}
          <div className="space-y-3">
            <h2 className={heading}>Certifications &amp; awards</h2>
            <ul className="space-y-1.5">
              {credentials.map((a) => (
                <li key={a.text} className="grid grid-cols-[5.5rem_1fr] gap-3">
                  <span className="text-xs leading-6 text-zinc-500">{a.date}</span>
                  <span className={muted}>
                    {a.text}
                    {renderLinks(a.links)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className={heading}>Education</h2>
            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium">Sungshin Women&apos;s University</p>
                <p className="text-xs text-zinc-500">Mar 2021 – Aug 2025</p>
              </div>
              <p className={`text-sm ${muted}`}>B.S. in Convergence Security Engineering</p>
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium">TAIS Lab · Undergraduate Researcher</p>
                <p className="text-xs text-zinc-500">Oct 2024 – Sep 2025</p>
              </div>
              <p className={`max-w-2xl text-sm leading-relaxed ${muted}`}>
                Multi‑agent LLM systems — architecture, scalability, and security.
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className={`flex flex-col gap-6 border-t pt-6 text-sm ${border}`}>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium tracking-[0.22em] text-zinc-500 uppercase">
                Contact
              </span>
              <div className={`flex flex-col gap-1 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                <span>
                  Email ·{" "}
                  <a href="mailto:nykim727@gmail.com" className="underline underline-offset-4">
                    nykim727@gmail.com
                  </a>
                </span>
                <span>
                  GitHub ·{" "}
                  <a href="https://github.com/annoeyed" className="underline underline-offset-4">
                    @annoeyed
                  </a>
                </span>
                <span>
                  LinkedIn ·{" "}
                  <a
                    href="https://www.linkedin.com/in/nykim727"
                    className="underline underline-offset-4"
                  >
                    in/nykim727
                  </a>
                </span>
                <span>
                  Discord · <span className="font-mono">an.noeyed</span>
                </span>
              </div>
            </div>

            {/* Simple contact form (opens email client) */}
            <form
              onSubmit={handleContactSubmit}
              className={`mt-2 grid gap-3 rounded-2xl border p-4 ${
                isDark ? "border-zinc-800/80 bg-zinc-900/40" : "border-zinc-200 bg-zinc-50"
              }`}
            >
              <div className="flex flex-col gap-1">
                <label htmlFor="name" className="text-xs text-zinc-500">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  className={`rounded-md border bg-transparent px-3 py-2 text-sm text-inherit outline-none focus:border-zinc-500 ${border}`}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-xs text-zinc-500">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className={`rounded-md border bg-transparent px-3 py-2 text-sm text-inherit outline-none focus:border-zinc-500 ${border}`}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="message" className="text-xs text-zinc-500">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="Tell me a bit about what you'd like to discuss."
                  className={`resize-none rounded-md border bg-transparent px-3 py-2 text-sm text-inherit outline-none focus:border-zinc-500 ${border}`}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="submit"
                  className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-medium transition ${
                    isDark
                      ? "bg-zinc-100 text-black hover:bg-zinc-200"
                      : "bg-zinc-900 text-white hover:bg-zinc-700"
                  }`}
                >
                  Send email via your mail app
                </button>
                <span className="text-[11px] text-zinc-500">
                  Opens your default email client with a pre‑filled message.
                </span>
              </div>
            </form>

            {/* Scheduling */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium tracking-[0.22em] text-zinc-500 uppercase">
                Meet
              </span>
              <p className={`max-w-2xl text-xs leading-relaxed ${muted}`}>
                If you&apos;d like to schedule a call or meeting, you can use my calendar link
                below. I usually respond within a day.
              </p>
              <a
                href="https://calendar.app.google/3YPAYcPyYAySSu8N6"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex w-fit items-center justify-center rounded-full border px-4 py-2 text-xs font-medium transition hover:border-zinc-500 ${chip}`}
              >
                Open Google Calendar
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
