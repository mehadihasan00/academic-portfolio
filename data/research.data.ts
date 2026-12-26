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

// data/research.data.ts
//
// Research and publications shown on the home page.
// Optional fields (marked `?`) are simply hidden when left out.

export type PublicationItem = {
  title: string;
  authors: string[];
  status: string; // e.g. "Under review", "Accepted", "Published"
  venue?: string; // conference or journal name
  year?: string;
  summary: string;
  abstract?: string;
  results?: {
    label: string;
    note: string;
    bars: { name: string; value: number; highlight?: boolean }[];
  };
  keywords?: string[];
  github?: string;
  pdf?: string;
  links?: { label: string; href: string }[];
};

// Latest first. To add a paper, copy one { ... } block to the top of this list.
// Only title, authors, status and summary are required.
export const publications: PublicationItem[] = [
  {
    title:
      "Predicting NISQA Speech-Quality Scores for Bangla Regional Dialect Recordings: Generalization to Unseen Dialect Subsets",
    authors: ["Ahadul Islam Alif", "Md. Mehadi Hasan", "Nibir Hasan Munna"],
    status: "Manuscript",
    // venue: "Conference or journal name",
    // year: "2027",
    summary:
      "Can a model estimate speech-quality scores for recordings from dialect subsets it has never heard? We tested this on 15,008 clips from ten regions of Bangladesh.",
    abstract:
      "We computed NISQA v2 scores for every clip in the Ben-10 corpus and found significant quality differences across its ten regional subsets. We then predicted the overall score from audio alone, comparing MFCC and spectral features with WavLM embeddings. Random splits overestimated how well handcrafted features generalize, while a ridge regressor on an early WavLM layer stayed accurate on unseen subsets. The targets are NISQA estimates, not listener ratings.",
    results: {
      label: "R² on unseen dialect subsets",
      note: "Leave-one-dialect-out evaluation. Higher is better.",
      bars: [
        { name: "WavLM layer 1 + Ridge", value: 0.79, highlight: true },
        { name: "MFCC features + XGBoost", value: 0.42 },
      ],
    },
    keywords: [
      "Speech quality",
      "Bangla dialects",
      "WavLM",
      "NISQA",
      "Out-of-distribution generalization",
    ],
    github: "https://github.com/MehadiWritesCode",
    pdf: "/papers/Bangla_Dialect_NISQA_Score_Prediction.pdf",
    // links: [{ label: "DOI", href: "https://doi.org/..." }],
  },
];
