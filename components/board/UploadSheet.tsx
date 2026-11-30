"use client";

import { useCallback, useEffect, useRef, useState, type DragEvent } from "react";
import Sheet from "./Sheet";
import Cropper from "./Cropper";
import { useBoard } from "./BoardProvider";
import { useNavigate } from "../Transition";
import { ratios, ratioOf, type Ratio } from "@/lib/ratios";
import { renderCrop, type Crop } from "@/lib/board-store";
import { sellerTypes, type Pin, type SellerType } from "@/lib/data";
import { authFetch } from "@/lib/firebase/api";

const IMAGE_MAX_MB = 20;
const VIDEO_MAX_MB = 200;

type SelectedMedia =
  | { kind: "image"; file: File; url: string; image: HTMLImageElement }
  | { kind: "video"; file: File; url: string; width: number; height: number };

function RatioIcon({ ratio }: { ratio: Ratio }) {
  const [width, height] = ratio.w ? (ratio.w >= ratio.h ? [14, (14 * ratio.h) / ratio.w] : [(14 * ratio.w) / ratio.h, 14]) : [11, 14];
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="ratio-icon">
      <rect x={(16 - width) / 2} y={(16 - height) / 2} width={width} height={height} rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray={ratio.w ? undefined : "2 1.6"} />
    </svg>
  );
}

