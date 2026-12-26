/*
 * Mehadi Hasan — Portfolio -  My personal portfolio
 * Copyright (C) 2026 Md. Mehadi Hasan
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Licensed under the GNU AGPL-3.0-only, with additional terms under
 * Section 7 of the AGPL-3.0. See LICENSE and NOTICE for details.
 *
 * Original Author: Md. Mehadi Hasan
 */

import { ArrowUpRight, ChevronDown, Download } from "lucide-react";
import SectionHeader from "@/ui/SectionHeader";
import { publications, type PublicationItem } from "@/data/research.data";

const OWN_NAME = "Md. Mehadi Hasan";
const VISIBLE_COUNT = 3;

const summaryClass =
  "flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-ink outline-none focus-visible:ring-2 focus-visible:ring-ink/40 [&::-webkit-details-marker]:hidden";

const actionClass = "btn-ghost !px-4 !py-2.5 w-full sm:w-auto";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function Results({
  results,
}: {
  results: NonNullable<PublicationItem["results"]>;
}) {
  return (
    <figure className="min-w-0 border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
      <figcaption className="text-sm font-medium text-ink">
        {results.label}
      </figcaption>
      <ul className="mt-4 space-y-4">
        {results.bars.map((bar) => (
          <li key={bar.name}>
            <div className="flex items-baseline justify-between gap-3 text-[13px]">
              <span className="min-w-0 text-muted">{bar.name}</span>
              <span className="font-semibold tabular-nums text-ink">
                {bar.value.toFixed(2)}
              </span>
            </div>
            <div
              aria-hidden
              className="mt-1.5 h-2 overflow-hidden rounded-full bg-soft"
            >
              <div
                className={`h-full rounded-full ${
                  bar.highlight ? "bg-ink" : "bg-ink/25"
                }`}
                style={{
                  width: `${Math.min(Math.max(bar.value, 0), 1) * 100}%`,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-faint">{results.note}</p>
    </figure>
  );
}

function PaperCard({ paper: p }: { paper: PublicationItem }) {
  const hasActions = p.github || p.pdf || p.links?.length;

  return (
    <article className="card min-w-0 break-words p-5 sm:p-8">
      <p className="flex flex-wrap items-center gap-2">
        <span className="chip">{p.status}</span>
        {(p.venue || p.year) && (
          <span className="text-[13px] text-faint">
            {[p.venue, p.year].filter(Boolean).join(", ")}
          </span>
        )}
      </p>

      <h3 className="mt-4 max-w-3xl font-display text-lg font-semibold leading-snug tracking-tight text-ink sm:text-2xl">
        {p.title}
      </h3>

      <p className="mt-3 text-[13px] leading-relaxed text-faint sm:text-sm">
        {p.authors.map((name, i) => (
          <span key={name}>
            {i > 0 && ", "}
            <span className={name === OWN_NAME ? "font-semibold text-ink" : ""}>
              {name}
            </span>
          </span>
        ))}
      </p>

      <div
        className={`mt-5 grid grid-cols-1 gap-6 lg:gap-8 ${
          p.results ? "lg:grid-cols-[1.15fr_1fr]" : ""
        }`}
      >
        <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
          {p.summary}
        </p>
        {p.results && <Results results={p.results} />}
      </div>

      {p.abstract && (
        <details className="group/abstract mt-5 border-t border-line pt-2">
          <summary className={summaryClass}>
            Abstract
            <ChevronDown
              aria-hidden
              size={15}
              className="transition-transform group-open/abstract:rotate-180"
            />
          </summary>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted">
            {p.abstract}
          </p>
        </details>
      )}

      {p.keywords && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.keywords.map((k) => (
            <li key={k} className="chip">
              {k}
            </li>
          ))}
        </ul>
      )}

      {hasActions && (
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className={actionClass}
            >
              <GithubIcon />
              GitHub
            </a>
          )}
          {p.pdf && (
            <a href={p.pdf} download className={actionClass}>
              <Download aria-hidden size={16} />
              Download PDF
            </a>
          )}
          {p.links?.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={actionClass}
            >
              {l.label}
              <ArrowUpRight aria-hidden size={14} />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export default function Research() {
  const latest = publications.slice(0, VISIBLE_COUNT);
  const older = publications.slice(VISIBLE_COUNT);

  return (
    <section className="section section-soft">
      <div className="container-x">
        <SectionHeader
          eyebrow="Research"
          title="Research & publications"
          description="Studies I've worked on, and what we found."
          className="mb-10"
        />

        <div className="space-y-5">
          {latest.map((p) => (
            <PaperCard key={p.title} paper={p} />
          ))}

          {older.length > 0 && (
            <details className="group/older">
              <summary
                className={`${summaryClass} justify-center rounded-full border border-line bg-surface`}
              >
                <span className="group-open/older:hidden">
                  Show {older.length} more
                </span>
                <span className="hidden group-open/older:inline">
                  Show less
                </span>
                <ChevronDown
                  aria-hidden
                  size={15}
                  className="transition-transform group-open/older:rotate-180"
                />
              </summary>
              <div className="mt-5 space-y-5">
                {older.map((p) => (
                  <PaperCard key={p.title} paper={p} />
                ))}
              </div>
            </details>
          )}
        </div>
      </div>
    </section>
  );
}
