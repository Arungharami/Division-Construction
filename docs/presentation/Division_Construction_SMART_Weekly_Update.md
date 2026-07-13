# Division Construction — SMART Weekly Project Update
> **Applied Lead.AI CRM Integration Prototype**
> Westcliff University SMART Program Graduate Presentation Deck

---

## Slide 1: Title Slide
*   **Main Title:** Division Construction
*   **Subtitle:** AI-Powered Construction Lead Management and Client Communication
*   **Event:** Westcliff University SMART Program — Weekly Project Update
*   **Presented By:** Arun Kumar Gharami (Project Sponsor / Lead.AI Founder)
*   **Links:** 
    *   GitHub Repository: [https://github.com/Arungharami/Division-Construction](https://github.com/Arungharami/Division-Construction)
    *   Lead.AI Automation Engine: [https://www.lead-ai.us](https://www.lead-ai.us)
*   **Date:** July 2026

---

## Slide 2: Project Context
*   **Objective:** Transform a traditional general contracting business into an automated, digital-first operation.
*   **Use Case:** Division Construction, a licensed residential and commercial builder in Los Angeles, California (License: #1093678).
*   **System Foundation:** An integration demonstration of the Lead.AI CRM engine supporting customer intake, priority ranking, and automated proposal simplified reviews.

---

## Slide 3: Business Problem
*   **Vague Inquiries:** Customers submit requests with missing parameters (no location details, unknown budget or plan readiness status).
*   **Outreach Delays:** Inquiries are not prioritized, causing high-value leads to wait.
*   **Copywriting Overhead:** Estimates and proposal documents are difficult to write and explain manually.
*   **CRM Friction:** Heavy, expensive enterprise software is not built for small local building operations.

---

## Slide 4: Proposed Solution
*   **Modular Intake:** Forces structured collection of budget, location, blueprints, and timeline.
*   **Configurable Scoring:** Evaluates parameter fits immediately.
*   **Visual Pipeline:** Sorts incoming inquiries into status swimlanes.
*   **Automated Drafts:** Provides client email responses based on score rankings.

---

## Slide 5: Marketing Site & Brand Experience
*   **Branding Assets:** Dark Navy Blue & Gold palette matching architectural drawings.
*   **Core Layout:** Center-aligned hero layout ("Build Smarter. Remodel Better. Manage Every Project With Confidence.").
*   **Interactive Galleries:** Filterable portfolio showcasing 8 recent LA builds.
*   **Looping Video Content:** Real-life concrete pouring, framing, and interior walk-through reels.

---

## Slide 6: Multi-Step Project Intake
*   **Input Controls:** Sanitized fields for project details (budget range, location, plan status).
*   **Validation Guard:** Form-check checks inputs and displays clear errors.
*   **Feedback Loops:** A loading state details the "AI Analysis" during submission.
*   **Confirmation Output:** Renders the resulting lead score and draft files immediately.

---

## Slide 7: Lead.AI Scoring Engine
*   **Scoring Weights:** 0 to 100 scoring based on:
    *   Budget over $300k (+20 pts)
    *   Plans Ready (+15 pts)
    *   Timeline < 2 months (+15 pts)
    *   Southern California Address (+10 pts)
    *   Detailed Description (+10 pts)
*   **Category Buckets:** Hot Lead (80+), Warm Lead (50-79), Cold Lead (<50).
*   **Engine Label:** Transparent configurable rule-based lead qualification (no fake ML claims).

---

## Slide 8: Admin Pipeline Dashboard
*   **Kanban Board:** Columns for New, Reviewed, Consultation, Estimate, Proposal, Follow-Up, Converted, and Closed.
*   **Actionable Tools:** Score breakdowns, drag-and-drop state updates, notes editor.
*   **Reset Engine:** Reset button to restore default mock leads.
*   **Security Notice:** Clearly displays sandbox warning indicating that production authentication is required.

---

## Slide 9: Proposal Scope Simplification
*   **Business Flow:** Simplifies contract drafts into readable, modular summaries.
*   **Automatic Parsing:** Identifies project value (e.g. $404,391 for 3229 La Clede Ave build).
*   **Structured Outputs:** Separates scopes (Framing, Utilities, Finishes), exclusions (city permit fees), and follow-up text.

---

## Slide 10: Work Completed This Week
*   **Development Metrics:**
    *   Centered hero branding layout.
    *   Scraped and built 8 real-life project portfolios.
    *   Replaced placeholders with looping construction video feeds.
    *   Created local storage utility wrappers.
    *   Created expandable score calculation dashboards.
    *   Prepared PowerPoint decks and PDF slide sets.

---

## Slide 11: Architecture & Future Roadmap
*   **Current Prototype:**
    *   Next.js / React / TypeScript / Tailwind CSS.
    *   Rule-based logic and browser local storage.
*   **Production Roadmap:**
    *   Firebase/PostgreSQL cloud database.
    *   Role-based admin authentication.
    *   Gemini API for blueprint file analysis.
    *   SendGrid / Twilio integration.

---

## Slide 12: Next Steps & Discussion
*   **Key Milestones:**
    *   Validate scoring rules with Division Construction owners.
    *   Define production authentication setup.
    *   Add automated notification alerts.
*   **Discussion Points:**
    *   Which customer segment should we prioritize first?
    *   What scoring factors should carry the most weight?
    *   Which automation will yield the quickest business benefit?
