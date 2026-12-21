"use client";

import { useState } from "react";
import { trackEvent } from "./LeadTracking";
import { site } from "../lib/site";

/**
 * Three-field "get my price range" form. Posts to the Netlify form
 * "price-range" (declared in public/__forms.html) and fires generate_lead.
 */
export default function QuickPriceForm({
  heading = "Get your price range",
  source = "",
  className = "",
}: {
  heading?: string;
  source?: string;
  className?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  return (
    <div className={`card p-6 md:p-7 ${className}`}>
      <h2 className="brand-serif text-2xl">{heading}</h2>
      <p className="mt-2 text-sm text-neutral-600">
        Three fields. I reply within one business day with a price range from recent sales
        near you. No obligation.
      </p>

      {status === "done" ? (
        <p className="mt-5 text-sm text-neutral-800">
          Thanks, I have it. I&apos;ll be in touch within one business day. Need me sooner? Call or
          text <a className="underline" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>.
        </p>
      ) : (
        <form
          name="price-range"
          className="mt-5 space-y-3 text-sm"
          onSubmit={async (e) => {
            e.preventDefault();
            setStatus("sending");
            const form = e.currentTarget;
            const data = new FormData(form);
            try {
              const res = await fetch("/__forms.html", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams(
                  Array.from(data.entries()).map(([k, v]) => [k, String(v)])
                ).toString(),
              });
              if (!res.ok) throw new Error(String(res.status));
              // Also email Noah right away (the Netlify form keeps the record).
              await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  name: String(data.get("name") || ""),
                  phone: String(data.get("phone") || ""),
                  address: String(data.get("address") || ""),
                  role: `Price range request (${source || "site"})`,
                  message: "Requested a price range from the short form. Call back within one business day.",
                }),
              }).catch(() => undefined);
              trackEvent("generate_lead", { form: "price-range", page_path: window.location.pathname });
              form.reset();
              setStatus("done");
            } catch {
              setStatus("error");
            }
          }}
        >
          <input type="hidden" name="form-name" value="price-range" />
          <input type="hidden" name="source" value={source} />
          <p className="hidden">
            <label>
              Don&apos;t fill this out: <input name="bot-field" />
            </label>
          </p>
          <input
            required
            name="name"
            autoComplete="name"
            placeholder="Your name"
            className="w-full rounded-xl border border-neutral-300 px-4 py-3"
          />
          <input
            required
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Phone"
            className="w-full rounded-xl border border-neutral-300 px-4 py-3"
          />
          <input
            required
            name="address"
            autoComplete="street-address"
            placeholder="Property address or neighborhood"
            className="w-full rounded-xl border border-neutral-300 px-4 py-3"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full px-5 py-3 rounded-2xl border border-gold bg-gold text-black hover:bg-gold-dark hover:border-gold-dark transition disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Get my price range"}
          </button>
          {status === "error" ? (
            <p className="text-red-700">
              That didn&apos;t go through. Please call or text{" "}
              <a className="underline" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>.
            </p>
          ) : null}
        </form>
      )}
    </div>
  );
}
