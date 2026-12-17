// Halcyonic Systems — Federal Reserve & Macro-Financial Systems Explorer
// Vetted knowledge base organized by Zwick learning order:
//   L0: Systems Overview (Question)
//   L1: Mechanism & Plain-English Concept (Concept)
//   L2: Formal Mathematics & Parameter Tables (Mathematics)
//   L3: Institutional Models, Primary Sources & Critiques (Application)

export const ZOOM_LEVELS = [
  { id: 0, code: "L0", label: "Systems", subtitle: "Plain English & boundaries" },
  { id: 1, code: "L1", label: "Mechanism", subtitle: "Causal pathways & shocks" },
  { id: 2, code: "L2", label: "Formalism", subtitle: "LaTeX equations & labs" },
  { id: 3, code: "L3", label: "Models & Sources", subtitle: "Fed stack & citations" }
];

export const GLOSSARY = {
  "real economy": {
    term: "Real Economy",
    symbol: "Y_t,\\; L_t,\\; \\pi_t",
    symbolLegend: "$Y_t$ = real GDP (total goods & services output); $L_t$ = labor / employment; $\\pi_t$ = inflation rate; subscript $t$ = current time period (usually one quarter).",
    category: "Subsystem",
    plain: "The production, distribution, and consumption of physical goods and services—factories, labor hours, wages, housing construction, and consumer prices. In macro models it adjusts slowly (quarters to years) because wages and prices are costly to renegotiate."
  },
  "financial system": {
    term: "Financial System",
    symbol: "Q_t,\\; R^k_t,\\; N_t",
    symbolLegend: "$Q_t$ = market price of capital/assets; $R_t^k$ = gross return on capital; $N_t$ = borrower net worth (equity); subscript $t$ = current time period.",
    category: "Subsystem",
    plain: "The network of banks, markets, and balance sheets that routes savings to borrowers, prices risk, and transforms short-term deposits into long-term loans. It reprices continuously (seconds to weeks) and can amplify shocks through leverage and credit spreads."
  },
  "output gap": {
    term: "Output Gap",
    symbol: "y_t = \\ln(Y_t / Y_t^*)",
    symbolLegend: "$y_t$ = output gap (percentage deviation); $Y_t$ = actual real GDP; $Y_t^*$ = potential (full-capacity) GDP; $\\ln$ = natural logarithm.",
    category: "Real Variable",
    plain: "The percentage difference between actual GDP and potential GDP (the economy's sustainable capacity without accelerating inflation). Positive means overheating; negative means economic slack."
  },
  "potential output": {
    term: "Potential Output",
    symbol: "Y_t^*",
    symbolLegend: "$Y_t^*$ = sustainable real GDP at full employment; superscript $*$ denotes a structural equilibrium or target benchmark.",
    category: "Unobservable State",
    plain: "The maximum level of goods and services an economy can sustainably produce when labor and capital are fully utilized without generating upward inflation pressure. It is unobserved and must be estimated."
  },
  "neutral real rate": {
    term: "Neutral Real Rate (r*)",
    symbol: "r_t^*",
    symbolLegend: "$r_t^*$ = natural/neutral inflation-adjusted interest rate at time $t$; superscript $*$ denotes the equilibrium benchmark.",
    category: "Unobservable State",
    plain: "The inflation-adjusted short-term interest rate that neither stimulates nor restricts economic activity when the economy is at full employment. Policy is tight when $r_t > r_t^*$ and accommodative when $r_t < r_t^*$."
  },
  "sticky prices": {
    term: "Sticky Prices (Nominal Rigidity)",
    symbol: "\\kappa",
    symbolLegend: "$\\kappa$ (kappa) = slope of the New Keynesian Phillips Curve; smaller $\\kappa$ means stickier (slower-adjusting) prices.",
    category: "Friction",
    plain: "The empirical fact that firms do not reset prices instantaneously every time demand shifts (due to menu costs, contracts, and customer relationships). Sticky prices are why nominal interest rate changes affect real output."
  },
  "real interest rate": {
    term: "Real Interest Rate",
    symbol: "r_t \\approx i_t - \\mathbb{E}_t[\\pi_{t+1}]",
    symbolLegend: "$r_t$ = ex-ante real interest rate; $i_t$ = nominal policy rate; $\\mathbb{E}_t[\\pi_{t+1}]$ = expected inflation next period given information at time $t$.",
    category: "Transmission",
    plain: "The borrowing cost measured in purchasing power rather than dollars—the nominal policy rate minus expected future inflation. Households and firms make spending and investment decisions based on real rates."
  },
  "credit spread": {
    term: "Credit Spread (External Finance Premium)",
    symbol: "\\mathbb{E}_t[R^k_{t+1}] - R_t",
    symbolLegend: "$\\mathbb{E}_t[R_{t+1}^k]$ = expected gross return on risky capital; $R_t$ = risk-free gross real interest rate.",
    category: "Financial Variable",
    plain: "The extra interest rate a private borrower must pay above the risk-free government rate. It widens when borrower net worth falls or lenders become risk-averse, tightening real activity even if the Fed holds its policy rate fixed."
  },
  "leverage": {
    term: "Leverage",
    symbol: "\\phi_t = Q_t S_t^b / N_t^b",
    symbolLegend: "$\\phi_t$ (phi) = leverage multiple; $Q_t$ = asset price; $S_t^b$ = quantity of financial claims held by banks; $N_t^b$ = bank equity (net worth).",
    category: "Financial Variable",
    plain: "The ratio of total assets to equity (net worth). High leverage multiplies returns in booms, but forces rapid asset fire sales when losses erode equity—driving the financial accelerator."
  },
  "taylor principle": {
    term: "Taylor Principle",
    symbol: "\\partial i_t / \\partial \\pi_t > 1",
    symbolLegend: "$\\partial i_t / \\partial \\pi_t$ = partial derivative of the nominal policy rate $i_t$ with respect to inflation $\\pi_t$ (must exceed $1$ for stability).",
    category: "Stability Condition",
    plain: "The requirement that a central bank raise the nominal interest rate by more than one percentage point for every one-point rise in inflation, so that the real interest rate actually rises and cools demand."
  },
  "determinacy": {
    term: "Determinacy (Unique Stable Equilibrium)",
    symbol: "\\kappa(\\phi_\\pi - 1) + (1-\\beta)\\phi_y > 0",
    symbolLegend: "$\\kappa$ = Phillips curve slope; $\\phi_\\pi$ = policy weight on inflation (NK form); $\\phi_y$ = policy weight on output gap; $\\beta$ = discount factor ($\\approx 0.99$).",
    category: "Stability Condition",
    plain: "A mathematical property of a forward-looking system where expectations anchor onto a single stable path. If violated (indeterminacy), self-fulfilling inflation spirals ('sunspot' equilibria) become possible."
  },
  "lucas critique": {
    term: "Lucas Critique",
    symbol: "\\mathbb{E}_t[\\cdot]",
    symbolLegend: "$\\mathbb{E}_t[\\cdot]$ = rational expectation operator conditional on all information available at time $t$ (including the central bank's policy rule).",
    category: "Systems Principle",
    plain: "The insight that historical statistical correlations break down when policy rules change, because forward-looking households and firms change their behavior in response to the new rule. Unlike an engineering plant, the economic plant adapts to its controller."
  },
  "dsge": {
    term: "DSGE Model",
    symbol: "\\text{Dynamic Stochastic General Equilibrium}",
    symbolLegend: "Dynamic (evolves over time $t$), Stochastic (hit by random shocks $\\boldsymbol{\\varepsilon}_t$), General Equilibrium (all markets clear jointly).",
    category: "Model Class",
    plain: "A macroeconomic model derived from explicit microeconomic optimization (households maximizing utility, firms maximizing profit) under uncertainty and frictions. Built to survive the Lucas critique in counterfactual policy analysis."
  },
  "semi-structural model": {
    term: "Semi-Structural Model",
    symbol: "\\text{FRB/US}",
    symbolLegend: "FRB/US = Federal Reserve Board / United States large-scale econometric model (~300 equations).",
    category: "Model Class",
    plain: "A large-scale econometric model that embeds economic theory in key behavioral equations while allowing flexible lag structures to match historical data closely. FRB/US is the Federal Reserve Board's flagship example."
  },
  "stochastic discount factor": {
    term: "Stochastic Discount Factor (SDF)",
    symbol: "\\Lambda_{t,t+1}",
    symbolLegend: "$\\Lambda_{t,t+1}$ (capital Lambda) = state-contingent factor discounting cash flows from period $t+1$ back to period $t$.",
    category: "Asset Pricing",
    plain: "A state-contingent pricing kernel that values a future dollar according to when it arrives. A dollar paid during a recession (when consumption is scarce) is valued more highly than a dollar paid during a boom."
  },
  "hank": {
    term: "HANK (Heterogeneous Agent New Keynesian)",
    symbol: "\\text{Incomplete Markets}",
    symbolLegend: "Models a distribution of households with differing liquid wealth, illiquid assets, and uninsurable income risk.",
    category: "Model Class",
    plain: "Next-generation New Keynesian models that replace a single 'average' household with a realistic distribution of wealthy and liquidity-constrained ('hand-to-mouth') households. Shows that monetary policy works largely through indirect labor-income effects."
  },
  "fci-g": {
    term: "FCI-G (Financial Conditions Impulse on Growth)",
    symbol: "\\text{FCI-G}_t",
    symbolLegend: "$\\text{FCI-G}_t$ = weighted impulse at time $t$ measured in percentage points of year-ahead real GDP growth ($+1$ = $1$ pp drag).",
    category: "Policy Index",
    plain: "A Federal Reserve Board index (Ajello et al., 2023) aggregating seven financial market indicators using FRB/US multipliers. A reading of $+1$ indicates a 1-percentage-point drag on year-ahead real GDP growth."
  },
  "tealbook": {
    term: "FOMC Tealbook",
    symbol: "\\text{Parts A \\& B}",
    symbolLegend: "Part A = Economic and Financial Conditions (forecast); Part B = Monetary Policy: Strategies and Alternatives.",
    category: "Institution",
    plain: "The confidential briefing prepared by Federal Reserve Board staff before every FOMC meeting (merging the former Greenbook forecast and Bluebook policy analysis). Synthesizes judgmental staff forecasts with FRB/US, EDO, and SIGMA simulations."
  },
  "dual mandate": {
    term: "Dual Mandate",
    symbol: "\\text{Max Employment + Stable Prices}",
    symbolLegend: "Statutory goals under Section 2A of the Federal Reserve Act (stable prices operationalized as $\\pi^* = 2\\%$ annual PCE inflation).",
    category: "Institution",
    plain: "The statutory objective assigned to the Federal Reserve by Congress (Federal Reserve Act, Section 2A): promote maximum employment, stable prices (operationalized as 2% PCE inflation), and moderate long-term interest rates."
  },
  "kalman filter": {
    term: "Kalman Filter (State-Space Model)",
    symbol: "\\hat{x}_{t|t}",
    symbolLegend: "$\\hat{x}_{t|t}$ = optimal estimate of an unobserved state vector $x$ at time $t$ using all data observed up through time $t$.",
    category: "Estimation",
    plain: "A recursive statistical algorithm that infers hidden state variables (like potential GDP or the neutral real rate $r^*$) from noisy observable data (GDP, inflation, interest rates)."
  },
  "cost-push shock": {
    term: "Cost-Push (Supply) Shock",
    symbol: "\\epsilon_t^s",
    symbolLegend: "$\\epsilon_t^s$ (epsilon) = exogenous supply/cost disturbance at time $t$ entering the Phillips Curve (superscript $s$ = supply).",
    category: "Shock",
    plain: "An exogenous jump in production costs—such as an oil spike, supply-chain disruption, or markup surge—that pushes inflation up and output down simultaneously, creating a painful policy tradeoff."
  },
  "demand shock": {
    term: "Demand Shock",
    symbol: "\\epsilon_t^d",
    symbolLegend: "$\\epsilon_t^d$ (epsilon) = exogenous aggregate spending disturbance at time $t$ entering the IS Curve (superscript $d$ = demand).",
    category: "Shock",
    plain: "A sudden shift in aggregate spending—such as a fiscal surge, consumer confidence boom, or collapse in investment—that moves output and inflation in the same direction, allowing monetary policy to stabilize both at once."
  },
  "effective lower bound": {
    term: "Effective Lower Bound (ELB / ZLB)",
    symbol: "i_t \\ge i_{\\min} \\approx 0",
    symbolLegend: "$i_t$ = nominal policy rate; $i_{\\min}$ = lowest feasible nominal rate before cash hoarding dominates (near $0\\%$).",
    category: "Constraint",
    plain: "The floor near zero below which a central bank cannot easily cut its nominal policy rate because savers can hold zero-interest physical cash. When the ELB binds, standard Taylor Rule cuts stall and policymakers turn to forward guidance and quantitative easing."
  },
  "quantitative easing": {
    term: "Quantitative Easing (QE)",
    symbol: "\\Delta B_t^{\\text{CB}}",
    symbolLegend: "$\\Delta B_t^{\\text{CB}}$ = central bank purchases of long-term Treasury or mortgage-backed securities (expanding its balance sheet).",
    category: "Policy Tool",
    plain: "Large-scale central bank purchases of long-term bonds when short-term interest rates hit the effective lower bound. Aimed at compressing long-term term premia, lowering mortgage/corporate yields, and easing credit conditions."
  },
  "pce inflation": {
    term: "PCE Inflation",
    symbol: "\\pi_t^{\\text{PCE}}",
    symbolLegend: "Personal Consumption Expenditures price index—published by the Bureau of Economic Analysis (BEA); Fed target is $\\pi^* = 2\\%$/yr.",
    category: "Real Variable",
    plain: "The Federal Reserve's preferred measure of consumer inflation. Unlike the CPI, PCE covers a broader basket (including healthcare paid by employers/government) and adjusts weights dynamically when consumers substitute toward cheaper goods."
  },
  "var expectations": {
    term: "VAR vs. Model-Consistent Expectations",
    symbol: "\\mathbb{E}_t^{\\text{VAR}} \\text{ vs. } \\mathbb{E}_t^{\\text{MC}}",
    symbolLegend: "$\\mathbb{E}_t^{\\text{VAR}}$ = forecasts extrapolated from historical vector autoregressions; $\\mathbb{E}_t^{\\text{MC}}$ = full rational expectations aligned with the model's future path.",
    category: "Expectations",
    plain: "The flagship expectations toggle inside FRB/US. VAR expectations assume households and firms forecast the future from past statistical patterns; model-consistent expectations assume they understand the full future policy path immediately."
  },
  "macroprudential policy": {
    term: "Macroprudential Policy",
    symbol: "\\text{DFAST / CCAR / CCyB}",
    symbolLegend: "Supervisory stress tests (DFAST/CCAR), bank capital ratios, and countercyclical capital buffers (CCyB) targeting system-wide financial risk.",
    category: "Policy Tool",
    plain: "Regulatory tools aimed at limiting systemic leverage and bank vulnerability across the financial system as a whole—allowing the interest rate $i_t$ to stay focused on inflation and employment rather than pricking asset bubbles."
  },
  "tobin's q": {
    term: "Tobin's q",
    symbol: "q_t^{\\text{Tobin}} = Q_t / P_t^K",
    symbolLegend: "$Q_t$ = market valuation of installed capital (equity + debt); $P_t^K$ = replacement cost of building new physical capital.",
    category: "Transmission",
    plain: "The ratio of a firm's market value to the cost of replacing its physical assets. When stock prices rise ($q > 1$), issuing equity to build new factories becomes attractive, linking equity markets to real business investment."
  },
  "mpc": {
    term: "Marginal Propensity to Consume (MPC)",
    symbol: "\\text{MPC} = \\partial C_t / \\partial Y_t",
    symbolLegend: "$\\partial C_t / \\partial Y_t$ = fraction of an extra dollar of disposable income spent immediately on consumption rather than saved.",
    category: "Micro-Foundation",
    plain: "How much of a sudden $1 income gain a household spends right away. Wealthy households have low MPCs; liquidity-constrained ('hand-to-mouth') households in HANK models have very high MPCs, amplifying labor-income shocks."
  },
  "svar": {
    term: "Structural Vector Autoregression (SVAR)",
    symbol: "\\mathbf{A}_0 \\mathbf{z}_t = \\sum_{p=1}^P \\mathbf{A}_p \\mathbf{z}_{t-p} + \\mathbf{u}_t",
    symbolLegend: "$\\mathbf{z}_t$ = vector of observed macro series; $\\mathbf{A}_0$ = contemporaneous identification matrix; $\\mathbf{u}_t$ = orthogonal structural shocks.",
    category: "Model Class",
    plain: "A data-driven time-series model that imposes minimal economic assumptions (such as timing restrictions or high-frequency rate surprises) to measure how GDP and inflation empirically respond to a monetary shock—serving as a reality check on DSGEs."
  }
};

