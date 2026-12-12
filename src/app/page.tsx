
"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SiGithub } from "react-icons/si";

export default function Home() {
  const [copied, setCopied] = useState(false);

  const command = "npm install ferrovyn.js";

  async function copyCommand() {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#15131b] text-white">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
        <a href="./" className="text-2xl font-bold tracking-tight">
          ferrovyn<span className="text-violet-500">.js</span>
        </a>

        <nav className="flex items-center gap-6 text-sm font-medium text-zinc-400">
          <a href="./docs/" className="hover:text-white">
            Docs
          </a>

          <a href="./guide/" className="hover:text-white">
            Guide
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-white"
          >
            <Github size={22} />
          </a>
        </nav>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-24">
        <section className="w-full max-w-6xl text-center">
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Build something{" "}
            <span className="text-violet-500">
              extraordinary.
            </span>

            <span className="mt-2 block">
              Build with Ferrovyn.
            </span>
          </h1>

          <p className="mx-auto mt-10 max-w-3xl text-lg leading-relaxed text-zinc-400">
            ferrovyn.js is a powerful and intuitive Node.js
            library for interacting with the Ferrovyn API.
            Build bots, automate communities, and create
            unique experiences with ease.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
            <a
              href="./docs/"
              className="rounded-md bg-violet-600 px-6 py-3 font-medium transition-colors hover:bg-violet-500"
            >
              Documentation
            </a>

            <a
              href="./guide/"
              className="flex items-center gap-2 font-medium text-zinc-300 hover:text-white"
            >
              Guide
              <ArrowUpRight size={18} />
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-medium text-zinc-300 hover:text-white"
            >
              GitHub
              <ArrowUpRight size={18} />
            </a>
          </div>

          <button
            type="button"
            onClick={copyCommand}
            className="mx-auto mt-10 flex items-center gap-4 rounded-md border border-white/10 px-5 py-3 font-mono text-sm transition-colors hover:bg-white/5 sm:text-base"
          >
            <span className="text-violet-500">❯</span>

            <span>{command}</span>

            {copied ? (
              <Check size={19} className="text-green-400" />
            ) : (
              <Copy size={19} className="text-zinc-400" />
            )}
          </button>

          <p aria-live="polite" className="mt-3 h-5 text-sm text-zinc-400">
            {copied ? "Copied to clipboard!" : ""}
          </p>
        </section>
      </main>

      <footer className="border-t border-white/5 px-6 py-8 text-center text-sm text-zinc-500">
        <p>
          An official{" "}
          <a
            href="https://ferrovyn.com"
            className="text-violet-400 hover:text-violet-300"
          >
            Ferrovyn
          </a>{" "}
          developer project.
        </p>
      </footer>
    </div>
  );
}
