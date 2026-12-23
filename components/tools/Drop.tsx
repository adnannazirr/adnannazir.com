"use client";

import { useState } from "react";

/** A file picker that also accepts a drop. The file stays in the page. */
export function Drop({ accept, label, onFile, busy }: { accept: string; label: string; onFile: (f: File) => void; busy?: boolean }) {
  const [over, setOver] = useState(false);
  return (
    <label className="drop" data-over={over || undefined}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); const f = e.dataTransfer.files[0]; if (f) onFile(f); }}>
      <input type="file" accept={accept} className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ""; }} />
      <b>{busy ? "Working…" : label}</b>
      <span>It stays on your device.</span>
    </label>
  );
}