export const SECTIONS = [
  {
    id: "foundations",
    number: "01",
    shortTitle: "Economy & Finance",
    title: "How Macroeconomists Define the Economy and the Financial System",
    diagramNode: "system",
    question: "Before writing a single equation, how do the Federal Reserve and macroeconomists draw the boundary between the 'real economy' and the 'financial system'—and why does that boundary matter?",
    levels: {
      0: {
        summary: "Macroeconomics treats a modern nation as two coupled subsystems operating on different clocks, supervised by a third institutional controller.",
        paragraphs: [
          "The {{real economy}} is the physical production and consumption engine: workers earning wages, firms producing goods and services, factories investing in equipment, and households buying groceries and shelter. Economists measure it with real GDP, employment, and inflation. Crucially, the real economy moves slowly—over quarters and years—because wages, leases, and menu prices are renegotiated infrequently ({{sticky prices}}).",
          "The {{financial system}} is the balance-sheet and pricing layer sitting on top of the real economy: commercial banks, bond markets, equity markets, mortgages, and shadow intermediaries. Its job is to channel savings to borrowers, price risk, and turn liquid deposits into long-term loans. Unlike the real economy, it reprices continuously—in milliseconds to weeks—and amplifies shocks through {{leverage}} and {{credit spread}}s.",
          "The **Central Bank (Federal Reserve)** sits as a feedback controller bound by its {{dual mandate}}: maximum employment and stable prices (2% {{pce inflation}}). It cannot order factories to produce or households to spend. Instead, it sets a single overnight price—the federal funds rate—and relies on the financial system to transmit that rate into borrowing costs, asset prices, and expectations across the real economy."
        ],
        table: {
          caption: "Table 1.1 — Subsystem Boundaries and Time Scales in Central Bank Modeling",
          headers: ["Subsystem", "Core Entities", "Primary State Variables", "Characteristic Clock", "Dominant Friction"],
          rows: [
            ["Real Economy (Plant)", "Households, non-financial firms, labor markets", "Output gap $y_t$, inflation $\\pi_t$, employment $L_t$", "Slow (quarters to years)", "Nominal rigidities (sticky prices & wages)"],
            ["Financial System (Coupling Layer)", "Banks, bond/equity markets, borrowers", "Asset prices $Q_t$, net worth $N_t$, credit spreads, leverage $\\phi_t$", "Fast (seconds to weeks)", "Information asymmetry, collateral & leverage limits"],
            ["Central Bank (Controller)", "FOMC, Board staff, Reserve Banks", "Policy rate $i_t$, balance sheet, forward guidance", "Policy cycle (6-week FOMC meetings)", "Unobservable states ($r^*, y^*$), lags, {{effective lower bound}}"]
          ]
        }
      },
      1: {
        summary: "The control-loop metaphor is powerful, but economic systems differ from mechanical plants in one decisive way: the plant anticipates the controller.",
        paragraphs: [
          "In a standard engineering control system, a thermostat measures room temperature, compares it to a setpoint, and turns a furnace on or off. The room's thermal physics do not change simply because the homeowner installed a smarter thermostat. Early macroeconomists treated the economy the same way—fitting statistical curves to past data and assuming those curves would hold under new policies.",
          "Modern central banking broke with that assumption because of the {{lucas critique}}: households, bond traders, and wage-setters are forward-looking. If the Federal Reserve credibly commits to fighting inflation aggressively, firms raise prices less today because they expect inflation to stay low tomorrow. Changing the controller (the policy rule) directly alters the dynamics of the plant (the real economy).",
          "That is why the Federal Reserve relies on a **suite of models** rather than one master model: empirical models fit historical data well when regimes are stable, while micro-founded {{dsge}} models explicitly represent forward-looking expectations so staff can test counterfactual policy shifts."
        ],
        callout: {
          kind: "note",
          title: "Systems Science Note: Why Two Time Scales Create Instability",
          body: "When a fast-moving leveraged subsystem (finance) is coupled to a slow-moving sticky subsystem (real production), small real shocks can trigger rapid asset-price repricing, balance-sheet contraction, and credit freezes long before wages and prices can adjust to clear markets."
        }
      },
      2: {
        summary: "Formally, monetary policy is a stochastic optimal-control problem over coupled real and financial state vectors subject to forward-looking expectations.",
        callout: {
          kind: "note",
          title: "Notation Conventions Used Throughout This Explorer",
          body: "Subscript $t$ indexes discrete time (usually quarters), so $t-1$ is last quarter and $t+1$ is next quarter. $\\mathbb{E}_t[\\cdot]$ is the rational expectation given information at time $t$. Superscript $*$ marks an equilibrium or target benchmark ($r_t^*, Y_t^*, \\pi^*$). UPPERCASE letters ($Y_t, Q_t, K_t, N_t, R_t$) denote levels or gross rates; lowercase letters ($y_t, q_t, k_t, n_t, r_t$) denote log-deviations or net rates."
        },
        equations: [
          {
            label: "Coupled State-Space Representation",
            latex: "\\begin{bmatrix} \\mathbf{x}^{\\text{real}}_t \\\\ \\mathbf{x}^{\\text{fin}}_t \\end{bmatrix} = \\mathbf{A}\\,\\mathbb{E}_t\\!\\begin{bmatrix} \\mathbf{x}^{\\text{real}}_{t+1} \\\\ \\mathbf{x}^{\\text{fin}}_{t+1} \\end{bmatrix} + \\mathbf{B}\\,\\begin{bmatrix} \\mathbf{x}^{\\text{real}}_{t-1} \\\\ \\mathbf{x}^{\\text{fin}}_{t-1} \\end{bmatrix} + \\mathbf{C}\\,i_t + \\mathbf{D}\\,\\boldsymbol{\\varepsilon}_t",
            note: "Unlike classical engineering state-space models, the future expectation $\\mathbb{E}_t[\\mathbf{x}_{t+1}]$ enters directly on the right-hand side—creating forward-looking feedback that requires saddle-path determinacy."
          },
          {
            label: "Central Bank Dual-Mandate Loss Function",
            latex: "\\mathcal{L}_0 = \\mathbb{E}_0 \\sum_{t=0}^{\\infty} \\beta^t \\left[ (\\pi_t - \\pi^*)^2 + \\lambda_y\\, y_t^2 + \\lambda_i\\, (i_t - i_{t-1})^2 \\right]",
            note: "Standard quadratic loss used in FRB/US optimal-control simulations (Brayton et al., 2014). The Fed minimizes expected discounted deviations of inflation from target $\\pi^*$ and output from potential, with optional interest-rate smoothing."
          }
        ],
        params: [
          { symbol: "t,\\; t+1,\\; t-1", meaning: "Discrete time index (usually quarters): current, next, and previous period", sign: "$t = 0, 1, 2, \\dots$" },
          { symbol: "\\mathbb{E}_t[\\cdot]", meaning: "Rational expectation conditional on all information available at time $t$", sign: "Operator" },
          { symbol: "\\mathbf{x}^{\\text{real}}_t", meaning: "Real state vector: output gap $y_t$, inflation $\\pi_t$, employment $L_t$", sign: "Slow-moving" },
          { symbol: "\\mathbf{x}^{\\text{fin}}_t", meaning: "Financial state vector: asset prices $Q_t$, borrower net worth $N_t$, credit spreads", sign: "Fast-moving" },
          { symbol: "\\mathbf{A}, \\mathbf{B}, \\mathbf{C}, \\mathbf{D}", meaning: "Structural coefficient matrices mapping future expectations, lags, policy, and shocks to current states", sign: "Model matrices" },
          { symbol: "i_t", meaning: "Nominal central bank policy interest rate (federal funds rate)", sign: "Control input" },
          { symbol: "\\boldsymbol{\\varepsilon}_t", meaning: "Vector of exogenous random shocks hitting the economy at time $t$", sign: "Mean-zero noise" },
          { symbol: "\\mathcal{L}_0", meaning: "Expected present-discounted policy loss evaluated from period $0$", sign: "$\\ge 0$ (minimized)" },
          { symbol: "\\beta \\in (0,1)", meaning: "Intertemporal discount factor (weights future quarters; $\\approx 0.99$ quarterly)", sign: "$0 < \\beta < 1$" },
          { symbol: "\\pi^*", meaning: "Central bank inflation target ($2\\%$ annual PCE for the Fed)", sign: "$2.0\\%$ / yr" },
          { symbol: "\\lambda_y, \\lambda_i \\ge 0", meaning: "Policy loss weights on output-gap variance and interest-rate changes (smoothing)", sign: "$\\ge 0$" }
        ]
      },
      3: {
        summary: "Inside the Federal Reserve, the real-economy mandate and financial-stability oversight are institutionally linked but operationally distinct.",
        paragraphs: [
          "Monetary policy decisions are made eight times a year by the Federal Open Market Committee (FOMC), informed by the staff {{tealbook}}. Financial stability is monitored continuously through the Board's semi-annual Financial Stability Report, {{macroprudential policy}} (bank stress tests DFAST/CCAR), and macro-financial indicators like {{fci-g}}.",
          "A central open debate in modern central banking is whether the policy rate $i_t$ should 'lean against the wind' to prick financial bubbles, or whether {{macroprudential policy}} should handle financial stability while $i_t$ focuses strictly on inflation and employment."
        ],
        sources: ["clarida1999", "brayton2014opt", "ajello2023"]
      }
    }
  },

  {
    id: "control-loop",
    number: "02",
    shortTitle: "Core Control Loop",
    title: "Mathematical Layer I: The Four-Equation New Keynesian Control Loop",
    diagramNode: "control-loop",
    question: "How do four core equations capture the closed-loop interaction between aggregate demand, sticky prices, interest rates, and central bank policy?",
    levels: {
      0: {
        summary: "Every modern central bank DSGE model builds around four linked mechanisms: how borrowing costs steer spending, how spending pressure moves prices, how the Fed reacts to both, and how nominal rates translate into real costs.",
        paragraphs: [
          "1. **Demand Engine (Dynamic IS Curve):** Spending today depends on how optimistic people are about future income and whether the {{real interest rate}} is above or below the economy's {{neutral real rate}} r*. High real rates encourage saving over spending, cooling the {{output gap}}.",
          "2. **Price Engine (New Keynesian Phillips Curve):** Firms set prices looking forward. Inflation rises today when firms expect higher inflation tomorrow, when the economy is running hot (positive output gap), or when a {{cost-push shock}} (like an energy spike) raises production costs directly.",
          "3. **Feedback Controller (Taylor Rule):** The central bank adjusts its nominal policy rate in response to deviations of inflation from target and output from potential.",
          "4. **Transmission Gearbox (Fisher Equation):** The Fed only sets the *nominal* interest rate, but borrowers care about the *real* rate after subtracting expected inflation. The Fisher equation converts nominal policy into real economic bite."
        ]
      },
      1: {
        summary: "Tracing a demand shock versus a supply shock shows why the Fed welcomes demand stabilization but dreads stagflationary supply shocks—and why the Taylor Principle is non-negotiable.",
        paragraphs: [
          "**Positive {{demand shock}} (e.g., fiscal boom):** Output gap $y_t$ jumps up → the Phillips Curve pushes inflation $\\pi_t$ up → the Taylor Rule raises $i_t$ aggressively → real rate $r_t$ rises above $r_t^*$ → the IS curve pulls $y_t$ back down. Both objectives (output and inflation) move in the same direction, so a single interest-rate tool stabilizes both ('divine coincidence').",
          "**Negative {{cost-push shock}} (e.g., oil price spike):** Inflation $\\pi_t$ jumps up while output $y_t$ falls. Raising $i_t$ fights inflation at the cost of deeper unemployment; cutting $i_t$ cushions employment at the cost of higher inflation. The Fed must trade off its two mandates.",
          "**Why the {{taylor principle}} matters:** If inflation rises by $1\\%$ and the Fed raises its nominal rate by only $0.8\\%$, the Fisher equation implies the *real* interest rate actually **falls** by $0.2\\%$. Lower real rates stimulate even more demand and even higher inflation—turning negative feedback into a destabilizing positive feedback loop."
        ],
        callout: {
          kind: "warning",
          title: "Vetting Correction: Two Forms of the Taylor Rule",
          body: "Many summaries write Taylor's 1993 formula $i_t = r_t^* + \\pi_t + \\phi_\\pi(\\pi_t - \\pi^*) + \\phi_y y_t$ and then mistakenly state that stability requires $\\phi_\\pi > 1$. Because $\\pi_t$ already appears with coefficient $1$ outside the parentheses, the total response to inflation is $1 + \\phi_\\pi$, so $\\phi_\\pi > 0$ satisfies the Taylor Principle (Taylor 1993 used $\\phi_\\pi = 0.5$). The condition $\\phi_\\pi > 1$ belongs to the alternative New Keynesian form $i_t = r_t^* + \\pi^* + \\phi_\\pi(\\pi_t - \\pi^*) + \\phi_y y_t$. Both forms are shown explicitly in L2 below."
        }
      },
      2: {
        summary: "Log-linearized canonical New Keynesian system (around zero-inflation or target-inflation steady state), with both Taylor Rule parameterizations and exact determinacy condition.",
        equations: [
          {
            label: "1. Dynamic IS Curve (Aggregate Demand)",
            latex: "y_t = \\mathbb{E}_t[y_{t+1}] - \\sigma\\,(r_t - r_t^*) + \\epsilon_t^d",
            note: "Derived by log-linearizing the household Euler equation for optimal intertemporal consumption. Some texts write $1/\\sigma$ where $\\sigma$ is relative risk aversion; here $\\sigma > 0$ is the intertemporal elasticity of substitution (IES)."
          },
          {
            label: "2. New Keynesian Phillips Curve (Aggregate Supply)",
            latex: "\\pi_t = \\beta\\,\\mathbb{E}_t[\\pi_{t+1}] + \\kappa\\,y_t + \\epsilon_t^s",
            note: "Derived from Calvo (1983) staggered price-setting where only a fraction of firms can reset prices each quarter. Smaller $\\kappa$ means a flatter Phillips curve (stickier prices)."
          },
          {
            label: "3a. Taylor Rule — Taylor (1993) Parameterization",
            latex: "i_t = r_t^* + \\pi_t + \\phi_\\pi^{\\text{T93}}(\\pi_t - \\pi^*) + \\phi_y\\,y_t \\qquad \\big(\\text{Taylor Principle: } \\phi_\\pi^{\\text{T93}} > 0\\big)",
            note: "Because $\\pi_t$ enters separately with weight $1$, the total derivative is $\\partial i_t/\\partial \\pi_t = 1 + \\phi_\\pi^{\\text{T93}}$. Taylor's original calibration is $\\phi_\\pi^{\\text{T93}} = 0.5$, $\\phi_y = 0.5$ (total inflation response $= 1.5$)."
          },
          {
            label: "3b. Taylor Rule — New Keynesian / Galí Parameterization",
            latex: "i_t = r_t^* + \\pi^* + \\phi_\\pi^{\\text{NK}}(\\pi_t - \\pi^*) + \\phi_y\\,y_t \\qquad \\big(\\text{Exact Determinacy: } \\kappa(\\phi_\\pi^{\\text{NK}} - 1) + (1 - \\beta)\\phi_y > 0\\big)",
            note: "Here $\\partial i_t/\\partial \\pi_t = \\phi_\\pi^{\\text{NK}}$ directly. Bullard & Mitra (2002) prove the exact unique-equilibrium condition above: $\\phi_\\pi^{\\text{NK}} > 1$ is sufficient whenever $\\phi_y \\ge 0$."
          },
          {
            label: "4. Fisher Equation (Nominal-to-Real Gearbox)",
            latex: "1 + r_t = \\frac{1 + i_t}{\\mathbb{E}_t[1 + \\pi_{t+1}]} \\quad \\Longrightarrow \\quad r_t \\approx i_t - \\mathbb{E}_t[\\pi_{t+1}]",
            note: "Exact nonlinear compounding on the left; standard first-order linear approximation on the right."
          }
        ],
        params: [
          { symbol: "t,\\; t+1", meaning: "Discrete time period (quarter) and next period; $\\mathbb{E}_t[\\cdot]$ is expectation at time $t$", sign: "Time index" },
          { symbol: "y_t", meaning: "Output gap: log deviation of actual real GDP from potential output, $\\ln(Y_t / Y_t^*)$", sign: "$y_t \\in \\mathbb{R}$" },
          { symbol: "\\pi_t,\\; \\pi^*", meaning: "Actual inflation rate at time $t$ and central bank inflation target ($2\\%$/yr)", sign: "Rates" },
          { symbol: "i_t,\\; r_t", meaning: "Nominal policy interest rate and ex-ante real interest rate (inflation-adjusted)", sign: "Rates" },
          { symbol: "r_t^*", meaning: "Natural / neutral real rate of interest (unobservable full-employment benchmark)", sign: "Time-varying" },
          { symbol: "\\sigma > 0", meaning: "Intertemporal elasticity of substitution (how strongly spending responds to real rates)", sign: "$\\sigma > 0$" },
          { symbol: "\\kappa > 0", meaning: "Slope of the Phillips curve (price flexibility / pass-through of output gap to inflation)", sign: "$\\kappa > 0$" },
          { symbol: "\\beta \\in (0,1)", meaning: "Household discount factor ($\\approx 0.99$ quarterly)", sign: "$0 < \\beta < 1$" },
          { symbol: "\\phi_\\pi, \\phi_y", meaning: "Policy reaction weights on the inflation gap and output gap (superscripts $\\text{T93}$ vs $\\text{NK}$ denote parameterization)", sign: "Policy choice" },
          { symbol: "\\epsilon_t^d,\\; \\epsilon_t^s", meaning: "Exogenous demand shock (spending shift) and cost-push supply shock (production cost shift)", sign: "Shocks" }
        ],
        lab: "nk-lab"
      },
      3: {
        summary: "The 4-equation core is the skeleton inside EDO, FRBNY DSGE, and SIGMA—expanded with habit formation, investment adjustment costs, wage rigidity, and financial frictions.",
        paragraphs: [
          "Clarida, Galí, & Gertler (1999) synthesized this canonical framework as the 'science of monetary policy.' Smets & Wouters (2007) scaled it into an estimated medium-scale Bayesian DSGE capable of competing with unrestricted VARs on U.S. forecasting—providing the blueprint for the New York Fed's FRBNY DSGE and the Board's EDO.",
          "**Key limitations:** (1) At the {{effective lower bound}} ($i_t \\ge 0$), the Taylor Rule binds and the central bank loses standard rate-cut traction, forcing reliance on forward guidance and {{quantitative easing}}. (2) Because $r_t^*$ and $Y_t^*$ are unobserved, real-time mismeasurement can cause systematic policy errors. (3) Standard 4-equation models assume a single representative household and frictionless financial markets."
        ],
        sources: ["clarida1999", "smets2007", "delnegro2013", "chung2010"]
      }
    }
  },

  {
    id: "financial-coupling",
    number: "03",
    shortTitle: "Financial Coupling",
    title: "Mathematical Layer II: Real–Financial Coupling & Credit Amplification",
    diagramNode: "financial-system",
    question: "How do balance sheets, bank leverage, and asset prices turn a modest economic downturn into a systemic financial crisis?",
    levels: {
      0: {
        summary: "In the baseline 4-equation model, there is only one interest rate and no banks. Post-2008 macroeconomics adds three formal bridges showing how credit spreads and leverage amplify real shocks.",
        paragraphs: [
          "**Borrower Balance Sheets (Financial Accelerator):** Lenders cannot costlessly verify a borrower's project quality. The less 'skin in the game' (net worth) a firm has relative to its assets, the higher the {{credit spread}} lenders charge. When asset prices fall, borrower net worth shrinks, spreads widen, investment collapses, and asset prices fall further.",
          "**Bank Balance Sheets (Leverage Constraints):** Banks finance risky loans with short-term deposits and thin equity cushions. If loan losses erode bank equity, depositors and regulators force banks to shrink assets by a multiple of the lost capital—creating a credit crunch even for healthy borrowers.",
          "**Asset Pricing (Stochastic Discount Factor):** Asset prices are not mechanical multiples of cash flows; they weight future payouts by how painful the state of the world is. When risk aversion spikes in a downturn, discount factors jump and asset prices drop immediately."
        ]
      },
      1: {
        summary: "Consider a commercial real estate (CRE) price drop: it hits both sides of the credit market simultaneously—borrower collateral and bank equity.",
        paragraphs: [
          "1. **Initial Hit:** Office valuations $Q_t$ drop due to a structural demand shift. Real estate borrowers immediately lose net worth $N_t$ (their equity absorbs the first loss).",
          "2. **BGG Channel (Demand for Credit):** With lower net worth relative to capital ($N_t / (Q_t K_{t+1})$ falls), lenders demand a wider external finance premium. Refinancing becomes prohibitively expensive, halting new construction.",
          "3. **Gertler–Karadi Channel (Supply of Credit):** Regional banks holding commercial real estate loans suffer losses that reduce bank equity $N_t^b$. Bound by their {{leverage}} ceiling $Q_t S_t^b \\le \\phi_t N_t^b$, banks must cut lending across *all* sectors—including small businesses unrelated to real estate—feeding directly back into the real economy's IS curve."
        ],
        callout: {
          kind: "note",
          title: "Endogenous Leverage in Gertler–Karadi (2011)",
          body: "In Gertler–Karadi, the maximum leverage multiple $\\phi_t$ is not a fixed regulatory constant. It arises from an incentive-compatibility constraint: if a banker can abscond with a fraction $\\lambda$ of assets, depositors only lend up to the point where the bank's franchise value exceeds what the banker could divert. When expected profitability falls, $\\phi_t$ itself shrinks—tightening credit twice."
        }
      },
      2: {
        summary: "Three canonical macro-financial equations: BGG external finance premium (nonlinear and log-linearized), Gertler–Karadi intermediary leverage bound, and the SDF asset-pricing equation.",
        equations: [
          {
            label: "1a. Financial Accelerator — Nonlinear Form (Bernanke, Gertler, & Gilchrist, 1999)",
            latex: "\\frac{\\mathbb{E}_t[R_{t+1}^k]}{R_t} = s\\!\\left(\\frac{N_{t+1}}{Q_t K_{t+1}}\\right), \\qquad s'(\\cdot) < 0, \\quad s(1) = 1",
            note: "The gross external finance premium is a strictly decreasing function of the borrower's internal equity share. When a firm self-finances completely ($N_{t+1} = Q_t K_{t+1}$), the spread vanishes ($s(1) = 1$)."
          },
          {
            label: "1b. Financial Accelerator — Log-Linearized DSGE Form",
            latex: "\\mathbb{E}_t[r_{t+1}^k] - r_t = \\nu\\,(q_t + k_{t+1} - n_t), \\qquad \\nu = -\\frac{s'(\\cdot)\\,(N/QK)}{s(\\cdot)} > 0",
            note: "Lowercase letters denote log-deviations from steady state; $\\nu > 0$ is the elasticity of the credit spread with respect to borrower leverage. This is the linear form embedded in FRBNY DSGE."
          },
          {
            label: "2. Bank Leverage Constraint (Gertler & Karadi, 2011)",
            latex: "Q_t S_t^b \\le \\phi_t\\, N_t^b, \\qquad \\phi_t = \\frac{\\eta_t}{\\lambda - \\nu_t^{\\text{GK}}}",
            note: "Intermediary asset holdings $Q_t S_t^b$ cannot exceed an endogenous multiple $\\phi_t$ of bank net worth $N_t^b$, where $\\lambda \\in (0,1)$ is the divertible asset fraction (distinct from policy weights $\\lambda_y, \\lambda_i$ in §01), $\\nu_t^{\\text{GK}}$ is the marginal value of bank assets (distinct from BGG elasticity $\\nu$), and $\\eta_t$ is the marginal value of bank net worth."
          },
          {
            label: "3. Stochastic Discount Factor (Fundamental Asset Pricing)",
            latex: "Q_t = \\mathbb{E}_t\\!\\left[\\Lambda_{t,t+1}\\,(D_{t+1} + Q_{t+1})\\right], \\qquad \\Lambda_{t,t+1} = \\beta\\,\\frac{u'(C_{t+1})}{u'(C_t)}",
            note: "Prices any risky claim with cash flow $D_{t+1}$ and resale price $Q_{t+1}$. Expanding the covariance yields risk premia proportional to $-\\text{Cov}_t(\\Lambda_{t,t+1}, R_{t+1})$."
          }
        ],
        params: [
          { symbol: "R_{t+1}^k,\\; R_t", meaning: "Gross return on risky capital ($1 +$ net return) and gross risk-free real interest rate", sign: "Gross rates" },
          { symbol: "r_{t+1}^k, r_t, q_t, k_{t+1}, n_t", meaning: "Lowercase log-deviations of return on capital, risk-free rate, asset price, capital stock, and net worth from steady state", sign: "Log-deviations" },
          { symbol: "s(\\cdot),\\; s'(\\cdot)", meaning: "External finance premium function of borrower equity share $N/(QK)$, with negative derivative $s' < 0$", sign: "$s \\ge 1,\\; s' < 0$" },
          { symbol: "N_t,\\; N_t^b", meaning: "Non-financial borrower net worth (equity); financial intermediary (bank) equity", sign: "$> 0$" },
          { symbol: "Q_t", meaning: "Market price of physical capital / financial assets", sign: "$> 0$" },
          { symbol: "K_{t+1},\\; S_t^b", meaning: "Physical capital stock purchased at $t$ for use at $t+1$; quantity of financial claims held by banks", sign: "$> 0$" },
          { symbol: "\\nu > 0", meaning: "BGG elasticity of the external finance premium with respect to borrower leverage ($\\approx 0.05$ in US DSGE)", sign: "$\\nu > 0$" },
          { symbol: "\\phi_t,\\; \\lambda,\\; \\eta_t,\\; \\nu_t^{\\text{GK}}", meaning: "GK endogenous bank leverage cap $\\phi_t$; fraction $\\lambda$ of assets a banker can divert (distinct from §01 $\\lambda_y, \\lambda_i$); marginal value of bank net worth $\\eta_t$ and bank assets $\\nu_t^{\\text{GK}}$", sign: "$\\phi_t > 1,\\; 0 < \\lambda < 1$" },
          { symbol: "\\Lambda_{t,t+1},\\; D_{t+1}", meaning: "Stochastic discount factor discounting $t+1$ to $t$; risky asset dividend / cash flow paid at $t+1$", sign: "$\\Lambda > 0$" },
          { symbol: "\\beta,\\; u'(C_t)", meaning: "Household discount factor $\\beta \\in (0,1)$ and marginal utility of consumption $u'(C_t)$ at consumption level $C_t$", sign: "$\\beta \\in (0,1),\\; u' > 0$" }
        ],
        lab: "bgg-lab"
      },
      3: {
        summary: "These mechanisms bridge academic finance and operational central banking—most visibly in the NY Fed DSGE and nonlinear crisis models.",
        paragraphs: [
          "Bernanke, Gertler, & Gilchrist (1999) laid the micro-foundation (costly state verification) that the New York Fed later integrated directly into FRBNY DSGE (Del Negro et al., 2013), where credit spreads (such as Baa–Treasury spreads) serve as an observable input that sharpens real-time recession forecasts.",
          "Gertler & Karadi (2011) extended this to financial intermediaries to model unconventional monetary policy (credit easing / QE) when private banks are constrained. Brunnermeier & Sannikov (2014) moved beyond local log-linearization to global nonlinear dynamics, showing a 'volatility paradox': low exogenous risk can encourage higher leverage, making the system *more* vulnerable to sudden regime shifts."
        ],
        sources: ["bgg1999", "gertler2011", "brunnermeier2014", "delnegro2013"]
      }
    }
  },

  {
    id: "fci-g",
    number: "04",
    shortTitle: "FCI-G Index",
    title: "Measuring Financial Headwinds: The Federal Reserve's FCI-G",
    diagramNode: "fci-g",
    question: "How does the Federal Reserve translate movements across stocks, bonds, mortgages, home prices, and the dollar into a single macroeconomic growth forecast?",
    levels: {
      0: {
        summary: "The Financial Conditions Impulse on Growth (FCI-G) aggregates seven core financial variables into a single number directly interpretable in GDP growth percentage points.",
        paragraphs: [
          "Wall Street and central banks have long tracked financial conditions indexes (FCIs), but traditional FCIs combine dozens of market series using purely statistical averages (like principal components). That tells you whether markets look 'tighter than normal,' not how much GDP growth will actually slow down.",
          "In June 2023, Federal Reserve Board economists introduced {{fci-g}} to solve that problem. Instead of statistical weights, FCI-G weights seven key financial prices by their estimated macroeconomic impact inside the Board's flagship **FRB/US** model. A reading of **+1.0** means cumulative financial tightening is projected to subtract **1 percentage point** from real GDP growth over the coming year; **−1.0** means a 1-percentage-point tailwind."
        ]
      },
      1: {
        summary: "FCI-G explicitly accounts for policy transmission lags—recognizing that a mortgage-rate jump today still restrains housing and spending quarters later.",
        paragraphs: [
          "Because real-economy spending reacts with a delay, FCI-G tracks cumulative changes in each financial variable over a lookback window (published in both a **1-year** baseline and a **3-year** lookback variant to capture longer-lasting effects of rate and asset-price cycles).",
          "Higher interest rates (fed funds, 10-year Treasury, 30-year mortgage, BBB corporate yield) and a stronger U.S. dollar enter with **positive** weights (tightening = headwind). Higher equity prices and higher home prices enter with **negative** weights (wealth gains = tailwind)."
        ]
      },
      2: {
        summary: "Weighted distributed-lag impulse aggregation across seven financial indicators using FRB/US dynamic GDP multipliers.",
        equations: [
          {
            label: "FCI-G Weighted Impulse Equation (Ajello et al., 2023)",
            latex: "\\text{FCI-G}_t = \\sum_{j=1}^{7} \\sum_{k=0}^{H} w_{j,k}\\,\\Delta x_{j,t-k}",
            note: "Aggregates lagged changes across seven financial indicators weighted by their FRB/US dynamic GDP growth multipliers."
          }
        ],
        params: [
          { symbol: "\\text{FCI-G}_t", meaning: "Financial Conditions Impulse on Growth at time $t$, in percentage points of year-ahead real GDP growth ($+1 = 1$ pp drag)", sign: "pp of GDP" },
          { symbol: "j \\in \\{1,\\dots,7\\}", meaning: "Index over the seven financial variables listed in Table 4.1 below", sign: "$1$ to $7$" },
          { symbol: "k \\in \\{0,\\dots,H\\}", meaning: "Lag index over the lookback horizon $H$ ($1$-year baseline or $3$-year window)", sign: "Lag" },
          { symbol: "\\Delta x_{j,t-k}", meaning: "Change in financial indicator $j$ at lag $k$ (percentage points for interest rates; percent changes for equity, house prices, and dollar)", sign: "Market move" },
          { symbol: "w_{j,k}", meaning: "FRB/US model-derived impulse weight mapping a move in indicator $j$ at lag $k$ to year-ahead real GDP growth", sign: "Model weight" }
        ],
        table: {
          caption: "Table 4.1 — The Seven Variables of the Federal Reserve's FCI-G (Ajello et al., 2023)",
          headers: ["#", "Financial Variable", "Series / Benchmark", "Transmission Channel", "Sign of Increase on FCI-G"],
          rows: [
            ["1", "Federal funds rate", "Effective federal funds rate", "Short-term borrowing & policy stance", "+ (Headwind / Tightening)"],
            ["2", "10-year Treasury yield", "Constant-maturity 10Y yield", "Long-term benchmark & term premia", "+ (Headwind / Tightening)"],
            ["3", "30-year fixed mortgage rate", "Freddie Mac PMMS 30Y", "Residential investment & refinancing", "+ (Headwind / Tightening)"],
            ["4", "BBB corporate bond yield", "ICE BofA / Moody's BBB", "Corporate cost of debt & credit spreads", "+ (Headwind / Tightening)"],
            ["5", "Equity prices", "Dow Jones U.S. Total Stock Market", "Household wealth & {{tobin's q}} investment", "− (Tailwind / Easing)"],
            ["6", "House prices", "Zillow Home Value Index", "Housing wealth & collateral channel", "− (Tailwind / Easing)"],
            ["7", "U.S. dollar exchange rate", "Nominal Broad U.S. Dollar Index", "Net exports & import competitiveness", "+ (Headwind / Tightening)"]
          ]
        }
      },
      3: {
        summary: "Published monthly by Federal Reserve Board staff as a transparent bridge between market prices and the FRB/US macro forecast.",
        paragraphs: [
          "**Strengths:** Units are directly meaningful (percentage points of year-ahead GDP growth), weights reflect structural macro multipliers rather than market variance, and transmission lags are built in.",
          "**Limitations:** Weights are linear and time-invariant (derived from normal-times FRB/US multipliers), so FCI-G does not capture nonlinear banking panics, credit-rationing thresholds (like a Gertler–Karadi freeze), or private-credit lending terms outside public bond yields."
        ],
        sources: ["ajello2023", "brayton2014tool"]
      }
    }
  },

  {
    id: "model-stack",
    number: "05",
    shortTitle: "Fed Model Stack",
    title: "The Institutional Model Stack: The Federal Reserve's 'Suite of Models'",
    diagramNode: "model-stack",
    question: "Which models do Federal Reserve staff actually run for FOMC policy analysis, how do they differ, and where do research frontiers like HANK fit?",
    levels: {
      0: {
        summary: "No single model can simultaneously fit granular U.S. national accounts, handle counterfactual regime shifts, capture global trade spillovers, and model household wealth inequality. The Fed maintains a division of labor.",
        paragraphs: [
          "At the **Federal Reserve Board** in Washington, staff rely on three workhorse institutional models for {{tealbook}} forecasting and policy simulations: **FRB/US** (large-scale empirical workhorse), **EDO** (domestic structural DSGE cross-check), and **SIGMA** (seven-block global open-economy DSGE).",
          "At the **Federal Reserve Bank of New York**, staff maintain prominent complementary tools used across the System: **FRBNY DSGE** (which embeds BGG financial frictions and credit spreads) and the **Holston–Laubach–Williams (HLW)** state-space filter for estimating the unobserved {{neutral real rate}} r*.",
          "Alongside these operational models sit **empirical time-series tools ({{svar}})** for data-driven impulse responses and the **research frontier ({{hank}})**, which models household heterogeneity and distributional channels—informing staff thinking and special memos rather than serving as a routine pre-FOMC baseline."
        ]
      },
      1: {
        summary: "Comparing how a 100-basis-point rate hike works across FRB/US, FRBNY DSGE, and HANK reveals why model triangulation matters.",
        paragraphs: [
          "In **FRB/US**, staff can toggle {{var expectations}} (backward-looking VAR forecasts vs. forward-looking model-consistent expectations). That toggle directly tests how sensitive a policy path is to central bank credibility.",
          "In **FRBNY DSGE**, a rate hike works through both the standard real-rate IS channel and the BGG financial accelerator: higher rates depress asset values, widen credit spreads, and curb corporate investment.",
          "In **HANK** (Kaplan, Moll, & Violante, 2018), direct intertemporal substitution (wealthy households saving more when rates rise) accounts for only a small share of the spending drop. Most of the effect is **indirect**: slower investment and exports reduce labor demand and wages, which hits liquidity-constrained ('hand-to-mouth') households with high {{mpc}} hard, forcing immediate cuts in consumption."
        ]
      },
      2: {
        summary: "Structural comparison of the seven model families across institutional tier, expectations, financial frictions, and core mathematical method.",
        table: {
          caption: "Table 5.1 — Federal Reserve Institutional Model Stack & Research Toolkit (Tiered by Operational Role)",
          headers: ["Model", "Institutional Tier", "Model Class", "Expectations", "Financial / Distributional Mechanism", "Primary Role"],
          rows: [
            ["FRB/US", "Board Production (FOMC)", "Large-scale semi-structural (~300 eqs)", "Toggleable: {{var expectations}}", "Rich asset prices, term structure, wealth effects (feeds FCI-G)", "Flagship baseline forecast, fiscal scoring, optimal control"],
            ["FRB/EDO", "Board Production (FOMC)", "Medium-scale domestic DSGE", "Rational / model-consistent", "Risk-premium shocks, capital/durable adjustment costs", "Structural cross-check on domestic business cycles & potential output"],
            ["SIGMA", "Board Production (FOMC)", "Multi-country open-economy DSGE (7 blocks)", "Rational / model-consistent", "Exchange rates, international bond markets, trade balances", "Global spillovers, foreign fiscal/monetary & commodity shocks"],
            ["FRBNY DSGE", "NY Fed Operational", "Medium-scale Bayesian DSGE", "Rational / model-consistent", "BGG financial accelerator + observable credit spreads", "Real-time output gap, $r^*$, and credit-cycle decomposition"],
            ["LW / HLW", "NY Fed / System Tool", "State-space {{kalman filter}}", "Reduced-form IS & Phillips", "None directly (extracts trend growth $g_t$ and $r_t^*$)", "Monitoring secular shifts in the neutral real rate $r^*$"],
            ["SVARs", "Empirical Benchmark", "{{svar}}", "Data-driven (no explicit $\\mathbb{E}_t$)", "Identified via sign, timing, or high-frequency rate surprises", "Model-free empirical impulse responses to validate DSGEs"],
            ["HANK", "Research Frontier", "Heterogeneous-agent DSGE (incomplete markets)", "Rational + idiosyncratic income risk", "Liquid vs. illiquid wealth, borrowing limits, {{mpc}} heterogeneity", "Distributional effects & indirect labor-income transmission"]
          ]
        }
      },
      3: {
        summary: "Primary documentation for each institutional model in the stack.",
        paragraphs: [
          "Notice the institutional distinction that LLM summaries often blur: **FRB/US**, **EDO**, and **SIGMA** are Federal Reserve Board models maintained in Washington for FOMC Tealbook briefings; **FRBNY DSGE** and **HLW** are New York Fed models; **HANK** is a transformative academic and staff-research class (pioneered by Kaplan, Moll, & Violante 2018) rather than a single production FOMC forecasting engine.",
          "SIGMA's published exposition (Erceg, Guerrieri, & Gust 2005/2006) often uses a two-country variant for clarity, while the Board's policy configuration models **seven country blocks**: the United States, Euro Area, Japan, Canada, Mexico, Developing Asia, and Rest of the World."
        ],
        sources: ["brayton2014tool", "brayton2014opt", "chung2010", "delnegro2013", "erceg2006", "hlw2017", "kmv2018"]
      }
    }
  },

  {
    id: "bibliography",
    number: "06",
    shortTitle: "Sources & Prompts",
    title: "Vetted Primary Bibliography & Progressive Inquiry Protocol",
    diagramNode: "sources",
    question: "Which primary papers anchor each layer of this framework, and what structured questions test mastery across all four depths?",
    levels: {
      0: {
        summary: "Every equation and model in this explorer traces directly to peer-reviewed journals or official Federal Reserve technical documentation.",
        paragraphs: [
          "All 13 citations below have been vetted against official Federal Reserve Board, New York Fed, and journal records. An unverified SSRN link from an earlier draft (`abstract_id=3750027`) was removed rather than carried forward unconfirmed."
        ]
      },
      1: {
        summary: "Four progressive inquiry prompts—corrected so Prompt 2 matches the exact Taylor Rule parameterization—for testing understanding or interrogating an LLM.",
        prompts: [
          {
            level: "Level 1 — System-Level Intuition",
            text: "Trace a negative cost-push supply shock (oil spike) versus a positive demand shock (fiscal surge) through all four modules of the core control loop (IS, Phillips Curve, Taylor Rule, Fisher Equation). Explain why the demand shock allows 'divine coincidence' while the supply shock forces a dual-mandate tradeoff."
          },
          {
            level: "Level 2 — Expectations & Determinacy",
            text: "Using the New Keynesian Taylor Rule $i_t = r_t^* + \\pi^* + \\phi_\\pi(\\pi_t - \\pi^*) + \\phi_y y_t$ (or equivalently $\\phi_\\pi^{\\text{T93}} \\le 0$ in Taylor's 1993 form), show why violating the Taylor Principle ($\\partial i_t / \\partial \\pi_t \\le 1$) turns negative feedback into positive feedback via the Fisher Equation, and derive the exact Bullard–Mitra determinacy boundary $\\kappa(\\phi_\\pi - 1) + (1 - \\beta)\\phi_y > 0$."
          },
          {
            level: "Level 3 — Macro-Financial Coupling",
            text: "Model a 25% commercial real estate valuation shock simultaneously through (a) the BGG external finance premium (nonlinear and log-linearized), (b) the Gertler–Karadi bank leverage constraint with endogenous $\\phi_t$, and (c) the Federal Reserve's FCI-G index. Identify which channels FCI-G captures and which nonlinear thresholds it misses."
          },
          {
            level: "Level 4 — Cross-Model Triangulation",
            text: "Compare the transmission of an unexpected 100 bps federal funds rate hike across FRB/US (comparing VAR vs. model-consistent expectations), FRBNY DSGE (BGG credit spreads), and HANK (direct intertemporal substitution vs. indirect labor-income channel). Explain why distributional heterogeneity changes the fiscal–monetary interaction."
          }
        ]
      },
      2: {
        summary: "Full vetted primary bibliography with exact journal/series metadata and verified institutional URLs.",
        showFullBib: true
      },
      3: {
        summary: "Recommended reading order (Zwick progression: intuition -> core math -> financial frictions -> institutional practice).",
        paragraphs: [
          "**Start here (Core Loop):** Clarida, Galí, & Gertler (1999) for the clearest exposition of the 4-equation New Keynesian framework, followed by Brayton et al. (2014) FEDS Notes to see how the Board operationalizes FRB/US and optimal control.",
          "**Then add Finance:** Bernanke, Gertler, & Gilchrist (1999) for borrower balance sheets, Gertler & Karadi (2011) for bank leverage and QE, and Ajello et al. (2023) for how the Fed translates seven financial series into FCI-G.",
          "**Finally, Frontier & Global:** Del Negro et al. (2013) for FRBNY DSGE, Holston, Laubach, & Williams (2017) for estimating r*, and Kaplan, Moll, & Violante (2018) for HANK."
        ],
        showFullBib: true
      }
    }
  }
];

