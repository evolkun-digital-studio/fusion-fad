"use client";

import { useCallback, useEffect, useRef, useState, type DragEvent } from "react";
import Sheet from "./Sheet";
import Cropper from "./Cropper";
import { useBoard } from "./BoardProvider";
import { useNavigate } from "../Transition";
import { ratios, ratioOf, type Ratio } from "@/lib/ratios";
import { renderCrop, type Crop } from "@/lib/board-store";
import { sellerTypes, type SellerType } from "@/lib/data";

const MAX_MB = 20;

/** Small outline of each shape, drawn to scale, so the format chips read at a glance. */
function RatioIcon({ r }: { r: Ratio }) {
  const [w, h] = r.w ? (r.w >= r.h ? [14, (14 * r.h) / r.w] : [(14 * r.w) / r.h, 14]) : [11, 14];
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="ratio-icon">
      <rect x={(16 - w) / 2} y={(16 - h) / 2} width={w} height={h} rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray={r.w ? undefined : "2 1.6"} />
    </svg>
  );
}

export default function UploadSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { profile, requestSignIn, addPin } = useBoard();
  const navigate = useNavigate();
  const input = useRef<HTMLInputElement>(null);

  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [ratio, setRatio] = useState<Ratio>(ratios[2]); // 4:5
  const [zoom, setZoom] = useState(1);
  const [crop, setCrop] = useState<Crop | null>(null);
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [type, setType] = useState<SellerType>("Vintage reseller");
  const [state, setState] = useState<"pick" | "edit" | "posting" | "done">("pick");
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);

  const reset = useCallback(() => {
    setImg((cur) => {
      if (cur) URL.revokeObjectURL(cur.src);
      return null;
    });
    setRatio(ratios[2]);
    setZoom(1);
    setCrop(null);
    setTitle("");
    setLink("");
    setError("");
    setState("pick");
  }, []);

  // Default the category once per opening; signing in mid-post must not undo the person’s choice.
  const profileType = useRef(profile?.type);
  profileType.current = profile?.type;
  useEffect(() => {
    if (open) setType(profileType.current ?? "Vintage reseller");
    else reset();
  }, [open, reset]);

  const take = (file?: File | null) => {
    setError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) return setError("That file isn't a photo. Try a JPG, PNG or WebP.");
    if (file.size > MAX_MB * 1024 * 1024) return setError(`That photo is over ${MAX_MB} MB. Try a smaller one.`);
    const url = URL.createObjectURL(file);
    const el = new Image();
    el.onload = () => {
      setImg(el);
      setZoom(1);
      setState("edit");
      if (!title) setTitle(file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").slice(0, 80));
    };
    el.onerror = () => {
      URL.revokeObjectURL(url);
      setError("This browser can't open that photo (HEIC photos often can't be read). Try a JPG or PNG.");
    };
    el.src = url;
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    take(e.dataTransfer.files?.[0]);
  };

  const post = async () => {
    if (!img || !crop || !title.trim()) return;
    setError("");
    if (link.trim() && !/^https?:\/\//i.test(link.trim())) return setError("The shop link should start with https://");
    const who = profile ?? (await requestSignIn());
    if (!who) return; // closed the sign-in: keep their work in the sheet
    setState("posting");
    try {
      const out = renderCrop(img, crop);
      await addPin({
        id: `u${Date.now()}`,
        src: out.src,
        ratio: ratio.w ? ratio.id : ratioOf(out.width, out.height),
        title: title.trim(),
        handle: who.handle,
        type,
        link: link.trim() || undefined,
        createdAt: Date.now(),
        local: true,
      });
      setState("done");
    } catch {
      setState("edit");
      setError("Couldn't save the photo in this browser. It may be out of storage space.");
    }
  };

  const onCrop = useCallback((c: Crop) => setCrop(c), []);

  return (
    <Sheet open={open} onClose={onClose} label="Upload a photo" size={state === "edit" || state === "posting" ? "lg" : "md"}>
      {state === "pick" && (
        <div className="up-pick">
          <p className="sh-label">Post to the board</p>
          <h2 className="display auth-title">Upload a photo, free</h2>
          <div
            className={`dropzone ${over ? "is-over" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setOver(true); }}
            onDragLeave={() => setOver(false)}
            onDrop={onDrop}
          >
            <p>Drop a photo here</p>
            <button className="btn solid" onClick={() => input.current?.click()} data-autofocus>
              Choose a photo
            </button>
            <span>JPG, PNG or WebP, up to {MAX_MB} MB</span>
            <input ref={input} type="file" accept="image/*" hidden onChange={(e) => take(e.target.files?.[0])} />
          </div>
          <div className="up-formats" aria-label="Formats you can post in">
            {ratios.map((r) => (
              <span key={r.id}><RatioIcon r={r} />{r.label}</span>
            ))}
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
        </div>
      )}

      {(state === "edit" || state === "posting") && img && (
        <form
          className="up-edit"
          onSubmit={(e) => {
            e.preventDefault();
            post();
          }}
        >
          <Cropper img={img} ratio={ratio} zoom={zoom} onCrop={onCrop} />

          <div className="up-side">
            <fieldset className="field">
              <legend>Format</legend>
              <div className="ratio-grid">
                {ratios.map((r) => (
                  <button
                    type="button"
                    key={r.id}
                    className={`ratio-chip ${ratio.id === r.id ? "active" : ""}`}
                    onClick={() => { setRatio(r); setZoom(1); }}
                    aria-pressed={ratio.id === r.id}
                  >
                    <RatioIcon r={r} />
                    {r.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className={`field ${ratio.w ? "" : "is-off"}`}>
              <span>Zoom</span>
              <input type="range" min={1} max={3} step={0.01} value={zoom} disabled={!ratio.w} onChange={(e) => setZoom(Number(e.target.value))} />
            </label>
            <p className="up-hint">{ratio.w ? "Drag the photo to frame it." : "Posted in its own shape, uncropped."}</p>

            <label className="field">
              <span>Title</span>
              <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} placeholder="Linen shirt, deadstock" required />
            </label>

            <label className="field">
              <span>Shop link <em>(optional)</em></span>
              <input type="url" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://your-store.com/product" />
            </label>

            <fieldset className="field">
              <legend>Category</legend>
              <div className="chips">
                {sellerTypes.map((t) => (
                  <button type="button" key={t} className={`chip ${type === t ? "active" : ""}`} onClick={() => setType(t)} aria-pressed={type === t}>
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>

            {error && <p className="form-error" role="alert">{error}</p>}

            <div className="up-actions">
              <button type="button" className="ulink" onClick={reset}>Choose another</button>
              <button type="submit" className="btn solid" disabled={state === "posting" || !title.trim() || !crop}>
                {state === "posting" ? "Posting…" : profile ? `Post as @${profile.handle}` : "Sign in and post"}
              </button>
            </div>
          </div>
        </form>
      )}

      {state === "done" && (
        <div className="up-done">
          <p className="sh-label">Posted</p>
          <h2 className="display auth-title">It&apos;s on the board</h2>
          <p className="auth-copy">It’s on the board and on your page. In this demo, posts are saved in this browser only.</p>
          <div className="auth-actions">
            <button className="ulink" onClick={reset} data-autofocus>Post another</button>
            <button
              className="btn solid"
              onClick={() => {
                onClose();
                navigate("/board");
              }}
            >
              View the board
            </button>
          </div>
        </div>
      )}
    </Sheet>
  );
}
