"use client";

import { useState } from "react";

export function ShareInsight({ title, url }: { title: string; url: string }) {
  const [status, setStatus] = useState("");
  const [showLink, setShowLink] = useState(false);

  async function share() {
    setStatus("");
    setShowLink(false);
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied.");
    } catch {
      setShowLink(true);
      setStatus("Select and copy the article link.");
    }
  }

  return (
    <div className="share-insight">
      <button type="button" onClick={share}>Share article</button>
      <span className="share-insight-status" role="status">{status}</span>
      {showLink && (
        <input aria-label="Article link" value={url} readOnly onFocus={event => event.currentTarget.select()} />
      )}
    </div>
  );
}
