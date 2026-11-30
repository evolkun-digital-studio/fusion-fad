"use client";

import { useCallback, useEffect, useState } from "react";
import { GoogleAuthProvider, signInWithPopup } from "@firebase/auth";
import Sheet from "./Sheet";
import { sellerTypes, type SellerType } from "@/lib/data";
import { freeHandle, slugify, type Profile } from "@/lib/board-store";
import { getFirebaseAuth } from "@/lib/firebase/client";
import { authFetch } from "@/lib/firebase/api";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden>
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z" />
    </svg>
  );
}

type ProfileResponse = {
  profile: Profile | null;
  account: { name: string; email: string; photoURL: string };
};

export default function SignInSheet({ open, onDone }: { open: boolean; onDone: (p: Profile | null) => void }) {
  const [step, setStep] = useState<"google" | "profile">("google");
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [handleEdited, setHandleEdited] = useState(false);
  const [type, setType] = useState<SellerType>("Vintage reseller");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const showAccount = useCallback((account: ProfileResponse["account"]) => {
    const nextName = account.name || account.email.split("@")[0] || "";
    setName(nextName);
    setHandle(freeHandle(nextName));
    setStep("profile");
  }, []);

  const loadProfile = useCallback(async () => {
    const response = await authFetch("/api/profile");
    const payload = (await response.json()) as ProfileResponse;
    if (payload.profile) onDone(payload.profile);
    else showAccount(payload.account);
  }, [onDone, showAccount]);

  useEffect(() => {
    if (!open) return;
    setStep("google");
    setName("");
    setHandle("");
    setHandleEdited(false);
    setType("Vintage reseller");
    setBusy(false);
    setError("");

    try {
      if (getFirebaseAuth().currentUser) {
        setBusy(true);
        loadProfile().catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load your account.")).finally(() => setBusy(false));
      }
    } catch {
      // The Google button reports missing configuration when it is pressed.
    }
  }, [open, loadProfile]);

  const continueWithGoogle = async () => {
    setBusy(true);
    setError("");
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await signInWithPopup(getFirebaseAuth(), provider);
      await loadProfile();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Google sign-in could not be completed.");
    } finally {
      setBusy(false);
    }
  };

  const onName = (value: string) => {
    setName(value);
    if (!handleEdited) setHandle(freeHandle(value));
  };

  const createProfile = async () => {
    if (name.trim().length < 2 || handle.length < 2) return;
    setBusy(true);
    setError("");
    try {
      const response = await authFetch("/api/profile", {
        method: "POST",
        body: JSON.stringify({ name: name.trim(), handle, type }),
      });
      const payload = (await response.json()) as { profile: Profile };
      onDone(payload.profile);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Your profile could not be created.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Sheet open={open} onClose={() => onDone(null)} label="Sign in to FusionFad">
      {step === "google" ? (
        <div className="auth">
          <h2 className="display auth-title">Sign in to post on the board</h2>
          <p className="auth-copy">Use Google to claim your shop page, publish work, and keep your saved pieces on every device.</p>
          <div className="auth-providers">
            <button className="auth-btn" onClick={continueWithGoogle} disabled={busy} data-autofocus>
              <GoogleIcon />
              {busy ? "Connecting…" : "Continue with Google"}
            </button>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <p className="auth-note">Authentication is secured by Firebase. FusionFad never receives your Google password.</p>
        </div>
      ) : (
        <form className="auth" onSubmit={(event) => { event.preventDefault(); createProfile(); }}>
          <h2 className="display auth-title">Claim your name</h2>

          <label className="field">
            <span>Shop or brand name</span>
            <input value={name} onChange={(event) => onName(event.target.value)} placeholder="Bombay Vintage Co." autoComplete="organization" autoFocus required />
          </label>

          <label className="field">
            <span>Your page</span>
            <div className="handle-input">
              <em>fusionfad.com/@</em>
              <input
                value={handle}
                onChange={(event) => { setHandleEdited(true); setHandle(slugify(event.target.value)); }}
                placeholder="your-name"
                aria-label="Handle"
                required
              />
            </div>
          </label>

          <fieldset className="field">
            <legend>What do you sell as?</legend>
            <div className="chips">
              {sellerTypes.map((sellerType) => (
                <button type="button" key={sellerType} className={`chip ${type === sellerType ? "active" : ""}`} onClick={() => setType(sellerType)} aria-pressed={type === sellerType}>
                  {sellerType}
                </button>
              ))}
            </div>
          </fieldset>

          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="auth-actions">
            <button type="button" className="ulink" onClick={() => setStep("google")}>Back</button>
            <button type="submit" className="btn solid" disabled={busy || name.trim().length < 2 || handle.length < 2}>
              {busy ? "Creating…" : `Create @${handle || "your-name"}`}
            </button>
          </div>
        </form>
      )}
    </Sheet>
  );
}
