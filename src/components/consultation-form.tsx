"use client";

import { FormEvent, useState } from "react";

interface BriefDraft {
  name: string;
  company: string;
  email: string;
  profile: string;
  volume: string;
  focus: string;
  notes: string;
}

const initialDraft: BriefDraft = {
  name: "",
  company: "",
  email: "",
  profile: "Consultancy or studio",
  volume: "100 – 300 transactions / month",
  focus: "Monthly bookkeeping & reporting",
  notes: "",
};

export function ConsultationForm() {
  const [draft, setDraft] = useState<BriefDraft>(initialDraft);
  const [preview, setPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      "LEDGER & LOOM — CONSULTATION BRIEF (LOCAL PREVIEW)",
      "Note: No backend is connected. No data has been transmitted.",
      "",
      `Name: ${draft.name || "Not provided"}`,
      `Company: ${draft.company || "Not provided"}`,
      `Email: ${draft.email || "Not provided"}`,
      `Business profile: ${draft.profile}`,
      `Estimated monthly volume: ${draft.volume}`,
      `Primary focus: ${draft.focus}`,
      `Context notes: ${draft.notes || "None"}`,
    ];
    setPreview(lines.join("\n"));
    setCopied(false);
  }

  async function handleCopy() {
    if (!preview) return;
    try {
      await navigator.clipboard.writeText(preview);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <div className="notice-box">
        <strong>Demonstration mode:</strong> Please do not enter bank credentials or sensitive
        tax records. This form generates a local, copyable brief preview only.
      </div>

      <div className="form-grid" style={{ marginTop: "0.75rem" }}>
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            type="text"
            placeholder="Jordan Ellis"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="company">Company name</label>
          <input
            id="company"
            type="text"
            placeholder="Northwind Advisory (Demo)"
            value={draft.company}
            onChange={(e) => setDraft({ ...draft, company: e.target.value })}
            required
          />
        </div>

        <div className="field field-full">
          <label htmlFor="email">Work email</label>
          <input
            id="email"
            type="email"
            placeholder="jordan@company.example"
            value={draft.email}
            onChange={(e) => setDraft({ ...draft, email: e.target.value })}
            required
          />
        </div>

        <div className="field field-full">
          <label htmlFor="profile">Business profile</label>
          <select
            id="profile"
            value={draft.profile}
            onChange={(e) => setDraft({ ...draft, profile: e.target.value })}
          >
            <option>Consultancy or studio</option>
            <option>Small operating team</option>
            <option>Digital / B2B founder</option>
            <option>Multi-entity group</option>
          </select>
        </div>

        <div className="field field-full">
          <label htmlFor="volume">Approximate monthly volume</label>
          <select
            id="volume"
            value={draft.volume}
            onChange={(e) => setDraft({ ...draft, volume: e.target.value })}
          >
            <option>Under 100 transactions / month</option>
            <option>100 – 300 transactions / month</option>
            <option>300 – 750 transactions / month</option>
            <option>750+ transactions / month</option>
          </select>
        </div>

        <div className="field field-full">
          <label htmlFor="focus">Primary engagement focus</label>
          <select
            id="focus"
            value={draft.focus}
            onChange={(e) => setDraft({ ...draft, focus: e.target.value })}
          >
            <option>Monthly bookkeeping &amp; reporting</option>
            <option>Historical cleanup &amp; catch-up</option>
            <option>Year-end tax-ready handoff</option>
            <option>Payroll &amp; vendor tracking support</option>
          </select>
        </div>

        <div className="field field-full">
          <label htmlFor="notes">Optional context</label>
          <textarea
            id="notes"
            rows={4}
            placeholder="Accounting tools you use, reporting deadlines, or team size..."
            value={draft.notes}
            onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
          />
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.75rem" }}>
        <button type="submit" className="btn btn-navy">
          Generate Local Brief
        </button>
        {preview && (
          <button type="button" className="btn btn-outline" onClick={handleCopy}>
            {copied ? "Copied to Clipboard" : "Copy Brief"}
          </button>
        )}
      </div>

      {preview && (
        <div className="brief-preview" role="status" aria-live="polite">
          <div className="mono" style={{ fontSize: "0.74rem", textTransform: "uppercase" }}>
            Local Brief Ready — Not Sent Online
          </div>
          <pre>{preview}</pre>
        </div>
      )}
    </form>
  );
}
