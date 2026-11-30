"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { onAuthStateChanged, signOut as firebaseSignOut } from "@firebase/auth";
import { seedPins, seedSellers, type Pin, type Seller } from "@/lib/data";
import { type Profile } from "@/lib/board-store";
import { authFetch } from "@/lib/firebase/api";
import { getFirebaseAuth } from "@/lib/firebase/client";
import SignInSheet from "./SignInSheet";
import UploadSheet from "./UploadSheet";
import PinOverlay from "./PinOverlay";

type Ctx = {
  ready: boolean;
  profile: Profile | null;
  pins: Pin[];
  saved: string[];
  sellerFor: (handle: string) => Seller | null;
  toggleSave: (id: string) => void;
  addPin: (pin: Pin) => Promise<void>;
  deletePin: (id: string) => Promise<void>;
  signOut: () => void;
  requestSignIn: () => Promise<Profile | null>;
  openUpload: () => void;
  openPin: (pin: Pin) => void;
};

/** History entries the closeup pushed carry their depth, so Back can return to the grid in one step. */
type PinState = { fusionPin?: number } | null;
const pinDepth = () => (window.history.state as PinState)?.fusionPin ?? 0;

const BoardContext = createContext<Ctx | null>(null);

export const useBoard = () => {
  const context = useContext(BoardContext);
  if (!context) throw new Error("useBoard must be used inside BoardProvider");
  return context;
};

export default function BoardProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [remote, setRemote] = useState<Pin[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [signInOpen, setSignInOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [overlay, setOverlay] = useState(false);
  const pathname = usePathname();
  const pendingSignIn = useRef<((profile: Profile | null) => void) | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/posts")
      .then((response) => response.ok ? response.json() : { posts: [] })
      .then((payload: { posts?: Pin[] }) => { if (!cancelled) setRemote(payload.posts || []); })
      .finally(() => { if (!cancelled) setReady(true); });

    let unsubscribe = () => {};
    try {
      unsubscribe = onAuthStateChanged(getFirebaseAuth(), async (user) => {
        if (!user) {
          setProfile(null);
          setSaved([]);
          return;
        }
        try {
          const [profileResponse, savesResponse] = await Promise.all([authFetch("/api/profile"), authFetch("/api/saves")]);
          const profilePayload = (await profileResponse.json()) as { profile: Profile | null };
          const savesPayload = (await savesResponse.json()) as { saved: string[] };
          if (!cancelled) {
            setProfile(profilePayload.profile);
            setSaved(savesPayload.saved || []);
          }
        } catch {
          if (!cancelled) setProfile(null);
        }
      });
    } catch {
      // Firebase can remain unconfigured while the design is developed locally.
    }

    return () => { cancelled = true; unsubscribe(); };
  }, []);

  const pins = useMemo(() => [...remote, ...seedPins], [remote]);

  // The closeup lives at /pin/:id. Opening one from a grid pushes that URL without leaving the page,
  // so the address can be shared and the browser's Back button returns to the same scroll position.
  const pinId = pathname.startsWith("/pin/") ? decodeURIComponent(pathname.slice(5)) : null;
  const activePin = overlay && pinId ? pins.find((pin) => pin.id === pinId) ?? null : null;

  useEffect(() => {
    if (!pinId) setOverlay(false);
  }, [pinId]);

  const openPin = useCallback((pin: Pin) => {
    window.history.pushState({ fusionPin: pinDepth() + 1 }, "", `/pin/${encodeURIComponent(pin.id)}`);
    setOverlay(true);
  }, []);

  const closePin = useCallback(() => {
    const depth = pinDepth();
    if (depth > 0) window.history.go(-depth);
    else setOverlay(false);
  }, []);

  const sellerFor = useCallback((handle: string): Seller | null => {
    if (profile?.handle === handle) return { handle, name: profile.name, type: profile.type };
    const seeded = seedSellers.find((seller) => seller.handle === handle);
    if (seeded) return seeded;
    const post = remote.find((pin) => pin.handle === handle);
    return post ? { handle, name: post.sellerName || handle, type: post.type } : null;
  }, [profile, remote]);

  const requestSignIn = useCallback(() => new Promise<Profile | null>((resolve) => {
    pendingSignIn.current = resolve;
    setSignInOpen(true);
  }), []);

  const toggleSave = useCallback(async (id: string) => {
    if (!profile) {
      const signedIn = await requestSignIn();
      if (!signedIn) return;
    }

    const wasSaved = saved.includes(id);
    setSaved((current) => wasSaved ? current.filter((savedId) => savedId !== id) : [id, ...current]);
    try {
      await authFetch("/api/saves", { method: "POST", body: JSON.stringify({ postId: id }) });
    } catch {
      setSaved((current) => wasSaved ? [id, ...current] : current.filter((savedId) => savedId !== id));
    }
  }, [profile, requestSignIn, saved]);

  const addPin = useCallback(async (pin: Pin) => {
    setRemote((current) => [pin, ...current.filter((item) => item.id !== pin.id)]);
  }, []);

  const deletePin = useCallback(async (id: string) => {
    await authFetch(`/api/posts/${id}`, { method: "DELETE" });
    setRemote((current) => current.filter((pin) => pin.id !== id));
    closePin();
  }, [closePin]);

  const signOut = useCallback(() => {
    try { firebaseSignOut(getFirebaseAuth()); } catch { /* Not configured locally. */ }
    setProfile(null);
    setSaved([]);
  }, []);

  const finishSignIn = useCallback((nextProfile: Profile | null) => {
    if (nextProfile) setProfile(nextProfile);
    setSignInOpen(false);
    pendingSignIn.current?.(nextProfile);
    pendingSignIn.current = null;
  }, []);

  const value: Ctx = {
    ready,
    profile,
    pins,
    saved,
    sellerFor,
    toggleSave,
    addPin,
    deletePin,
    signOut,
    requestSignIn,
    openUpload: () => setUploadOpen(true),
    openPin,
  };

  return (
    <BoardContext.Provider value={value}>
      {children}
      <UploadSheet open={uploadOpen} onClose={() => setUploadOpen(false)} />
      <SignInSheet open={signInOpen} onDone={finishSignIn} />
      <PinOverlay pin={activePin} onClose={closePin} />
    </BoardContext.Provider>
  );
}
