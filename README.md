# 🧪 STLC vs AISTLC — Playwright + OpenAI + SauceDemo Demonstration Project

[![Playwright](https://img.shields.io/badge/Playwright-v1.45.0-45ba4b?style=for-the-badge&logo=playwright)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o-412991?style=for-the-badge&logo=openai)](https://openai.com/)
[![SauceDemo](https://img.shields.io/badge/AUT-SauceDemo-E23B2D?style=for-the-badge)](https://www.saucedemo.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

A **portfolio-quality, interview-ready** project that shows — side by side — how software testing is done the **traditional way (STLC)** versus the **AI-powered way (AISTLC)**.

> 💡 **In plain English:** This repo tests a real shopping website ([SauceDemo](https://www.saucedemo.com/)) twice — once using classic hand-written test scripts, and once using ChatGPT-style AI that writes the test plan, designs test cases, generates fake data, watches the results, and even tells you whether it's safe to release. It's a "before and after" picture of what AI does to QA (Quality Assurance) work.

---

## 📑 Table of Contents
1. [🧭 What is STLC?](#1--what-is-stlc)
2. [🤖 What is AISTLC?](#2--what-is-aistlc)
3. [❓ Why Add AI to Testing?](#3--why-ai-is-integrated-into-the-testing-lifecycle)
4. [🔌 How OpenAI Powers Every Phase](#4--how-openai-is-used-across-all-9-phases)
5. [🗺️ Architecture Diagram](#5--architecture-diagram)
6. [📁 Folder Structure](#6--folder-structure)
7. [⚙️ Installation Steps](#7--installation-steps)
8. [▶️ Running STLC Tests](#8--running-stlc-tests)
9. [▶️ Running AISTLC Tests](#9--running-aistlc-tests)
10. [📊 Sample Outputs & Reports](#10--sample-outputs--generated-reports)
11. [⚔️ STLC vs AISTLC Comparison Table](#11--stlc-vs-aistlc-comparison-table)
12. [✅ Benefits & ⚠️ Limitations](#12--benefits-and-limitations)
13. [🔄 How the AISTLC Workflow Works](#13--how-this-projects-aistlc-workflow-works)
14. [✍️ Author](#14--author)

---

## 1. 🧭 What is STLC?

**STLC (Software Testing Life Cycle)** is the old-school, human-driven way of testing software. Think of it as a QA engineer doing everything by hand, step by step.

- 📄 **Requirements** → A person reads the specs document and figures out, manually, what needs to be tested.
- 📝 **Test Plans & Cases** → Written by hand in Excel sheets, Jira, or plain text docs.
- 🗂️ **Test Data** → Either typed directly into scripts or kept in static files someone maintains.
- ✅/❌ **Pass/Fail Checks** → Rigid, black-and-white checks like *"does the title say 'Products'?"* — nothing in between.
- 🐛 **Bug Triage** → Engineers manually read error logs, screenshots, and stack traces to figure out what went wrong.

> 🧑‍💻 **Layman's takeaway:** STLC is like a human librarian who reads every book, checks every fact, and writes every report by hand — thorough, but slow and repetitive.

---

## 2. 🤖 What is AISTLC?

**AISTLC (AI-Augmented Software Testing Life Cycle)** takes those same 9 stages of testing and hands the repetitive, brainy parts over to AI (like ChatGPT/GPT-4o), while humans focus on reviewing and decision-making.

| # | Phase | 🤖 What the AI Does |
|---|-------|----------------------|
| 1 | **Requirement Analysis** | Reads plain-English requirements and automatically breaks them into Functional, Non-Functional, Given/When/Then criteria, edge cases, and risks. |
| 2 | **Test Planning** | Instantly drafts a structured test plan — scope, risk matrix, entry/exit criteria. |
| 3 | **Test Design** | Writes Positive, Negative, Boundary, Security, and Accessibility test cases automatically. |
| 4 | **Test Data Generation** | Creates realistic fake data — including tricky stuff like SQL injection & XSS attack strings — for security testing. |
| 5 | **Execution Analysis** | Acts like a "Senior QA Architect," reviewing test run logs and giving a **Confidence Score (0–100%)**. |
| 6 | **Visual Validation** | Uses AI "vision" to check screenshots for broken layouts, missing images, or poor color contrast. |
| 7 | **Defect Classification** | Automatically labels bugs by Severity & Priority, explains the likely root cause, and even suggests a code fix. |
| 8 | **Regression Analysis** | Compares today's test run to previous runs to spot flaky (unreliable) tests. |
| 9 | **Executive Closure Report** | Summarizes everything into a final **Go / No-Go** release recommendation. |

> 🧑‍💻 **Layman's takeaway:** AISTLC is like giving that same librarian a super-smart assistant who can read, plan, write, double-check, and summarize everything in seconds — the human just reviews and signs off.

---

## 3. ❓ Why AI is Integrated into the Testing Lifecycle

- ⚡ **Speed** — Cuts planning, designing, and data-prep time by **90%+**.
- 🕵️ **Better Coverage** — Humans tend to focus on the "happy path." AI automatically thinks up edge cases, security attacks (SQLi, XSS), and boundary conditions people often forget.
- 🛡️ **Less Flakiness Confusion** — AI quickly tells you if a test failed because of a *real bug* or just a *shaky/unstable test script*.
- 📈 **Data-Driven Decisions** — Instead of a gut-feeling "looks good to me," releases are backed by a quantified score.

---

## 4. 🔌 How OpenAI is Used Across All 9 Phases

All AI calls run through one reusable engine so nothing is duplicated:

- 🧩 **`openai/client.ts`** — the central connector to OpenAI.
- 📜 **`openai/provider.ts`** — loads reusable prompt templates (`prompts/*.txt`) and fills in the blanks (like page names or error logs).
- 🔁 **Auto-Retry** — if OpenAI is rate-limited (`HTTP 429`) or the network hiccups, it retries automatically with backoff.
- 🧪 **Offline Demo Mode** — no API key? No problem. Leave `OPENAI_API_KEY` blank or set `AI_MOCK_MODE=true` and the project uses realistic pre-built AI responses — perfect for demos, interviews, or CI pipelines without internet access.

---

## 5. 🗺️ Architecture Diagram

```mermaid
graph TD
    subgraph AUT [Application Under Test]
        SD[SauceDemo E-Commerce Application]
    end

    subgraph POM [Page Object Model Layer]
        LP[LoginPage.ts]
        IP[InventoryPage.ts]
        PP[ProductPage.ts]
        CP[CartPage.ts]
        CK[CheckoutPage.ts]
    end

    subgraph STLC [Traditional STLC Tests]
        T1[login.spec.ts]
        T2[addToCart.spec.ts]
        T3[checkout.spec.ts]
        T4[regression.spec.ts]
    end

    subgraph AISTLC [AI-Augmented AISTLC Engine]
        P1[1. Requirement Analyzer]
        P2[2. Test Planner]
        P3[3. Test Case Generator]
        P4[4. Test Data Generator]
        P5[5. Execution Evaluator]
        P6[6. Visual Evaluator]
        P7[7. Defect Classifier]
        P8[8. Regression Analyzer]
        P9[9. Closure Report Generator]
    end

    subgraph OpenAI [OpenAI Integration Layer]
        OC[OpenAI Client & Retry Logic]
        PL[Prompt Template Loader]
    end

    SD --- POM
    POM --- STLC
    POM --- AISTLC
    AISTLC --> PL
    PL --> OC
    OC -->|JSON & Markdown Reports| OUT[Reports & Test Data Artifacts]
```

---

## 6. 📁 Folder Structure

```text
STLC-vs-AISTLC-SauceDemo/
├── .env                              # 🔐 Environment configuration
├── .env.example                      # 📋 Template environment file
├── package.json                      # 📦 Dependencies & NPM scripts
├── playwright.config.ts              # ⚙️ Playwright multi-project config
├── tsconfig.json                     # 🔧 TypeScript strict configuration
├── pages/                            # 🧱 Page Object Model (POM)
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── ProductPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── stlc/                         # 🧍 Part 1: Traditional STLC Suite
│   │   ├── login.spec.ts
│   │   ├── addToCart.spec.ts
│   │   ├── checkout.spec.ts
│   │   └── regression.spec.ts
│   └── aistlc/                       # 🤖 Part 2: 9 AISTLC Lifecycle Phases
│       ├── requirementAnalysis.spec.ts
│       ├── testPlanning.spec.ts
│       ├── testDesign.spec.ts
│       ├── testDataGeneration.spec.ts
│       ├── executionAnalysis.spec.ts
│       ├── visualValidation.spec.ts
│       ├── defectClassification.spec.ts
│       ├── regressionAnalysis.spec.ts
│       └── closureReport.spec.ts
├── openai/                           # 🔌 Reusable OpenAI Client Engine
│   ├── client.ts
│   ├── config.ts
│   └── provider.ts
├── ai/                                # 🧠 Phase-Specific AI Services
│   ├── requirementAnalyzer.ts
│   ├── testPlanner.ts
│   ├── testCaseGenerator.ts
│   ├── testDataGenerator.ts
│   ├── executionEvaluator.ts
│   ├── visualEvaluator.ts
│   ├── defectClassifier.ts
│   ├── regressionAnalyzer.ts
│   └── closureReportGenerator.ts
├── prompts/                           # 💬 Reusable Prompt Templates (.txt)
│   ├── requirement.txt
│   ├── planning.txt
│   ├── testcase.txt
│   ├── testdata.txt
│   ├── execution.txt
│   ├── visual.txt
│   ├── defect.txt
│   ├── regression.txt
│   └── closure.txt
├── reports/                           # 📊 Generated HTML, JSON & MD Reports
├── screenshots/                       # 🖼️ Captured Visual Snapshots
└── testdata/                          # 🎲 Synthetic AI-Generated JSON Data
```

---

## 7. ⚙️ Installation Steps

1. **📥 Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/STLC-vs-AISTLC-SauceDemo.git
   cd STLC-vs-AISTLC-SauceDemo
   ```

2. **📦 Install Node Dependencies**
   ```bash
   npm install
   ```

3. **🌐 Install Playwright Browsers**
   ```bash
   npx playwright install --with-deps chromium
   ```

4. **🔑 Configure Environment Variables**
   Copy `.env.example` to `.env`. Adding an OpenAI API key is **optional** — leave it blank to run in offline/demo mode:
   ```bash
   cp .env.example .env
   ```

---

## 8. ▶️ Running STLC Tests

Run the traditional, hand-written Playwright suite against SauceDemo:
```bash
npm run test:stlc
```

View the generated traditional HTML report:
```bash
npm run report
```

---

## 9. ▶️ Running AISTLC Tests

Run all 9 AI-powered testing phases:
```bash
npm run test:aistlc
```

Or run **both** STLC and AISTLC together for a full side-by-side benchmark:
```bash
npm test
```

---

## 10. 📊 Sample Outputs & Generated Reports

Running the AISTLC suite automatically fills the `reports/` and `testdata/` folders with:

- 📄 **`AI_Requirement_Analysis_Report.md`** — Functional, Non-Functional, Acceptance Criteria, Edge Cases, Risk Map.
- 📄 **`AI_Test_Plan.md`** — Strategy, scope, risk matrix, entry/exit criteria.
- 📄 **`AI_Test_Cases.md`** + **`ai_test_cases.json`** — Positive, Negative, Boundary, Security & Accessibility test cases.
- 📄 **`AI_Test_Data.md`** + **`ai_test_data.json`** — Valid/invalid usernames, boundary profiles, SQLi & XSS payloads.
- 📄 **`AI_Execution_Evaluation_Report.md`** + **`.json`** — Senior QA Architect verdict with a **Confidence Score**.
- 📄 **`AI_Visual_Quality_Report.md`** + **`.json`** — Layout, image, and WCAG accessibility scoring.
- 📄 **`AI_Defect_Analysis_Report.md`** — Severity, Priority, Root Cause, Suggested Fix, Risk.
- 📄 **`AI_Regression_Report.md`** — Flaky test detection and build-over-build stability trend.
- 📄 **`AI_Closure_Report.md`** + **`STLC_vs_AISTLC_Comparison_Dashboard.md`** — Executive summary and final **Go/No-Go** call.

---

## 11. ⚔️ STLC vs AISTLC Comparison Table

| Lifecycle Phase | 🧍 Traditional STLC | 🤖 AI-Augmented AISTLC |
| :--- | :--- | :--- |
| **1. Requirement Analysis** | Manual review of docs; edge cases often missed | Automated breakdown into Given/When/Then & risk matrices |
| **2. Test Planning** | Manual strategy docs — can take days | Instant AI test plan with quantified risk scoring |
| **3. Test Design** | Hand-authored scripts/spreadsheets | Auto-generated Positive, Negative, Security & Accessibility scenarios |
| **4. Test Data Generation** | Hardcoded or manually built files | Dynamic synthetic data, including SQLi & XSS payloads |
| **5. Execution Analysis** | Rigid pass/fail checks; manual log reading | AI "Senior QA Architect" confidence scoring & log triage |
| **6. Visual Validation** | Manual spot-checks or brittle pixel diffs | AI vision review of layout, contrast & visibility |
| **7. Defect Classification** | Manual triage of severity/priority/root cause | Instant AI classification + suggested code fix |
| **8. Regression Analysis** | Manual tracking of flaky failures over builds | Automated flaky-test & reliability audits |
| **9. Closure Sign-Off** | Manual report compilation before release | Instant executive report with Go/No-Go recommendation |

---

## 12. ✅ Benefits and ⚠️ Limitations

### ✅ Key Benefits
- 🚀 **End-to-End Speed** — Full QA prep cycle shrinks from days to minutes.
- 🧱 **Consistency** — Page Object Model (POM) keeps the UI automation clean while AI handles the "thinking" work.
- 🎤 **Interview & Presentation Ready** — Clear separation of prompts, AI services, and Playwright specs makes it easy to review each piece independently.

### ⚠️ Known Limitations
- 💸 **LLM Rate Limits & Token Costs** — Live OpenAI calls need an active API key/quota (mitigated with retry logic + offline demo mode).
- 🎯 **AI Doesn't Replace Deterministic Checks** — AI should *support*, not replace, hard assertions like `expect(cartBadge).toHaveText("1")`, which remain essential for zero-false-positive reliability.

---

## 13. 🔄 How This Project's AISTLC Workflow Works

Running `npm run test:aistlc` triggers a fully automated 9-phase pipeline:

```mermaid
sequenceDiagram
    autonumber
    actor QA as QA Engineer
    participant FW as Playwright AISTLC Specs
    participant AI as AI Services (ai/*.ts)
    participant OAI as OpenAI Client & Prompts
    participant SD as SauceDemo Web App
    participant FS as Local File System (reports/ & testdata/)

    QA->>FW: Run `npm run test:aistlc`
    
    Note over FW,OAI: Phase 1 & 2: Requirement Analysis & Test Planning
    FW->>AI: analyzeRequirement("User purchases product")
    AI->>OAI: Generate Functional/Non-Functional breakdown
    OAI-->>FS: Write `reports/AI_Requirement_Analysis_Report.md` & `AI_Test_Plan.md`

    Note over FW,FS: Phase 3 & 4: Test Design & Synthetic Data Generation
    FW->>AI: generateTestCases() & generateTestData()
    AI->>OAI: Request structured JSON test suites & synthetic data
    OAI-->>FS: Write `testdata/ai_test_cases.json` & `testdata/ai_test_data.json`

    Note over FW,SD: Phase 5 & 6: Live Execution & Visual Validation
    FW->>SD: Execute Playwright POM actions (Login -> Add to Cart -> Checkout)
    SD-->>FW: Return UI status, duration, logs & full-page screenshot
    FW->>AI: evaluateExecution(logs, duration) & evaluateVisualQuality(screenshot)
    AI->>OAI: Senior QA Architect & Vision evaluation
    OAI-->>FS: Write `AI_Execution_Evaluation_Report.md` & `AI_Visual_Quality_Report.md`

    Note over FW,FS: Phase 7, 8 & 9: Defect Triage, Regression & Closure
    FW->>AI: classifyDefect() & analyzeRegression()
    AI->>OAI: Classify severity/priority & compare build stability
    FW->>AI: generateClosureReport(metrics)
    AI->>OAI: Synthesize final composite score & release recommendation
    OAI-->>FS: Write `AI_Closure_Report.md` & `STLC_vs_AISTLC_Comparison_Dashboard.md`
```

### 🔍 Step-by-Step Workflow Breakdown

1. **💬 Prompt Template Decoupling (`prompts/*.txt`)**
   - Prompts aren't hardcoded into the app logic. Each phase has its own template, and `PromptProvider` (`openai/provider.ts`) plugs in live details (page names, run durations, failure traces) at runtime.

2. **🧠 Phases 1–4 — Autonomous Preparation & Data Synthesis**
   - Before any browser even opens, the AI reads plain-English requirements and extracts structured **Given/When/Then** acceptance criteria (`AI_Requirement_Analysis_Report.md`).
   - It then designs multi-dimensional test cases (`AI_Test_Cases.md`) and generates synthetic test data (`ai_test_data.json`) — including valid users *and* negative security probes like SQL injection (`' OR '1'='1`) and XSS strings.

3. **🖥️ Phases 5–6 — Intelligent Runtime Verification & Vision Inspection**
   - Playwright drives SauceDemo through strictly typed Page Object Model classes (`pages/`).
   - Execution logs and response times are fed to the virtual Senior QA Architect (`ai/executionEvaluator.ts`), which returns a numeric **Confidence Score (0–100%)**.
   - Simultaneously, full-page screenshots (`screenshots/saucedemo_inventory.png`) are evaluated for visual alignment, broken images, and WCAG accessibility contrast.

4. **🚦 Phases 7–9 — Automated Triage & Release Governance**
   - If something fails (e.g. the `locked_out_user` scenario), `DefectClassifier` automatically assigns a Priority (`P1–P4`) and Severity (`Critical–Low`), explains the likely root cause, and suggests a developer fix (`AI_Defect_Analysis_Report.md`).
   - Finally, everything is rolled up into an executive **AI Closure Report** and a **Master Comparison Dashboard**, delivering an instant **Go / No-Go Release Recommendation**.

---

## 14. ✍️ Author

**Saran Kumar**
*Quality Engineering & AI Automation Specialist*

📁 Demonstration Repository: STLC vs AISTLC on SauceDemo, built with Playwright + OpenAI + TypeScript