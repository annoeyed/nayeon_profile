"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

type Theme = "light" | "dark";

export default function Home() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const namespace = "nayeon-portfolio";
    const key = "visits";

    fetch(`https://api.countapi.xyz/hit/${namespace}/${key}`)
      .then((res) => res.json())
      .then((data) => {
        if (typeof data?.value === "number") {
          setViews(data.value);
        }
      })
      .catch(() => {
        // ignore errors, just don't show the counter
      });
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

  return (
    <main
      className={`min-h-screen ${
        isDark ? "bg-black text-zinc-50" : "bg-white text-zinc-900"
      } transition-colors duration-300`}
    >
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col px-6 py-16">
        {/* Hero */}
        <header className="flex-1">
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm font-medium tracking-[0.24em] text-zinc-400 uppercase">
              AI SECURITY · AUTONOMOUS SYSTEMS
            </div>
            {views !== null && (
              <div className="text-[11px] text-zinc-500">
                Visitors&nbsp;·&nbsp;{views.toLocaleString()}
              </div>
            )}
          </div>

          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight">
            Nayeon Kim
          </h1>

          <p className="mt-4 max-w-xl text-base md:text-lg text-zinc-400 leading-relaxed">
            Graduate student exploring how intelligent systems break —
            and how to make autonomous robots and vehicles fail safely.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <span className="rounded-full border border-zinc-700 px-4 py-1.5 text-xs font-medium text-zinc-200">
              AI Security
            </span>
            <span className="rounded-full border border-zinc-700 px-4 py-1.5 text-xs font-medium text-zinc-200">
              Autonomous Driving
            </span>
            <span className="rounded-full border border-zinc-700 px-4 py-1.5 text-xs font-medium text-zinc-200">
              Multi‑Agent Systems
            </span>
          </div>

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-zinc-700/80 px-3 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:bg-zinc-900/60"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isDark ? "bg-zinc-300" : "bg-zinc-700"
              }`}
            />
            <span>{isDark ? "Dark mode" : "Light mode"}</span>
          </button>
        </header>

        {/* Main content blocks */}
        <section className="space-y-10 border-t border-zinc-800 pt-10 text-sm md:text-base">
          {/* About */}
          <div className="space-y-2">
            <h2 className="text-zinc-200">About</h2>
            <p className="max-w-2xl text-zinc-400 leading-relaxed">
              I&apos;m a graduate student researching AI security and multi‑agent systems,
              with a growing focus on securing autonomous robots and autonomous driving software.
              I care about the small details where safety, security, and real‑world behavior meet.
            </p>
          </div>

          {/* Focus */}
          <div className="space-y-3">
            <h2 className="text-zinc-200">Focus areas</h2>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                  Autonomous systems
                </p>
                <p className="text-zinc-400">
                  Security for autonomous robots and autonomous driving software.
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                  Software &amp; code
                </p>
                <p className="text-zinc-400">
                  Software and code security in safety‑critical automotive systems.
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                  AI &amp; MAS security
                </p>
                <p className="text-zinc-400">
                  Robust multi‑agent systems and AI behavior under adversarial conditions.
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                  Hardware‑aware
                </p>
                <p className="text-zinc-400">
                  Learning from experts in hardware security and embedded platforms.
                </p>
              </div>
            </div>
          </div>

          {/* Current work */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h2 className="text-zinc-200">Current work</h2>
              <span className="rounded-full border border-zinc-700 px-3 py-1 text-[11px] font-medium text-zinc-300">
                AUTOISMS
              </span>
            </div>
            <p className="max-w-2xl text-zinc-400 leading-relaxed">
              I&apos;m currently working on AUTOISMS, a project related to security in automotive
              and autonomous systems. I&apos;m interested in how we can design, observe, and
              evaluate these systems so that security issues are surfaced early — before they
              become safety problems on the road.
            </p>
          </div>

          {/* Collaboration */}
          <div className="space-y-2">
            <h2 className="text-zinc-200">Collaboration</h2>
            <p className="max-w-2xl text-zinc-400 leading-relaxed">
              I&apos;m looking to collaborate on security for autonomous robots and autonomous
              driving software — from threat modeling and attack simulations to secure coding
              and evaluation of AI‑driven components. I&apos;d especially love to learn from
              people with deep experience in hardware security and embedded systems.
            </p>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6 border-t border-zinc-800 pt-6 text-sm">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium tracking-[0.22em] text-zinc-500 uppercase">
                Contact
              </span>
              <div className="flex flex-col gap-1 text-zinc-300">
                <span>
                  Email ·{" "}
                  <a
                    href="mailto:nykim727@gmail.com"
                    className="underline underline-offset-4"
                  >
                    nykim727@gmail.com
                  </a>
                </span>
                <span>
                  GitHub ·{" "}
                  <a
                    href="https://github.com/annoeyed"
                    className="underline underline-offset-4"
                  >
                    @annoeyed
                  </a>
                </span>
                <span>
                  LinkedIn ·{" "}
                  <a
                    href="https://linkedin.com/in/annoeyed"
                    className="underline underline-offset-4"
                  >
                    @annoeyed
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
              className="mt-2 grid gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4"
            >
              <div className="flex flex-col gap-1">
                <label htmlFor="name" className="text-xs text-zinc-400">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  className="rounded-md border border-zinc-800 bg-transparent px-3 py-2 text-sm text-inherit outline-none focus:border-zinc-500"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-xs text-zinc-400">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="rounded-md border border-zinc-800 bg-transparent px-3 py-2 text-sm text-inherit outline-none focus:border-zinc-500"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="message" className="text-xs text-zinc-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="Tell me a bit about what you'd like to discuss."
                  className="resize-none rounded-md border border-zinc-800 bg-transparent px-3 py-2 text-sm text-inherit outline-none focus:border-zinc-500"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-zinc-100 px-4 py-2 text-xs font-medium text-black transition hover:bg-zinc-200"
                >
                  Send email via your mail app
                </button>
                <span className="text-[11px] text-zinc-500">
                  Opens your default email client with a pre‑filled message.
                </span>
              </div>
            </form>

            {/* Scheduling placeholder */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium tracking-[0.22em] text-zinc-500 uppercase">
                Meet
              </span>
              <p className="max-w-2xl text-xs text-zinc-400 leading-relaxed">
                If you&apos;d like to schedule a call or meeting, you can use my calendar link
                below. I usually respond within a day.
              </p>
              <a
                href="https://calendar.app.google/3YPAYcPyYAySSu8N6"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center justify-center rounded-full border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-zinc-500"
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