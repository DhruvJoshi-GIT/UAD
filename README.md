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

| Verb | What it does |
|---|---|
| **Measure** | Computes fairness metrics across protected groups — demographic parity gap, disparate impact ratio, FNR difference, calibration gap |
| **Flag** | Surfaces disparities with plain-language explanations and severity badges |
| **Fix** | Maps each issue to a concrete, one-click mitigation (rebalance, threshold shift, proxy review, human review) and re-audits to show the delta |

The final audit output is stakeholder-ready: before/after numbers, top risks, top fixes
applied, export buttons.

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
