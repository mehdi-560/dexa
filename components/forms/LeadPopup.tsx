// dexent/components/forms/LeadPopup.tsx
// Lead-capture popup. Opens once per visitor after they have engaged (time on page,
// scroll depth, or desktop exit intent), never instantly on landing. Posts to the same
// /api/lead endpoint as the contact form. Uses the native <dialog> element, which gives
// focus trapping and Escape-to-close for free.

"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACT, EQUIPMENT } from "@/lib/constants";

// --- Tuning knobs -----------------------------------------------------------
const DELAY_MS = 50_00; // open after this long on the page (set to 0 for instant: see note below)
const SCROLL_TRIGGER = 0.5; // ...or once the visitor has scrolled this far (0–1)
const SNOOZE_DAYS = 7; // after the visitor closes it, stay quiet this long
const CONVERTED_DAYS = 90; // after they submit, stay quiet this long
const SKIP_PATHS = ["/contact"]; // pages that already have the form
// Note on DELAY_MS = 0: Google can demote mobile pages whose popup covers the content
// right after the visitor arrives from search. Keep a delay or scroll trigger on.
// -----------------------------------------------------------------------------

const KEY = "dx_lead_popup_until";

function quietUntil(): number {
  try {
    return Number(localStorage.getItem(KEY) || 0);
  } catch {
    return 0;
  }
}

function stayQuietFor(days: number) {
  try {
    localStorage.setItem(KEY, String(Date.now() + days * 86_400_000));
  } catch {
    // Storage blocked (private mode): the popup may show again on the next visit. Fine.
  }
}

type Status = "idle" | "sending" | "ok" | "error";

export default function LeadPopup() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (SKIP_PATHS.some((p) => pathname.startsWith(p))) return;
    if (Date.now() < quietUntil()) return;

    let opened = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const isTyping = () => {
      const el = document.activeElement;
      return !!el && ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName);
    };

    const cleanup = () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
    };

    const open = () => {
      if (opened) return;
      // Never interrupt someone who is filling in another field; try again shortly.
      if (isTyping()) {
        timer = setTimeout(open, 10_000);
        return;
      }
      const d = dialogRef.current;
      if (!d || d.open) return;
      opened = true;
      cleanup();
      d.showModal();
    };

    function onScroll() {
      const h = document.documentElement;
      const depth = (window.scrollY + window.innerHeight) / h.scrollHeight;
      if (depth >= SCROLL_TRIGGER) open();
    }

    function onLeave(e: MouseEvent) {
      // Desktop exit intent: the mouse leaves through the top of the window.
      if (e.clientY <= 0 && !e.relatedTarget) open();
    }

    timer = setTimeout(open, DELAY_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    return cleanup;
  }, [pathname]);

  function close() {
    dialogRef.current?.close();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // Honeypot: bots fill this hidden field, people never see it.
    if (data.company) return;

    if (!data.name || !data.phone || !data.dot || !data.trucks) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          message: `Source: website popup (${window.location.pathname})`,
        }),
      });
      if (!res.ok) throw new Error("failed");
      stayQuietFor(CONVERTED_DAYS);
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lead-popup-title"
      onClose={() => {
        // Closed without submitting: don't ask again for a while.
        if (status !== "ok") stayQuietFor(SNOOZE_DAYS);
      }}
      onClick={(e) => {
        // Click on the dimmed backdrop closes it.
        if (e.target === dialogRef.current) close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-line bg-white p-0 text-ink shadow-2xl backdrop:bg-black/50"
    >
      <div className="relative p-6">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 rounded-full p-2 text-steel hover:bg-line/50 hover:text-ink"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {status === "ok" ? (
          <div className="py-4 text-center">
            <div id="lead-popup-title" className="text-lg font-semibold">
              Thanks, a dispatcher will call you shortly.
            </div>
            <p className="mt-2 text-[13px] text-steel">
              Need us now? Call{" "}
              <a href={CONTACT.phoneHref} className="font-semibold text-brand">
                {CONTACT.phoneDisplay}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-600"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 id="lead-popup-title" className="pr-8 text-xl font-semibold tracking-tight">
              Want better loads? Get a call from a dispatcher.
            </h2>
            <p className="mt-1.5 text-[13px] text-steel">
              Leave your number. No contracts, and 6–8% per load.
            </p>

            <form onSubmit={onSubmit} className="mt-4 space-y-3">
              {/* Honeypot (hidden) */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <PopupField name="name" label="Name" autoComplete="name" required />
              <PopupField name="phone" label="Phone" type="tel" autoComplete="tel" required />
              <PopupField name="email" label="Email" type="email" autoComplete="email" />
              <PopupField name="dot" label="DOT number" inputMode="numeric" required />
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-1 block text-[13px] font-medium">Equipment</span>
                  <select
                    name="equipment"
                    className="w-full rounded-lg border border-line bg-white px-3 py-2.5 text-[14px] focus:border-brand focus:outline-none"
                  >
                    <option value="">Select…</option>
                    {EQUIPMENT.map((eq) => (
                      <option key={eq.slug} value={eq.name}>
                        {eq.name}
                      </option>
                    ))}
                  </select>
                </label>
                <PopupField name="trucks" label="Number of trucks" type="number" min={1} required />
              </div>

              {status === "error" && (
                <p role="alert" className="text-[13px] text-accent-600">
                  Please fill in the fields marked *, or call{" "}
                  <a href={CONTACT.phoneHref} className="font-semibold underline">
                    {CONTACT.phoneDisplay}
                  </a>
                  .
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-600 disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Request a callback"}
              </button>
            </form>

            <div className="mt-4 flex items-center gap-3 text-[12px] text-steel">
              <span className="h-px flex-1 bg-line" />
              or reach us now
              <span className="h-px flex-1 bg-line" />
            </div>
            <div className="mt-3 flex gap-2.5">
              <a
                href={CONTACT.phoneHref}
                className="flex-1 rounded-lg border border-line py-2.5 text-center text-sm font-semibold text-ink hover:border-brand hover:text-brand"
              >
                Call
              </a>
              <a
                href={CONTACT.smsHref}
                className="flex-1 rounded-lg border border-line py-2.5 text-center text-sm font-semibold text-ink hover:border-brand hover:text-brand"
              >
                Text
              </a>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

function PopupField({
  name,
  label,
  type = "text",
  autoComplete,
  inputMode,
  min,
  required = false,
}: {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "tel" | "text";
  min?: number;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[13px] font-medium">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        min={min}
        className="w-full rounded-lg border border-line bg-white px-3 py-2.5 text-[14px] focus:border-brand focus:outline-none"
      />
    </label>
  );
}
