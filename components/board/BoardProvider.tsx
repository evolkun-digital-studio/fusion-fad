"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { seedPins, seedSellers, type Pin, type Seller } from "@/lib/data";
import {
  loadPosts,
  loadProfile,
  loadSaved,
  removePost,
  savePost,
  saveProfile,
  storeSaved,
  type Profile,
} from "@/lib/board-store";
import SignInSheet from "./SignInSheet";
import UploadSheet from "./UploadSheet";
import PinModal from "./PinModal";

type Ctx = {
  ready: boolean;
  profile: Profile | null;
  pins: Pin[];
  saved: string[];
  sellerFor: (handle: string) => Seller | null;
  toggleSave: (id: string) => void;
  addPin: (p: Pin) => Promise<void>;
  deletePin: (id: string) => Promise<void>;
  signOut: () => void;
  /** Opens sign-in; resolves with the profile, or null if the person closes it. */
  requestSignIn: () => Promise<Profile | null>;
  openUpload: () => void;
  openPin: (p: Pin) => void;
};

const BoardContext = createContext<Ctx | null>(null);

export const useBoard = () => {
  const ctx = useContext(BoardContext);
  if (!ctx) throw new Error("useBoard must be used inside BoardProvider");
  return ctx;
};

export default function BoardProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [local, setLocal] = useState<Pin[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [signInOpen, setSignInOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [activePin, setActivePin] = useState<Pin | null>(null);
  const pendingSignIn = useRef<((p: Profile | null) => void) | null>(null);

  // Browser storage is only available after mount.
  useEffect(() => {
    setProfile(loadProfile());
    setSaved(loadSaved());
    loadPosts().then((p) => {
      setLocal(p);
      setReady(true);
    });
  }, []);

  const pins = useMemo(() => [...local, ...seedPins], [local]);

  const sellerFor = useCallback(
    (handle: string): Seller | null => {
      if (profile?.handle === handle) return { handle, name: profile.name, type: profile.type };
      return seedSellers.find((s) => s.handle === handle) ?? null;
    },
    [profile]
  );

  const toggleSave = useCallback((id: string) => {
    setSaved((cur) => {
      const next = cur.includes(id) ? cur.filter((x) => x !== id) : [id, ...cur];
      storeSaved(next);
      return next;
    });
  }, []);

  const addPin = useCallback(async (p: Pin) => {
    await savePost(p);
    setLocal((cur) => [p, ...cur]);
  }, []);

  const deletePin = useCallback(async (id: string) => {
    await removePost(id);
    setLocal((cur) => cur.filter((p) => p.id !== id));
    setActivePin(null);
  }, []);

  const signOut = useCallback(() => {
    saveProfile(null);
    setProfile(null);
  }, []);

  const requestSignIn = useCallback(() => {
    return new Promise<Profile | null>((resolve) => {
      pendingSignIn.current = resolve;
      setSignInOpen(true);
    });
  }, []);

  const finishSignIn = useCallback((p: Profile | null) => {
    if (p) {
      saveProfile(p);
      setProfile(p);
    }
    setSignInOpen(false);
    pendingSignIn.current?.(p);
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
    openPin: setActivePin,
  };

  return (
    <BoardContext.Provider value={value}>
      {children}
      <UploadSheet open={uploadOpen} onClose={() => setUploadOpen(false)} />
      <SignInSheet open={signInOpen} onDone={finishSignIn} />
      <PinModal pin={activePin} onClose={() => setActivePin(null)} />
    </BoardContext.Provider>
  );
}
