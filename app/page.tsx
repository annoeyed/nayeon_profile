"use client";

import { useEffect, useRef, useState } from "react";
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

const PALETTE: Record<Theme, Record<string, string>> = {
  light: {
    "--bg": "#ffffff",
    "--soft": "#f2f4f6",
    "--ink": "#191f28",
    "--body": "#4e5968",
    "--muted": "#6b7684",
    "--line": "#e5e8eb",
    "--soft-2": "#e8ebee",
    "--accent": "#087a8c",
    "--accent-ink": "#ffffff",
  },
  dark: {
    "--bg": "#101114",
    "--soft": "#1b1d22",
    "--ink": "#f2f4f6",
    "--body": "#b0b8c1",
    "--muted": "#8b95a1",
    "--line": "#2a2d33",
    "--soft-2": "#26292f",
    "--accent": "#3cc3d6",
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

const highlights: { label: string; big: string; small: string }[] = [
  { label: "Certification", big: "CCFA", small: "CrowdStrike Certified Falcon Administrator, Nov 2026" },
  { label: "Deployments", big: "2 in progress", small: "CrowdStrike Falcon EDR" },
  { label: "PoCs", big: "3 planned", small: "EPP/EDR, Dec 2026" },
];

// 고객 대응 순서 (실제 순서가 있는 내용이라 단계 번호를 붙임)
const steps: { title: string; text: string }[] = [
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
const workGroups: {
  title: string;
  items: { title: string; period: string; text: string }[];
}[] = [
  {
    title: "Deployments",
    items: [
      {
        title: "CrowdStrike Falcon EDR, AI startup",
        period: "Nov 2026 – present",
        text: "Handled the introduction and PoC myself, then the deployment for about 330 Windows and macOS endpoints in Korea and overseas. Wrote the deployment plan: OS-specific rollout (MDM and installer package) and a staged switch from detection to prevention.",
      },
      {
        title: "CrowdStrike Falcon EDR and Next-Gen SIEM, enterprise IT services company",
        period: "Nov 2026 – present",
        text: "Involved from the proposal stage. EPP/EDR deployment and first-line technical support within a consortium.",
      },
    ],
  },
  {
    title: "PoCs and proposals",
    items: [
      {
        title: "CrowdStrike Falcon EPP/EDR PoCs (3)",
        period: "Dec 2026, planned",
        text: "Server EPP on AWS EC2 (2) and corporate PC endpoints (1). Agreed on scope and success criteria and wrote technical response materials.",
      },
      {
        title: "EPP/EDR RFP response, e-commerce company",
        period: "Sep – Nov 2026",
        text: "Answered and documented 61 security requirements, wrote sensor deployment and Jamf integration guides, and handled PoC questions.",
      },
      {
        title: "Chrome Enterprise Premium PoC, food manufacturer",
        period: "Jul – Aug 2026",
        text: "Validated every test item and contributed to the results report.",
      },
    ],
  },
  {
    title: "Support and documentation",
    items: [
      {
        title: "Sensor setup and console configuration",
        period: "2026",
        text: "Install and uninstall scripts (Windows/Linux), prevention and update policies, firewall allowlists, and API clients.",
      },
      {
        title: "Prospective customers (5)",
        period: "Sep – Nov 2026",
        text: "Written answers, proposal reviews, and emergency install support.",
      },
      {
        title: "Competitive battle cards",
        period: "2026",
        text: "Falcon Endpoint battle cards against five competitors: differentiators, likely objections and answers, and proposal structure.",
      },
      {
        title: "Attack reproduction",
        period: "2026",
        text: "Reproduced attack techniques such as LSASS dumping with Atomic Red Team, then wrote up how Falcon detected them.",
      },
      {
        title: "Test environment and guides",
        period: "2026",
        text: "Built a multi-OS test environment on AWS, wrote the sensor deployment guide and PoC scenarios, and ran an internal CrowdStrike intro session.",
      },
    ],
  },
];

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
      "Re-evaluates risk from auditor-style Q&A, with human approval before any change",
    ],
    links: [{ label: "Event article", href: LINKS.megathon }],
  },
  {
    name: "AUTOISMS",
    period: "Jan – Feb 2026",
    note: "Excellent Project Award, Hyundai AutoEver Mobility SW School. Project lead.",
    summary:
      "Automated vulnerability checks and remediation for Ubuntu and Rocky Linux servers (KISA U-01 – U-67).",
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
  { label: "Security solutions", items: ["CrowdStrike Falcon (EPP, EDR)", "Chrome Enterprise Premium"] },
  { label: "Cloud and AI", items: ["AWS", "Amazon Bedrock", "LLM / RAG"] },
  { label: "Development", items: ["Python", "PowerShell", "Bash", "Docker", "Ansible"] },
  { label: "OS", items: ["Windows", "macOS", "Linux"] },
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

// 화면에 들어올 때 한 번만 부드럽게 나타남
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// 애플처럼 섹션마다 배경을 번갈아 깔고(흰색 ↔ 연회색), 카드는 그 반대 색으로 테두리 없이 구분
function Band({
  id,
  tone,
  children,
  className = "",
}: {
  id?: string;
  tone: "plain" | "tint";
  children: ReactNode;
  className?: string;
}) {
  const vars =
    tone === "tint"
      ? { background: "var(--soft)", "--card": "var(--bg)", "--chip": "var(--soft)" }
      : { background: "var(--bg)", "--card": "var(--soft)", "--chip": "var(--bg)" };
  return (
    <section id={id} style={vars as CSSProperties} className={`scroll-mt-14 py-24 md:py-36 ${className}`}>
      <div className="mx-auto max-w-6xl px-6">{children}</div>
    </section>
  );
}

function SectionTitle({ title, lead }: { title: string; lead?: ReactNode }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <h2 className="text-[36px] leading-[1.12] font-bold tracking-[-0.03em] text-[var(--ink)] md:text-[56px]">
        {title}
      </h2>
      {lead && <p className="mt-4 max-w-2xl text-[17px] text-[var(--muted)] md:text-[19px]">{lead}</p>}
    </Reveal>
  );
}

function Pill({ href, children, solid = false }: { href: string; children: ReactNode; solid?: boolean }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={
        solid
          ? "inline-flex items-center rounded-full bg-[var(--accent)] px-6 py-3 text-[16px] font-semibold text-[var(--accent-ink)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          : "inline-flex items-center rounded-full bg-[var(--soft)] px-6 py-3 text-[16px] font-semibold text-[var(--ink)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
      }
    >
      {children}
    </a>
  );
}

function SmallLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 rounded-full bg-[var(--chip)] px-3.5 py-1.5 text-[14px] font-semibold text-[var(--accent)] transition-transform hover:scale-[1.04]"
    >
      {children}
      <span aria-hidden className="text-[12px]">
        ↗
      </span>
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

  return (
    <div
      id="top"
      style={PALETTE[theme] as CSSProperties}
      className="min-h-screen bg-[var(--bg)] text-[17px] leading-[1.6] text-[var(--body)] transition-colors duration-300 [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-[var(--accent)] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-[var(--accent)]"
    >
      {/* Navigation */}
      <header className="sticky top-0 z-20 bg-[color-mix(in_srgb,var(--bg)_78%,transparent)] backdrop-blur-xl backdrop-saturate-150">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-6">
          <a href="#top" className="text-[17px] font-bold tracking-[-0.01em] text-[var(--ink)]">
            Nayeon Kim
          </a>
          <div className="flex items-center gap-5 text-[14px] font-medium md:gap-8">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`text-[var(--body)] hover:text-[var(--ink)] ${n.href === "#contact" ? "hidden" : "hidden sm:inline"}`}
              >
                {n.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="rounded-full bg-[var(--soft)] px-3 py-1.5 text-[13px] font-semibold text-[var(--body)] hover:text-[var(--ink)]"
            >
              {isDark ? "Light" : "Dark"}
            </button>
            <a
              href="#contact"
              className="rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--accent-ink)]"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="pt-14 pb-20 text-center md:pt-20 md:pb-28">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              {/* Memoji: 라이트 모드에서는 배경 없이 그대로, 다크 모드에서는 흰 원 안에. 마우스를 올리면 살짝 흔들림 */}
              <div className="icon-hover mx-auto w-fit">
                <div
                  className={`icon-float relative h-[220px] w-[220px] overflow-hidden md:h-[280px] md:w-[280px] ${
                    isDark ? "rounded-full bg-white" : ""
                  }`}
                  style={{ animationDuration: "6s" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/KakaoTalk_20251211_203532349_02.png"
                    alt="Nayeon's memoji"
                    className="absolute max-w-none select-none"
                    style={
                      isDark
                        ? { width: "139.6%", left: "-18%", top: "-56.1%" }
                        : { width: "153.6%", left: "-24.8%", top: "-66.75%" }
                    }
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-6 text-[17px] font-semibold text-[var(--accent)] md:text-[19px]">
                Nayeon Kim, Security Solution Engineer
              </p>
              <h1 className="mx-auto mt-4 max-w-[15ch] text-[46px] leading-[1.06] font-bold tracking-[-0.04em] text-[var(--ink)] md:text-[84px]">
                From first briefing to working deployment.
              </h1>
            </Reveal>

            <Reveal delay={240}>
              <p className="mx-auto mt-7 max-w-[34rem] text-[18px] text-[var(--body)] md:text-[22px] md:leading-[1.5]">
                I help customers adopt CrowdStrike Falcon at MegazoneCloud, from introductions and PoCs to
                deployment and technical support.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Pill href={`mailto:${EMAIL}`} solid>
                  Email me
                </Pill>
                <Pill href="#work">See my work</Pill>
              </div>
            </Reveal>

            {/* Highlights: 큰 글씨 하나 + 작은 설명 */}
            <div className="mt-20 grid gap-4 text-left md:mt-28 md:grid-cols-3">
              {highlights.map((h, i) => (
                <Reveal key={h.big} delay={i * 100}>
                  <div className="h-full rounded-[28px] bg-[var(--soft)] p-7 md:p-9">
                    <p className="text-[15px] font-semibold text-[var(--muted)]">{h.label}</p>
                    <p className="mt-2 text-[34px] leading-tight font-bold tracking-[-0.03em] text-[var(--ink)] md:text-[40px]">
                      {h.big}
                    </p>
                    <p className="mt-2 text-[15px] text-[var(--muted)]">{h.small}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* How I work */}
        <Band tone="tint">
          <SectionTitle
            title="How I work with customers."
            lead="Four stages, from the first meeting to day-to-day support."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="h-full rounded-[28px] bg-[var(--card)] p-7 md:p-8">
                  <p className="text-[44px] leading-none font-bold tracking-[-0.04em] text-[var(--accent)] tabular-nums">
                    {i + 1}
                  </p>
                  <h3 className="mt-8 text-[24px] font-bold tracking-[-0.03em] text-[var(--ink)]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6]">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Band>

        {/* Work */}
        <Band id="work" tone="plain">
          <SectionTitle
            title="What I'm working on."
            lead={
              <>
                MegazoneCloud, HALO ISV Security Solution Unit. Feb 2026 – present
                {tenure ? ` (${tenure})` : ""}. CrowdStrike Falcon since Jun 2026.
              </>
            }
          />
          <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
            {workGroups.map((g, gi) => (
              <Reveal key={g.title} delay={gi * 80} className={gi === 2 ? "lg:col-span-2" : ""}>
                <div className="h-full rounded-[28px] bg-[var(--card)] p-7 md:p-10">
                  <div className="flex items-center gap-4">
                    <h3 className="text-[24px] font-bold tracking-[-0.03em] text-[var(--ink)] md:text-[28px]">
                      {g.title}
                    </h3>
                  </div>
                  <div className={`mt-7 grid gap-x-10 gap-y-7 ${gi === 2 ? "md:grid-cols-2" : ""}`}>
                    {g.items.map((it) => (
                      <div key={it.title}>
                        <p className="text-[14px] font-semibold text-[var(--muted)] tabular-nums">
                          {it.period}
                        </p>
                        <p className="mt-1 text-[18px] leading-snug font-semibold text-[var(--ink)]">
                          {it.title}
                        </p>
                        <p className="mt-2 text-[16px]">{it.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Band>

        {/* Projects */}
        <Band id="projects" tone="tint">
          <SectionTitle
            title="Things I've built."
            lead="Hackathon and school projects, mostly as project lead."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={(i % 2) * 100}>
                <article className="flex h-full flex-col rounded-[28px] bg-[var(--card)] p-7 md:p-10">
                  <p className="text-[14px] font-semibold text-[var(--muted)] tabular-nums">{p.period}</p>
                  <h3 className="mt-1 text-[30px] font-bold tracking-[-0.03em] text-[var(--ink)]">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-[var(--accent)]">{p.note}</p>
                  <p className="mt-5 text-[18px] leading-snug font-semibold text-[var(--ink)]">{p.summary}</p>
                  <ul className="mt-4 space-y-2 text-[16px]">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-2 pt-7">
                    {p.links.map((l) => (
                      <SmallLink key={l.href + l.label} href={l.href}>
                        {l.label}
                      </SmallLink>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Band>

        {/* Awards */}
        <Band id="awards" tone="plain">
          <SectionTitle title="Certifications and awards." />
          <Reveal>
            <div className="rounded-[28px] bg-[var(--card)] px-7 py-4 md:px-10 md:py-6">
              <ul>
                {credentials.map((a) => (
                  <li key={a.text} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[7rem_1fr]">
                    <span className="text-[15px] font-semibold text-[var(--muted)] tabular-nums">
                      {a.date}
                    </span>
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="text-[17px] font-semibold text-[var(--ink)]">{a.text}</span>
                      {a.links?.map((l) => (
                        <SmallLink key={l.href + l.label} href={l.href}>
                          {l.label}
                        </SmallLink>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Band>

        {/* Skills and education */}
        <Band tone="tint">
          <SectionTitle title="Skills and education." />
          <div className="grid gap-4 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[28px] bg-[var(--card)] p-7 md:p-10">
                <h3 className=" text-[26px] font-bold tracking-[-0.03em] text-[var(--ink)]">Skills</h3>
                <div className="mt-6 space-y-5">
                  {skills.map((s) => (
                    <div key={s.label}>
                      <p className="text-[14px] font-semibold text-[var(--muted)]">{s.label}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {s.items.map((it) => (
                          <span
                            key={it}
                            className="rounded-full bg-[var(--chip)] px-3.5 py-1.5 text-[15px] font-semibold text-[var(--ink)]"
                          >
                            {it}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="h-full rounded-[28px] bg-[var(--card)] p-7 md:p-10">
                <h3 className=" text-[26px] font-bold tracking-[-0.03em] text-[var(--ink)]">Education</h3>
                <div className="mt-6 space-y-7">
                  <div>
                    <p className="text-[14px] font-semibold text-[var(--muted)] tabular-nums">
                      Mar 2021 – Aug 2025
                    </p>
                    <p className="mt-1 text-[18px] font-semibold text-[var(--ink)]">
                      Sungshin Women&apos;s University
                    </p>
                    <p>B.S. in Convergence Security Engineering</p>
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[var(--muted)] tabular-nums">
                      Oct 2024 – Sep 2025
                    </p>
                    <p className="mt-1 text-[18px] font-semibold text-[var(--ink)]">
                      TAIS Lab, undergraduate researcher
                    </p>
                    <p>Multi‑agent LLM systems: architecture, scalability, and security</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Band>

        {/* Contact */}
        <Band id="contact" tone="plain" className="text-center">
          <Reveal>
            <h2 className="mx-auto max-w-[16ch] text-[40px] leading-[1.1] font-bold tracking-[-0.035em] text-[var(--ink)] md:text-[64px]">
              Questions? Send me an email.
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Pill href={`mailto:${EMAIL}`} solid>
                {EMAIL}
              </Pill>
              <Pill href={CALENDAR}>Book a call</Pill>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <SmallLink href={LINKEDIN}>LinkedIn</SmallLink>
              <SmallLink href={GITHUB}>GitHub</SmallLink>
            </div>
            <p className="mt-4 text-[14px] text-[var(--muted)]">Discord: an.noeyed</p>
          </Reveal>
        </Band>
      </main>

      <footer className="bg-[var(--soft)]">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-6 py-7 text-[13px] text-[var(--muted)]">
          <span>© 2026 Nayeon Kim</span>
          <span>Seoul, Korea</span>
        </div>
      </footer>
    </div>
  );
}
