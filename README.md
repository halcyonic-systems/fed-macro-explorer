# Federal Reserve & Macro-Financial Systems Explorer

An interactive, multi-resolution reference and concept explorer for modern central banking and macro-financial modeling, built by **Halcyonic Systems**.

Designed to let you start at the systems level in plain English—how the Federal Reserve and macroeconomists define the real economy, the financial system, and monetary policy—and zoom smoothly down into formal LaTeX mathematics, interactive dynamics, and the Fed's institutional model stack.

## Architecture

- **Four-level zoom lens** (global or per-concept):
  - **L0 — Systems Overview (Question):** Plain-English definitions, subsystem boundaries, and time-scale separation.
  - **L1 — Mechanism (Concept):** Causal pathways, shock transmission, and where the control-loop analogy breaks down (Lucas critique).
  - **L2 — Formal Mathematics (LaTeX):** Nonlinear and log-linearized equations rendered via KaTeX, full parameter tables, and interactive parameter/shock labs.
  - **L3 — Institutional Models & Sources (Application):** Operational Board models vs. Reserve Bank models vs. research frontiers, plus vetted primary citations.
- **Interactive Systems Diagram:** Clickable closed-loop SVG architecture linking the Real Economy, Financial System, and Central Bank Controller.
- **Live Formalism Labs:**
  - *Taylor Principle & NK Control Loop Lab:* Switch between the Taylor (1993) and New Keynesian parameterizations, test determinacy ($\kappa(\phi_\pi - 1) + (1 - \beta)\phi_y > 0$), and trace 12-quarter impulse responses to demand and supply shocks.
  - *Financial Accelerator (BGG) & Leverage Lab:* Explore how borrower net worth erosion raises the external finance premium and amplifies asset-price downturns.
- **Inline Term Glossary & Instant Search:** Click any underlined technical term for a concise definition without leaving your current depth.

## Local Preview

Zero build step required. Serve the folder with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploying to GitHub Pages

1. Create a public repository on GitHub (for example, `halcyonic-systems/fed-macro-explorer`).
2. Add the remote and push `main`:
   ```bash
   git remote add origin git@github.com:<org-or-user>/fed-macro-explorer.git
   git push -u origin main
   ```
3. In GitHub **Settings -> Pages**, set **Source** to **GitHub Actions**. The included `.github/workflows/pages.yml` deploys automatically on every push to `main`.
