# Contributing to Division Construction & Lead-AI.us Platform

First off, thank you for taking the time to contribute to this applied SMART project! Whether you are a Westcliff University SMART Program student, mentor, or developer, your contributions help make this project more robust.

---

## 🛠️ Development Workflow

1.  **Branching Policy:**
    *   Never commit directly to the `main` branch.
    *   Work on feature branches named: `feature/<short-description>` (e.g., `feature/smart-weekly-project-polish`).
    *   Bug fixes should use `bugfix/<description>`.

2.  **Coding Standards:**
    *   **TypeScript:** Write fully-typed code. Avoid using `any` and satisfy all compiler checks.
    *   **Components:** Maintain components in modular file layouts. Keep business logic (e.g., scoring coefficients) separate from view presentation classes where possible.
    *   **Tailwind:** Maintain consistency with the dark navy, black, blueprint grids, and construction-gold color schemes.

3.  **Local Testing:**
    Ensure your changes build and compile without lint warnings:
    ```bash
    npm run lint
    npm run build
    ```

---

## 📬 Pull Request Process

1.  Submit your changes as a pull request targeting `main`.
2.  Provide a clear description of the modifications, including screenshots or screen recordings for any visual changes.
3.  Ensure the Next.js compilation succeeds and all tests pass.
4.  Once reviewed by the SMART program graduate student team or project sponsor, your branch will be merged into the production main branch.
