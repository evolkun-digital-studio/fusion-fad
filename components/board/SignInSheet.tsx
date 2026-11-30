"use client";

import { useEffect, useState } from "react";
import Sheet from "./Sheet";
import { sellerTypes, type SellerType } from "@/lib/data";
import { freeHandle, slugify, type Profile, type Provider } from "@/lib/board-store";

const providers: { id: Provider; label: string }[] = [
  { id: "google", label: "Continue with Google" },
  { id: "apple", label: "Continue with Apple" },
  { id: "email", label: "Continue with email" },
];

function ProviderIcon({ id }: { id: Provider }) {
  if (id === "google")
    return (
      <svg viewBox="0 0 18 18" aria-hidden>
        <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z" />
        <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z" />
        <path fill="#FBBC05" d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33z" />
        <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z" />
      </svg>
    );
  if (id === "apple")
    return (
      <svg viewBox="0 0 18 18" aria-hidden>
        <path fill="currentColor" d="M14.6 9.6c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7A3.9 3.9 0 0 0 4.5 7c-1.4 2.4-.4 6 1 8 .7 1 1.5 2 2.5 2 1 0 1.4-.7 2.6-.7s1.6.7 2.6.6c1.1 0 1.8-1 2.4-2 .8-1.1 1.1-2.2 1.1-2.3 0 0-2.1-.8-2.1-3zM12.7 3.6c.5-.7.9-1.6.8-2.6-.8 0-1.8.5-2.4 1.2-.5.6-1 1.6-.8 2.5.9.1 1.8-.4 2.4-1.1z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 18 18" aria-hidden>
      <path fill="none" stroke="currentColor" strokeWidth="1.2" d="M2 4h14v10H2zM2 4l7 6 7-6" />
    </svg>
  );
}

export default function SignInSheet({ open, onDone }: { open: boolean; onDone: (p: Profile | null) => void }) {
  const [provider, setProvider] = useState<Provider | null>(null);
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [handleEdited, setHandleEdited] = useState(false);
  const [type, setType] = useState<SellerType>("Vintage reseller");

  // Start fresh each time the sheet opens.
  useEffect(() => {
    if (!open) return;
    setProvider(null);
    setName("");
    setHandle("");
    setHandleEdited(false);
    setType("Vintage reseller");
  }, [open]);

  const onName = (v: string) => {
    setName(v);
    if (!handleEdited) setHandle(freeHandle(v));
  };

  const valid = name.trim().length > 1 && handle.length > 1;

  const create = () => {
    if (!valid || !provider) return;
    onDone({ name: name.trim(), handle, type, provider, createdAt: Date.now() });
  };

  return (
    <Sheet open={open} onClose={() => onDone(null)} label="Sign in to FusionFad">
      {!provider ? (
        <div className="auth">
          <p className="sh-label">Free account</p>
          <h2 className="display auth-title">Sign in to post on the board</h2>
          <p className="auth-copy">Posting is free. Your shop gets its own page at fusionfad.com/@your-name.</p>
          <div className="auth-providers">
            {providers.map((p) => (
              <button key={p.id} className="auth-btn" onClick={() => setProvider(p.id)} data-autofocus={p.id === "google" || undefined}>
                <ProviderIcon id={p.id} />
                {p.label}
              </button>
            ))}
          </div>
          <p className="auth-note">
            Demo: sign-in isn&apos;t connected yet. Your profile and uploads are saved in this browser only.
          </p>
        </div>
      ) : (
        <form
          className="auth"
          onSubmit={(e) => {
            e.preventDefault();
            create();
          }}
        >
          <p className="sh-label">Your shop</p>
          <h2 className="display auth-title">Claim your name</h2>

          <label className="field">
            <span>Shop or brand name</span>
            <input value={name} onChange={(e) => onName(e.target.value)} placeholder="Bombay Vintage Co." autoComplete="organization" autoFocus required />
          </label>

          <label className="field">
            <span>Your page</span>
            <div className="handle-input">
              <em>fusionfad.com/@</em>
              <input
                value={handle}
                onChange={(e) => {
                  setHandleEdited(true);
                  setHandle(slugify(e.target.value));
                }}
                placeholder="your-name"
                aria-label="Handle"
                required
              />
            </div>
          </label>

          <fieldset className="field">
            <legend>What do you sell as?</legend>
            <div className="chips">
              {sellerTypes.map((t) => (
                <button type="button" key={t} className={`chip ${type === t ? "active" : ""}`} onClick={() => setType(t)} aria-pressed={type === t}>
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="auth-actions">
            <button type="button" className="ulink" onClick={() => setProvider(null)}>Back</button>
            <button type="submit" className="btn solid" disabled={!valid}>Create @{handle || "your-name"}</button>
          </div>
        </form>
      )}
    </Sheet>
  );
}