export const BIBLIOGRAPHY = {
  brayton2014tool: {
    authors: "Brayton, F., Laubach, T., & Reifschneider, D.",
    year: 2014,
    title: "The FRB/US Model: A Tool for Macroeconomic Policy Analysis",
    venue: "FEDS Notes, Board of Governors of the Federal Reserve System",
    tag: "Board Production",
    url: "https://www.federalreserve.gov/econresdata/notes/feds-notes/2014/a-tool-for-macroeconomic-policy-analysis.html"
  },
  brayton2014opt: {
    authors: "Brayton, F., Laubach, T., & Reifschneider, D.",
    year: 2014,
    title: "Optimal-Control Monetary Policy in the FRB/US Model",
    venue: "FEDS Notes, Board of Governors of the Federal Reserve System",
    tag: "Optimal Control",
    url: "https://www.federalreserve.gov/econresdata/notes/feds-notes/2014/optimal-control-monetary-policy-in-frbus-20141121.html"
  },
  chung2010: {
    authors: "Chung, H., Kiley, M. T., & Laforte, J.-P.",
    year: 2010,
    title: "Documentation of the Estimated, Dynamic, Optimization-based (EDO) Model of the U.S. Economy: 2010 Version",
    venue: "FEDS Working Paper 2010-29, Federal Reserve Board",
    tag: "Board Production",
    url: "https://www.federalreserve.gov/econres/feds/documentation-of-the-estimated-dynamic-optimization-based-edo-model-of-the-us-economy-2010-version.htm"
  },
  delnegro2013: {
    authors: "Del Negro, M., Eusepi, S., Giannoni, M., Sbordone, A., Tambalotti, A., Cocci, M., Hasegawa, R., & Linder, M. H.",
    year: 2013,
    title: "The FRBNY DSGE Model",
    venue: "Federal Reserve Bank of New York Staff Report No. 647",
    tag: "NY Fed Operational",
    url: "https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr647.pdf"
  },
  erceg2006: {
    authors: "Erceg, C. J., Guerrieri, L., & Gust, C.",
    year: 2006,
    title: "SIGMA: A New Open Economy Model for Policy Analysis",
    venue: "International Journal of Central Banking (IFDP Working Paper 835, 2005)",
    tag: "Board Production",
    url: "https://www.federalreserve.gov/econres/ifdp/sigma-a-new-open-economy-model-for-policy-analysis.htm"
  },
  ajello2023: {
    authors: "Ajello, A., Cavallo, M., Favara, G., Peterman, W. B., Schindler, J. W., & Sinha, N. R.",
    year: 2023,
    title: "A New Index to Measure U.S. Financial Conditions (FCI-G)",
    venue: "FEDS Notes, Board of Governors of the Federal Reserve System (June 30, 2023)",
    tag: "Financial Index",
    url: "https://www.federalreserve.gov/econres/notes/feds-notes/a-new-index-to-measure-us-financial-conditions-20230630.html"
  },
  clarida1999: {
    authors: "Clarida, R., Galí, J., & Gertler, M.",
    year: 1999,
    title: "The Science of Monetary Policy: A New Keynesian Perspective",
    venue: "Journal of Economic Literature, 37(4), 1661–1707",
    tag: "NK Foundation",
    url: "https://www.aeaweb.org/articles?id=10.1257/jel.37.4.1661"
  },
  smets2007: {
    authors: "Smets, F., & Wouters, R.",
    year: 2007,
    title: "Shocks and Frictions in US Business Cycles: A Bayesian DSGE Approach",
    venue: "American Economic Review, 97(3), 586–606",
    tag: "NK Foundation",
    url: "https://www.aeaweb.org/articles?id=10.1257/aer.97.3.586"
  },
  bgg1999: {
    authors: "Bernanke, B. S., Gertler, M., & Gilchrist, S.",
    year: 1999,
    title: "The Financial Accelerator in a Quantitative Business Cycle Framework",
    venue: "Handbook of Macroeconomics, Vol. 1C, Ch. 21, 1341–1393",
    tag: "Macro-Finance",
    url: "https://ideas.repec.org/h/eee/macchp/1-21.html"
  },
  gertler2011: {
    authors: "Gertler, M., & Karadi, P.",
    year: 2011,
    title: "A Model of Unconventional Monetary Policy",
    venue: "Journal of Monetary Economics, 58(1), 17–34",
    tag: "Macro-Finance",
    url: "https://www.sciencedirect.com/science/article/pii/S0304393210001261"
  },
  brunnermeier2014: {
    authors: "Brunnermeier, M. K., & Sannikov, Y.",
    year: 2014,
    title: "A Macroeconomic Model with a Financial Sector",
    venue: "American Economic Review, 104(2), 379–421",
    tag: "Macro-Finance",
    url: "https://www.aeaweb.org/articles?id=10.1257/aer.104.2.379"
  },
  hlw2017: {
    authors: "Holston, K., Laubach, T., & Williams, J. C.",
    year: 2017,
    title: "Measuring the Natural Rate of Interest: International Trends and Determinants",
    venue: "Journal of International Economics, 108(S1), S59–S75",
    tag: "State-Space r*",
    url: "https://www.sciencedirect.com/science/article/pii/S0022199617300065"
  },
  kmv2018: {
    authors: "Kaplan, G., Moll, B., & Violante, G. L.",
    year: 2018,
    title: "Monetary Policy According to HANK",
    venue: "American Economic Review, 108(3), 697–743",
    tag: "Research Frontier",
    url: "https://www.aeaweb.org/articles?id=10.1257/aer.20160042"
  }
};
