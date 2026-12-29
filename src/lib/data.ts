export const accountingServices = [
  {
    code: "01",
    id: "bookkeeping",
    title: "Monthly Bookkeeping",
    tagline: "Reconciled ledgers, steady cadence",
    description:
      "Consistent transaction categorization, bank and card reconciliations, and clean chart-of-accounts discipline every single month.",
    points: [
      "Monthly bank, credit & payment-processor reconciliation",
      "Consistent expense categorization & memo notes",
      "Catch-up / cleanup scoping for backlogged periods",
    ],
  },
  {
    code: "02",
    id: "financial-reporting",
    title: "Financial Reporting",
    tagline: "Plain-language owner summaries",
    description:
      "Profit & loss, balance sheet, and cash-flow views packaged with a concise executive note highlighting what changed and why.",
    points: [
      "Monthly P&L, balance sheet & trailing cash trend",
      "Department, retainer, or project margin tagging",
      "Short written walkthrough without spreadsheet jargon",
    ],
  },
  {
    code: "03",
    id: "tax-preparation",
    title: "Tax-Prep Coordination",
    tagline: "Organized year-end handover",
    description:
      "Structured document checklists and clean year-end packages prepared so your licensed tax professional can file efficiently. (No regulated tax-filing license is claimed in this concept.)",
    points: [
      "Quarterly estimated-document reminders & folder hygiene",
      "Contractor 1099/vendor summary prep checklist",
      "Direct coordination package for your external CPA/tax advisor",
    ],
  },
  {
    code: "04",
    id: "payroll-support",
    title: "Payroll Support",
    tagline: "Reliable pay-cycle administration",
    description:
      "Ongoing bookkeeping alignment for payroll runs, owner draws, benefit deductions, and clear labor-cost visibility.",
    points: [
      "Payroll journal entry reconciliation & liability checks",
      "Contractor vs. payroll categorization review",
      "Clean alignment with your chosen payroll platform",
    ],
  },
];

export const clientProfiles = [
  {
    label: "Consultancies & Studios",
    title: "Independent service businesses",
    summary:
      "Founders balancing client retainers, contractor invoices, and project cash flow who want predictable monthly closes.",
    needs: ["Retainer tracking", "Contractor cost clarity", "Clean quarterly packs"],
  },
  {
    label: "Small Operating Teams",
    title: "Growing SMEs (5–40 staff)",
    summary:
      "Owners outgrowing DIY spreadsheets who need reliable monthly reporting, payroll alignment, and clean audit trails.",
    needs: ["Multi-account reconciliation", "Department margins", "Year-end readiness"],
  },
  {
    label: "Digital & B2B Founders",
    title: "Online & software operators",
    summary:
      "Businesses reconciling Stripe, multi-currency payouts, SaaS subscriptions, and deferred revenue patterns.",
    needs: ["Processor payout matching", "Burn & runway notes", "Board-ready summaries"],
  },
];

export const onboardingSteps = [
  {
    step: "01",
    title: "Discovery Brief",
    detail: "Share your entity type, transaction volume, tools, and reporting priorities.",
  },
  {
    step: "02",
    title: "Ledger Review",
    detail: "Assess existing accounts, chart-of-accounts structure, and any catch-up needs.",
  },
  {
    step: "03",
    title: "System Setup",
    detail: "Standardize naming rules, document folders, and monthly close checklists.",
  },
  {
    step: "04",
    title: "Monthly Cadence",
    detail: "Predictable reconciliation, owner summary, and asynchronous Q&A every month.",
  },
];

export const faqItems = [
  {
    q: "Are you a licensed CPA or tax-filing firm?",
    a: "Ledger & Loom is a fictional concept website by HK Labs. In this demo, tax preparation refers to bookkeeping organization and year-end coordination alongside a licensed external tax advisor.",
  },
  {
    q: "Which accounting platforms do you typically support?",
    a: "Modern engagements commonly pair with cloud ledgers such as Xero or QuickBooks Online plus structured document storage. Final stack compatibility is confirmed during discovery.",
  },
  {
    q: "How do I transition from an existing bookkeeper or spreadsheet?",
    a: "We start with a read-only diagnostic checklist, preserve prior-year closed periods, and run one parallel reconciliation month so nothing falls through the cracks.",
  },
  {
    q: "Does submitting the consultation form send my financial data?",
    a: "No. This concept site has no backend connected and asks for zero sensitive account numbers or tax IDs. It generates a copyable local brief only.",
  },
];
