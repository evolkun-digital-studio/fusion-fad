"use client";

import { useState } from "react";
import Masonry from "./Masonry";
import { Avatar } from "./PinCard";
import { useBoard } from "./BoardProvider";
import { TransitionLink } from "../Transition";

export default function ProfileView({ handle }: { handle: string }) {
  const { ready, pins, saved, sellerFor, profile, openUpload, signOut, requestSignIn } = useBoard();
  const [tab, setTab] = useState<"posts" | "saved">("posts");
  const seller = sellerFor(handle);
  const isMe = profile?.handle === handle;
  const posts = pins.filter((p) => p.handle === handle);
  const savedPins = pins.filter((p) => saved.includes(p.id));
  const list = isMe && tab === "saved" ? savedPins : posts;

  // The profile can only be known after browser storage has loaded.
  if (!seller && !ready) return <section className="page-head container" aria-busy="true" />;

  if (!seller) {
    return (
      <section className="page-head container profile-empty">
        <p className="sh-label">Unclaimed</p>
        <h1 className="display h1">@{handle} is free</h1>
        <p className="lead">No one has claimed this name yet. Sign in and it can be yours.</p>
        <div className="profile-actions">
          <button className="btn solid" onClick={() => requestSignIn()}>Claim a name</button>
          <TransitionLink href="/board" className="btn">Browse the board</TransitionLink>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="g12 page-head profile-head">
        <div className="ph-id">
          <Avatar name={seller.name} size={88} />
          <div>
            <h1 className="display h2">{seller.name}</h1>
            <p className="ph-handle">@{seller.handle}</p>
          </div>
        </div>
        <dl className="ph-stats">
          <div><dt>Sells as</dt><dd>{seller.type}</dd></div>
          <div><dt>Posts</dt><dd>{posts.length}</dd></div>
          {isMe && <div><dt>Saved</dt><dd>{savedPins.length}</dd></div>}
        </dl>
        {isMe && (
          <div className="profile-actions">
            <button className="btn solid" onClick={openUpload}>Upload a photo</button>
            <button className="ulink" onClick={signOut}>Sign out</button>
          </div>
        )}
      </section>

      {isMe && (
        <div className="board-bar container">
          <div className="filters" role="tablist">
            <button role="tab" aria-selected={tab === "posts"} className={`chip ${tab === "posts" ? "active" : ""}`} onClick={() => setTab("posts")}>Posts</button>
            <button role="tab" aria-selected={tab === "saved"} className={`chip ${tab === "saved" ? "active" : ""}`} onClick={() => setTab("saved")}>Saved</button>
          </div>
        </div>
      )}

      <section className="container board-body">
        {list.length ? (
          <Masonry pins={list} />
        ) : (
          <div className="empty">
            <p>{tab === "saved" ? "Nothing saved yet. Tap Save on any post." : isMe ? "Your page is ready. Post your first photo." : "No posts yet."}</p>
            {isMe && tab === "posts" && <button className="btn solid" onClick={openUpload}>Upload a photo</button>}
          </div>
        )}
      </section>
    </>
  );
}