export default function UploadSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { profile, requestSignIn, addPin } = useBoard();
  const navigate = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const [media, setMedia] = useState<SelectedMedia | null>(null);
  const [ratio, setRatio] = useState<Ratio>(ratios[2]);
  const [zoom, setZoom] = useState(1);
  const [crop, setCrop] = useState<Crop | null>(null);
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [type, setType] = useState<SellerType>("Vintage reseller");
  const [state, setState] = useState<"pick" | "edit" | "posting" | "done">("pick");
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);

  const reset = useCallback(() => {
    setMedia((current) => {
      if (current) URL.revokeObjectURL(current.url);
      return null;
    });
    if (input.current) input.current.value = "";
    setRatio(ratios[2]);
    setZoom(1);
    setCrop(null);
    setTitle("");
    setLink("");
    setError("");
    setState("pick");
  }, []);

  const profileType = useRef(profile?.type);
  profileType.current = profile?.type;
  useEffect(() => {
    if (open) setType(profileType.current ?? "Vintage reseller");
    else reset();
  }, [open, reset]);

  const take = (file?: File | null) => {
    setError("");
    if (!file) return;
    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");
    if (!isImage && !isVideo) return setError("Choose a JPG, PNG, WebP, AVIF, MP4, WebM, or MOV file.");
    const max = (isImage ? IMAGE_MAX_MB : VIDEO_MAX_MB) * 1024 * 1024;
    if (file.size > max) return setError(`${isImage ? "That image" : "That video"} is over ${isImage ? IMAGE_MAX_MB : VIDEO_MAX_MB} MB.`);

    const url = URL.createObjectURL(file);
    const defaultTitle = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").slice(0, 80);
    if (isImage) {
      const image = new Image();
      image.onload = () => {
        setMedia({ kind: "image", file, url, image });
        setRatio(ratios[2]);
        setZoom(1);
        setCrop(null);
        setState("edit");
        if (!title) setTitle(defaultTitle);
      };
      image.onerror = () => { URL.revokeObjectURL(url); setError("This browser cannot open that image. Try JPG, PNG, WebP, or AVIF."); };
      image.src = url;
      return;
    }

    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => {
      setMedia({ kind: "video", file, url, width: video.videoWidth, height: video.videoHeight });
      setState("edit");
      if (!title) setTitle(defaultTitle);
    };
    video.onerror = () => { URL.revokeObjectURL(url); setError("This browser cannot open that video. Try MP4 or WebM."); };
    video.src = url;
  };

  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    setOver(false);
    take(event.dataTransfer.files?.[0]);
  };

  const post = async () => {
    if (!media || !title.trim() || (media.kind === "image" && !crop)) return;
    setError("");
    if (link.trim() && !/^https?:\/\//i.test(link.trim())) return setError("The shop link should start with https://");
    const account = profile ?? (await requestSignIn());
    if (!account) return;
    setState("posting");

    try {
      let uploadFile = media.file;
      let postRatio: string;
      if (media.kind === "image") {
        const output = await renderCrop(media.image, crop!);
        uploadFile = new File([output.blob], `${media.file.name.replace(/\.[^.]+$/, "")}.jpg`, { type: "image/jpeg" });
        postRatio = ratio.w ? ratio.id : ratioOf(output.width, output.height);
      } else {
        postRatio = ratioOf(media.width, media.height);
      }

      const signResponse = await authFetch("/api/uploads/sign", {
        method: "POST",
        body: JSON.stringify({ contentType: uploadFile.type, size: uploadFile.size }),
      });
      const signed = (await signResponse.json()) as { uploadUrl: string; key: string; mediaType: "image" | "video" };
      const uploadResponse = await fetch(signed.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": uploadFile.type, "Cache-Control": "public, max-age=31536000, immutable" },
        body: uploadFile,
      });
      if (!uploadResponse.ok) throw new Error("R2 rejected the upload. Check the bucket CORS policy.");

      const postResponse = await authFetch("/api/posts", {
        method: "POST",
        body: JSON.stringify({ objectKey: signed.key, mediaType: signed.mediaType, ratio: postRatio, title: title.trim(), type, link: link.trim() || undefined }),
      });
      const payload = (await postResponse.json()) as { post: Pin };
      await addPin(payload.post);
      setState("done");
    } catch (reason) {
      setState("edit");
      setError(reason instanceof Error ? reason.message : "The post could not be uploaded.");
    }
  };

  return (
    <Sheet open={open} onClose={onClose} label="Upload media" size={state === "edit" || state === "posting" ? "lg" : "md"}>
      {state === "pick" && (
        <div className="up-pick">
          <h2 className="display auth-title">Upload an image or video</h2>
          <div
            className={`dropzone ${over ? "is-over" : ""}`}
            onDragOver={(event) => { event.preventDefault(); setOver(true); }}
            onDragLeave={() => setOver(false)}
            onDrop={onDrop}
          >
            <p>Drop media here</p>
            <button className="btn solid" onClick={() => input.current?.click()} data-autofocus>Choose a file</button>
            <span>Images up to {IMAGE_MAX_MB} MB · Videos up to {VIDEO_MAX_MB} MB</span>
            <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm,video/quicktime" hidden onChange={(event) => take(event.target.files?.[0])} />
          </div>
          <div className="up-formats" aria-label="Supported image formats">
            {ratios.map((item) => <span key={item.id}><RatioIcon ratio={item} />{item.label}</span>)}
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
        </div>
      )}

      {(state === "edit" || state === "posting") && media && (
        <form className="up-edit" onSubmit={(event) => { event.preventDefault(); post(); }}>
          {media.kind === "image" ? (
            <Cropper img={media.image} ratio={ratio} zoom={zoom} onCrop={setCrop} />
          ) : (
            <div className="flex min-h-[28rem] items-center justify-center overflow-hidden bg-black">
              <video src={media.url} controls playsInline preload="metadata" className="max-h-[70vh] w-full object-contain" />
            </div>
          )}

          <div className="up-side">
            {media.kind === "image" && (
              <>
                <fieldset className="field">
                  <legend>Format</legend>
                  <div className="ratio-grid">
                    {ratios.map((item) => (
                      <button type="button" key={item.id} className={`ratio-chip ${ratio.id === item.id ? "active" : ""}`} onClick={() => { setRatio(item); setZoom(1); }} aria-pressed={ratio.id === item.id}>
                        <RatioIcon ratio={item} />{item.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <label className={`field ${ratio.w ? "" : "is-off"}`}>
                  <span>Zoom</span>
                  <input type="range" min={1} max={3} step={0.01} value={zoom} disabled={!ratio.w} onChange={(event) => setZoom(Number(event.target.value))} />
                </label>
                <p className="up-hint">{ratio.w ? "Drag the image to frame it." : "Posted in its original shape."}</p>
              </>
            )}

            <label className="field"><span>Title</span><input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={80} placeholder="Linen shirt, deadstock" required /></label>
            <label className="field"><span>Shop link <em>(optional)</em></span><input type="url" value={link} onChange={(event) => setLink(event.target.value)} placeholder="https://your-store.com/product" /></label>
            <fieldset className="field">
              <legend>Category</legend>
              <div className="chips">
                {sellerTypes.map((sellerType) => <button type="button" key={sellerType} className={`chip ${type === sellerType ? "active" : ""}`} onClick={() => setType(sellerType)} aria-pressed={type === sellerType}>{sellerType}</button>)}
              </div>
            </fieldset>

            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="up-actions">
              <button type="button" className="ulink" onClick={reset}>Choose another</button>
              <button type="submit" className="btn solid" disabled={state === "posting" || !title.trim() || (media.kind === "image" && !crop)}>
                {state === "posting" ? "Uploading…" : profile ? `Post as @${profile.handle}` : "Sign in and post"}
              </button>
            </div>
          </div>
        </form>
      )}

      {state === "done" && (
        <div className="up-done">
          <h2 className="display auth-title">It&apos;s on the board</h2>
          <p className="auth-copy">Your media is stored in Cloudflare R2 and your post is available from every device.</p>
          <div className="auth-actions">
            <button className="ulink" onClick={reset} data-autofocus>Post another</button>
            <button className="btn solid" onClick={() => { onClose(); navigate("/board"); }}>View the board</button>
          </div>
        </div>
      )}
    </Sheet>
  );
}
