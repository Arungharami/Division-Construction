# Division Construction — AI-Powered Construction Lead Management and Client Communication

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **"Build Smarter. Remodel Better. Manage Every Project With Confidence."**
> An applied Lead.AI integration prototype designed for modern residential contractors and developers in Los Angeles, California.

---

## 🔗 Project Links

*   **Live Demo (Production):** [https://division-construction.vercel.app](https://division-construction.vercel.app)
*   **Lead.AI Automation Engine:** [https://www.lead-ai.us](https://www.lead-ai.us)
*   **GitHub Repository:** [https://github.com/Arungharami/Division-Construction](https://github.com/Arungharami/Division-Construction)

---

## 📋 Project Summary

**Division Construction** is a polished, presentation-ready web application and AI-assisted lead management demonstration created for a luxury Los Angeles general contracting business. 

### 🚀 Positioning Statement
> *"Division Construction combines premium construction services with Lead.AI-powered inquiry capture, lead qualification, proposal communication, and pipeline management."*

### ⚠️ The Business Problem
1.  **Incomplete Project Inquiries:** Client messages from social media or email forms often lack crucial details (budget, timeline, permit status, architectural drafts), requiring time-consuming back-and-forth communication.
2.  **Slow Qualification Speeds:** During busy building cycles, contractors struggle to immediately identify and respond to high-value opportunities.
3.  **Complex Proposals:** Standard construction estimate templates, schedules of values, and exclusions are confusing for residential clients to understand.
4.  **Inefficient CRM Tools:** Small-to-medium construction companies need a streamlined, centralized lead-management pipeline without the complexity and expense of enterprise platforms.

### 💡 The Solution
*   **Structured Multi-Step Intake:** Captures complete project specifications (address, budget, timeline, plan readiness) upfront.
*   **Transparent Lead Scoring:** Evaluates project parameters against contractor capabilities.
*   **Priority Categorization:** Labels opportunities as Hot, Warm, or Cold with clear urgency scores.
*   **Automated Action Generation:** Recommends concrete next steps for the estimator (e.g., site visit preparation, phone call).
*   **Draft Follow-Up Generation:** Autogenerates customizable email responses matching the project type and category.
*   **Scope Simplification:** Parses detailed construction proposals into readable categories and client-ready summaries.
*   **Admin Lead Pipeline:** Organizes leads from initial intake through site visits, proposals, and project conversions.

---

## 🗺️ System Architecture

The workflow shows how user input undergoes rule-based evaluation, stages data locally, and prepares communication assets.

```mermaid
graph TD
    %% Main Flow
    Visitor[Website Visitor] -->|Submits Form| Intake[Project Intake Form]
    Intake -->|Validates Input| Validation{Validation Guard}
    
    Validation -->|If Malformed| Err[Form Errors]
    Validation -->|If Sanitized| Scoring[Rule-Based Lead Scoring]
    
    Scoring -->|Assess Parameters| Rules{Scoring Rules}
    Rules -->|Budget fit| S1[Score Weight]
    Rules -->|Timeline urgency| S2[Score Weight]
    Rules -->|Plans status| S3[Score Weight]
    Rules -->|Location match| S4[Score Weight]
    Rules -->|Description length| S5[Score Weight]
    
    S1 & S2 & S3 & S4 & S5 --> Result[Scoring Result 0-100]
    Result --> Summarizer[Lead Summary Generator]
    Result --> Suggestion[Suggested Next-Action Engine]
    Result --> Draft[Client Follow-Up Email Generator]
    
    Summarizer & Suggestion & Draft --> Storage[(Local Browser Storage)]
    Storage --> Admin[Admin Pipeline Dashboard]
    
    %% Future Production Architecture (Dotted)
    subgraph Future Production Integrations
        Auth[Secure Auth / Roles] -.-|Planned| Admin
        DB[(Firebase / Production DB)] -.-|Planned| Storage
        LLM[OpenAI / Gemini API] -.-|Planned| Summarizer
        Email[Gmail / SendGrid API] -.-|Planned| Draft
    end

    classDef future fill:#1c1e29,stroke:#d4af37,stroke-width:1px,stroke-dasharray: 5 5;
    class Auth,DB,LLM,Email future;
```

---

## ⚙️ Technology Stack

*   **Core Framework:** [Next.js 16](https://nextjs.org/) (Turbopack, Client-Side routing)
*   **UI Library:** [React 19](https://react.dev/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
*   **Motion & Animations:** [Framer Motion](https://www.framer.com/motion/)
*   **Iconography:** [Lucide React](https://lucide.dev/)
*   **Demonstration Storage Layer:** Browser `localStorage` with fail-safes.

---

## ⚡ Installation & Running Locally

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/Arungharami/Division-Construction.git
    cd Division-Construction
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Start Development Server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) in your browser.

4.  **Production Verification:**
    ```bash
    # Run Linters
    npm run lint

    # Compile Production Build
    npm run build

    # Start Production Server
    npm start
    ```

---

## 📂 Repository Structure

```
Division-Construction/
├── docs/                      # SMART Program Presentation & Scripts
│   ├── presentation/          # PowerPoint, PDF, and Markdown Slide Decks
│   └── screenshots/           # Application screenshots for gallery
├── src/
│   ├── app/                   # Next.js Application Routes
│   │   ├── about/             # About Page
│   │   ├── admin/             # Lead Pipeline & Dashboard Route
│   │   ├── automation-demo/   # Lead.AI Sandbox / Playground
│   │   ├── contact/           # Contact Page
│   │   ├── intake/            # Project Intake Form Wizard
│   │   ├── process/           # 8-Step Construction Roadmap Page
│   │   ├── projects/          # Case Studies & Filterable Portfolio
│   │   └── services/          # Services Catalog
│   └── lib/                   # Business Logic & Utility Classes
│       ├── ai.ts              # Scoring rules, Email Generator, Proposal Parser
│       ├── firebase.ts        # demonstration lead-data adapter retained for future production replacement
│       └── localStorage.ts    # Hydration-safe local database utility
├── package.json               # Dependencies & Build scripts
├── tsconfig.json              # TypeScript compilation rules
└── README.md                  # Project overview (this file)
```

---

## 🎯 Current Demonstration Status

This project is a **functional workflow prototype** created for technical reviews and academic presentations.

### 💾 Data Persistence
*   **Current (Local Demo Storage):** Uses the browser's local persistent storage (`localStorage`) via a hydration-safe wrapper to store and manage lead records locally.
*   **Planned (Production Database):** A planned migration will replace the mock client-side adapter with a secure database connection (e.g. Firebase Firestore or PostgreSQL) for shared team access.

### 🤖 Intelligence & Communication
*   **Current (Template-driven Generation):** Lead scoring, email drafts, and contract value extractions are executed deterministically using transparent business rules and text parsing templates.
*   **Planned (Generative AI Integration):** Future releases will integrate LLMs (such as Google Gemini API) to dynamically read raw blueprint PDFs, analyze subcontractor notes, and write natural language email responses.

---

## 🖼️ Application Screenshots

### Landing Page & Portfolio
| Homepage (Centered Hero) | Filterable Portfolio Gallery |
| :---: | :---: |
| ![Homepage](docs/screenshots/homepage.png) | ![Portfolio](docs/screenshots/projects.png) |

### Inquiry & Lead Scoring
| Multi-Step Project Intake | Lead.AI Automation Sandbox |
| :---: | :---: |
| ![Intake Form](docs/screenshots/intake.png) | ![Lead.AI Sandbox](docs/screenshots/proposal_summary.png) |

### Administration & Operations
| Admin Pipeline Dashboard | Services Catalog |
| :---: | :---: |
| ![Admin Pipeline](docs/screenshots/admin_dashboard.png) | ![Services](docs/screenshots/services.png) |

---

## 🗺️ Product Roadmap

### 🟩 Completed Features
*   [x] Premium Responsive Marketing Website (Dark Navy & Gold Identity)
*   [x] Centered Hero Typography Alignment & Sizing
*   [x] Multi-Step Project Inquiry Intake Wizard
*   [x] Rule-Based Lead Scoring & Category Classification (Hot / Warm / Cold)
*   [x] Automated Client Follow-Up Email Draft Generator
*   [x] Interactive Admin Pipeline Dashboard (Kanban style tracking)
*   [x] Dynamic Project Portfolio with Image & Video Galleries
*   [x] Instagram Feed Integration (Interactive hover-play construction reels)
*   [x] Safe local persistent data layer with reset capability

### 🟦 Next Development Phase (Production Roadmap)
*   [ ] Production Database Integration (Firebase / PostgreSQL)
*   [ ] Secure Authentication (Admin login & role permissions)
*   [ ] Real Generative AI Integration (LLM analysis of PDF blueprints/drawings)
*   [ ] Email & SMS Dispatch APIs (SendGrid, Twilio)
*   [ ] Automated Calendar Booking (Calendly API integration)
*   [ ] Construction Analytics & Estimating Dashboard
*   [ ] Automated Test Harness & CI/CD Pipelines

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more details.
