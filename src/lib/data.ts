export interface AccountingService {
  slug: string;
  code: string;
  title: string;
  summary: string;
  cadence: string;
  deliverables: string[];
}

export interface ClientProfile {
  slug: string;
  title: string;
  fit: string;
  description: string;
  needs: string[];
}

export interface OnboardingStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const accountingServices: AccountingService[] = [
  {
    slug: "bookkeeping",
    code: "LL-01",
    title: "Monthly Bookkeeping",
    summary:
      "Accurate transaction coding, bank and card reconciliations, and clean chart-of-accounts discipline every month.",
    cadence: "Monthly close",
    deliverables: [
      "Bank, credit card, and payment-processor reconciliation",
      "Consistent expense and revenue categorization",
      "Short closing checklist flagging missing receipts",
    ],
  },
  {
    slug: "financial-reporting",
    code: "LL-02",
    title: "Financial Reporting",
    summary:
      "Readable profit-and-loss, balance sheet, and cash-flow summaries built for founders and operators—not just spreadsheets.",
    cadence: "Monthly or quarterly",
    deliverables: [
      "Executive P&L and balance sheet summary",
      "Plain-language variance notes on key categories",
      "Cash runway and expense-trend snapshots",
    ],
  },
  {
    slug: "tax-preparation",
    code: "LL-03",
    title: "Year-End Tax-Ready Books",
    summary:
      "Structured documentation and reconciled annual ledgers prepared cleanly for review with your licensed CPA or tax advisor.",
    cadence: "Quarterly & annual",
    deliverables: [
      "Reconciled year-end trial balance package",
      "Organized supporting-document checklist",
      "Clear handoff notes for external tax filing",
    ],
  },
  {
    slug: "payroll-support",
    code: "LL-04",
    title: "Payroll & Vendor Support",
    summary:
      "Reliable ledger tracking for payroll runs, contractor payments, and recurring supplier bills so cash obligations stay visible.",
    cadence: "Bi-weekly / monthly",
    deliverables: [
      "Payroll journal entry reconciliation",
      "Contractor payment categorization logs",
      "Upcoming bill and receivable tracking summaries",
    ],
  },
];

export const clientProfiles: ClientProfile[] = [
  {
    slug: "consultancies",
    title: "Consultancies & Creative Studios",
    fit: "2–25 person service firms",
    description:
      "Clean retainer tracking, project expense separation, and predictable monthly reporting without hiring an internal controller.",
    needs: [
      "Project- or client-level revenue clarity",
      "Software and contractor spend oversight",
      "Reliable monthly close for partner reviews",
    ],
  },
  {
    slug: "operating-teams",
    title: "Small Operating Teams",
    fit: "Local & multi-unit operators",
    description:
      "Structured reconciliations, vendor bill visibility, and repeatable documentation rhythms for busy business owners.",
    needs: [
      "Separated operating vs. reserve accounts",
      "Monthly cash-flow summaries in plain English",
      "Organized year-end handoff for tax advisors",
    ],
  },
  {
    slug: "b2b-founders",
    title: "Digital & B2B Founders",
    fit: "SaaS, e-commerce & product teams",
    description:
      "Consistent accrual-minded habits, clean payment-processor payouts, and board-ready financial summaries.",
    needs: [
      "Processor fee and payout reconciliation",
      "Recurring revenue vs. one-off service splits",
      "Quarterly variance snapshots for planning",
    ],
  },
];

export const onboardingSteps: OnboardingStep[] = [
  {
    step: "01",
    title: "Discovery Brief",
    description:
      "Outline your business model, approximate monthly transaction volume, and reporting priorities in a structured brief.",
  },
  {
    step: "02",
    title: "Chart & Ledger Review",
    description:
      "Review existing accounts, bank feeds, and recurring categories to spot cleanup priorities early.",
  },
  {
    step: "03",
    title: "Clean Baseline Setup",
    description:
      "Align naming conventions, reconciliation checklists, and closing dates so every future month follows one rhythm.",
  },
  {
    step: "04",
    title: "Monthly Cadence",
    description:
      "Deliver consistent monthly closes paired with concise notes summarizing what changed and what needs attention.",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Does Ledger & Loom claim CPA licensing or legal tax advice?",
    answer:
      "No. This is an independent concept demonstration created by HK Labs. No real CPA license, audit authority, or legal tax advisory service is claimed.",
  },
  {
    question: "Is the consultation form connected to a live CRM or email server?",
    answer:
      "No. Submitting the form generates a structured consultation brief locally in your browser so you can inspect and copy it without transmitting financial details.",
  },
  {
    question: "Should I enter real bank numbers or sensitive financial records?",
    answer:
      "Never. Use only high-level estimates (such as monthly transaction range or team size) when testing the brief builder.",
  },
  {
    question: "Who is the editorial design system built for?",
    answer:
      "The typography, navy-and-off-white palette, and restrained layout are crafted for advisory, accounting, and bookkeeping practices seeking quiet credibility.",
  },
];
