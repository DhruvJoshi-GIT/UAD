# Unbiased AI Decision (UAD)

> Measure, flag, and fix harmful bias before it impacts real people.

UAD is a fairness-audit prototype for automated decision systems (hiring, lending,
healthcare, insurance, education). It inspects **data sets and software models** for
hidden unfairness, surfaces disparities across protected groups, and turns each finding
into a plain-language fix — before those decisions reach real applicants.

---

## The problem

Computer programs now make life-changing decisions about who gets a job, a bank loan,
or medical care. When those programs learn from flawed or unfair historical data, they
repeat and amplify those exact same discriminatory mistakes. The harm often stays
invisible until it reaches real people — by then the scale is already large.

The root issue is threefold:

1. **Bias is hidden.** Single-attribute checks (e.g. gender alone) miss intersectional
   and proxy-driven discrimination.
2. **Teams lack a shared language.** Data scientists, compliance officers, and product
   leads each describe fairness differently.
3. **Detection is not action.** Even when bias is found, translating it into a concrete,
   auditable fix is manual and inconsistent.

## The solution

UAD wraps three verbs into one product surface — **Measure**, **Flag**, **Fix** —
matching the objective's exact language.

| Verb | What the user sees | Under the hood |
|---|---|---|
| **Measure** | Overall fairness score, group-by-group approval rates, parity and disparate-impact metrics | Demographic parity gap, disparate impact ratio, FNR difference, calibration gap |
| **Flag** | Issue list with plain-language explanations and severity badges | Rules engine maps metric thresholds to human-readable warnings |
| **Fix** | Action cards with one-click apply + re-audit | Recommendation engine maps issue types to concrete mitigations (rebalance, threshold shift, proxy review, human review) |

The final audit summary is stakeholder-ready: before/after numbers, top risks, top fixes
applied, export buttons.

## Screens

The UI is eight screens, each intentionally small so it maps 1:1 to a Google Stitch
prompt when the design is reconstructed in Stitch.

| Route | Purpose |
|---|---|
| `/` | Landing — pitch, CTAs, "how it works" |
| `/start` | Choose upload vs demo dataset |
| `/upload` | Drag-drop CSV + optional model file |
| `/mapping` | Tell UAD which column plays which role |
| `/dashboard` | Measure / Flag / Fix tabs with metrics and issues |
| `/issues/:id` | Drill into a single flagged issue |
| `/recommendations` | Action cards per issue |
| `/summary` | Before/after audit summary + export |

## Tech stack

```mermaid
flowchart LR
    user([User / Auditor])

    subgraph Browser["Browser — in scope for this task"]
      direction TB
      vite["Vite dev server"]
      react["React 19 + TypeScript"]
      router["React Router v6"]
      tailwind["Tailwind CSS v3"]
      pages["8 page components"]
      components["Shared components<br/>MetricCard · GroupComparison<br/>IssueBadge · ActionCard · Layout"]
      mock[("src/mockData.ts<br/>mock metrics, issues,<br/>groups, columns")]

      vite --> react
      react --> router
      router --> pages
      pages --> components
      pages --> mock
      tailwind -. styles .-> components
      tailwind -. styles .-> pages
    end

    subgraph Future["Future backend — out of scope"]
      direction TB
      stitch["Google Stitch<br/>(design source)"]
      antigravity["AI Studio Build / Antigravity<br/>(app generation)"]
      firebase["Firebase Auth + Firestore"]
      storage["Firebase Storage<br/>(CSV + model files)"]
      engine["Fairness engine<br/>(metrics + rules + recs)"]
      deploy["Cloud Run deployment"]
    end

    user --> vite
    stitch -. rebuild of .-> pages
    pages -. future API .-> engine
    engine -. persist .-> firebase
    engine -. read files .-> storage
    antigravity -. generates .-> engine
    antigravity -. deploys to .-> deploy

    classDef dim fill:#f5f5f5,stroke:#bbb,color:#777,stroke-dasharray:4 3
    class Future,stitch,antigravity,firebase,storage,engine,deploy dim
```

**In scope for this repo (UI only):** React + Vite + TypeScript + Tailwind + React Router, plus mock data. Backend, real metric computation, and deployment are out of scope.

## Getting started

```bash
npm install
npm run dev
# open http://localhost:5173/
```

## Project layout

```
UAD/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── vite.config.ts
├── README.md
└── src/
    ├── main.tsx              # router + root render
    ├── App.tsx               # route table
    ├── index.css             # tailwind directives
    ├── mockData.ts           # all mock metrics, issues, groups, columns
    ├── components/
    │   ├── Layout.tsx        # header + footer shell
    │   ├── MetricCard.tsx
    │   ├── GroupComparison.tsx
    │   ├── IssueBadge.tsx
    │   └── ActionCard.tsx
    └── pages/
        ├── Landing.tsx
        ├── Start.tsx
        ├── Upload.tsx
        ├── Mapping.tsx
        ├── Dashboard.tsx
        ├── IssueDetails.tsx
        ├── Recommendations.tsx
        └── Summary.tsx
```

## Status

UI-only reference implementation. No backend wired. Next step is to reconstruct each
screen in Google Stitch using the components in `src/` as a visual spec.
