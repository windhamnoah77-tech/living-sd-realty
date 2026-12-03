"use client";

import { useState } from "react";

import { checklists, type ChecklistId } from "../lib/checklists";

export default function ChecklistOffer({
  defaultId = "trustee",
  heading = "Get the free checklist",
  className = "",
}: {
  defaultId?: ChecklistId;
  heading?: string;
  className?: string;
}) {
  const [selected, setSelected] = useState<ChecklistId>(defaultId);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const chosen = checklists.find((c) => c.id === selected) ?? checklists[0];

  return (
    <div className={`card p-7 md:p-8 ${className}`}>
      <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">Free download</div>
      <h2 className="mt-3 brand-serif text-2xl md:text-3xl">{heading}</h2>
      <p className="mt-2 text-sm text-neutral-600 max-w-prose">
        A printable two-page checklist for San Diego sellers, with the steps in order and the
        sources behind them. Enter your name and email and it downloads right away.
      </p>

      {status === "done" ? (
        <div className="mt-6">
          <p className="text-sm text-neutral-700">Thanks. Your checklist is ready:</p>
          <a
            href={chosen.file}
            target="_blank"
            rel="noopener"
            className="mt-3 inline-flex px-5 py-3 rounded-2xl border border-gold bg-gold text-black hover:bg-gold-dark hover:border-gold-dark transition"
          >
            Download: {chosen.title}
          </a>
          <div className="mt-4 text-xs text-neutral-500">
            Questions as you work through it? Call or text Noah at{" "}
            <a className="underline" href="tel:+17073056499">(707) 305-6499</a>.
          </div>
        </div>
      ) : (
        <form
          className="mt-6 space-y-3 text-sm"
          onSubmit={async (e) => {
            e.preventDefault();
            setStatus("sending");
            const fd = new FormData(e.currentTarget);
            if (fd.get("company")) return; // honeypot
            try {
              await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  name: String(fd.get("name") || ""),
                  email: String(fd.get("email") || ""),
                  role: "Checklist download",
                  message: `Downloaded: ${chosen.title}\nPage: ${window.location.pathname}`,
                }),
              });
            } catch {
              // The download should still work if the notification email fails.
            }
            setStatus("done");
          }}
        >
          <div className="grid gap-2">
            {checklists.map((c) => (
              <label
                key={c.id}
                className={`flex gap-3 rounded-xl border px-4 py-3 cursor-pointer transition ${
                  selected === c.id ? "border-black" : "border-neutral-200 hover:border-neutral-400"
                }`}
              >
                <input
                  type="radio"
                  name="checklist"
                  value={c.id}
                  checked={selected === c.id}
                  onChange={() => setSelected(c.id)}
                  className="mt-1 accent-black"
                />
                <span>
                  <span className="block font-medium text-neutral-900">{c.short}</span>
                  <span className="block text-xs text-neutral-500">{c.blurb}</span>
                </span>
              </label>
            ))}
          </div>

          <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <div className="grid md:grid-cols-2 gap-3">
            <input
              required
              name="name"
              placeholder="First name"
              autoComplete="given-name"
              className="border rounded-xl px-3 py-2 w-full bg-white"
            />
            <input
              required
              name="email"
              type="email"
              placeholder="Email"
              autoComplete="email"
              className="border rounded-xl px-3 py-2 w-full bg-white"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full md:w-auto px-5 py-3 rounded-2xl border border-gold bg-gold text-black hover:bg-gold-dark hover:border-gold-dark transition disabled:opacity-60"
          >
            {status === "sending" ? "One moment…" : "Get the checklist"}
          </button>

          <div className="text-xs text-neutral-500">
            Noah may follow up once by email. No automated drip, and your email is never shared.
          </div>
        </form>
      )}
    </div>
  );
}
