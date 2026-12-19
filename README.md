# AccioRole

**Summon the right role. One career profile, a tailored resume for every job.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![Status: In Development](https://img.shields.io/badge/Status-In%20Development-orange.svg)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen.svg)](https://github.com/reenanms/AccioRole/pulls)

> [!NOTE]
> AccioRole is in early development. The app currently serves an "under construction" page, and the features below describe the MVP being built.

## Overview

### The Problem

Tailoring a resume to each job works, but doing it by hand is slow and error-prone. You copy an old file, rewrite the same bullet points, guess which keywords matter, and repeat. Before long you have a folder of conflicting versions, and your best achievements are scattered across all of them.

### The Solution

AccioRole is a **single source of truth** for your career data. Record your full professional history once, then generate a focused, ATS-friendly resume for each job you apply to. Every resume draws on the same master profile, so an update made once is available to every resume you generate next.

## Core Features

### Master Profile

Your complete career timeline in one place: companies, titles, dates, education, certifications, projects, and skills. Achievements are stored as atomic bullet points, each tagged with relevant keywords so it can be selected and reused independently.

### Job Tailoring

Paste a job link or description. AccioRole extracts the key requirements, selects your most relevant experience, and adapts the wording to match the role. It only works with what is in your profile and **never invents experience**.

### ATS-Optimized PDF

Export a clean, well-structured PDF that applicant tracking systems can parse. Each generated version is saved and linked to the job it was created for.

## How It Works

```mermaid
flowchart LR
    A["Master Data"] --> B["Job Input"]
    B --> C["Keyword Matching"]
    C --> D["ATS PDF"]
```

1. **Master Data:** Add your career history to your master profile.
2. **Job Input:** Paste the link or description of a job you want.
3. **Keyword Matching:** AccioRole matches the job's requirements to your bullet points, then selects and rewords the best fits.
4. **ATS PDF:** Download the tailored resume, saved with the job it targets.

## Roadmap

### MVP

- [ ] Master Profile
- [ ] Job Tailoring
- [ ] ATS-optimized PDF generation with version history per job

### Next: LinkedIn Auto-Sync

- [ ] Automatically update your LinkedIn profile whenever you add a role, course, certification, or achievement

AccioRole remains the master record, and LinkedIn follows it.

### Later: Application Tracking

- [ ] Track which resume version was sent to each job
- [ ] Show a match score for each resume and job pair

## Tech Stack

<!-- TODO: Replace each TBD with the chosen technology. Remove rows that don't apply.
  Frontend:       framework, styling
  Backend:        API, background jobs
  Database:       engine, ORM
  AI / Matching:  model provider, keyword extraction
  PDF Generation: rendering library
  Hosting:        platform, CI/CD
-->

| Layer          | Technology |
| -------------- | ---------- |
| Frontend       | TBD        |
| Backend        | TBD        |
| Database       | TBD        |
| AI / Matching  | TBD        |
| PDF Generation | TBD        |
| Hosting        | TBD        |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.9 or later
- npm

### Installation

```bash
git clone https://github.com/reenanms/AccioRole.git
cd AccioRole
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Contributing

Contributions are welcome. For larger changes, please [open an issue](https://github.com/reenanms/AccioRole/issues) first to discuss the idea.

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for details.
