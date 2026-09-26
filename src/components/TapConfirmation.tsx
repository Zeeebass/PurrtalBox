"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Check, LoaderCircle, ScanLine } from "lucide-react";
import type { TapTarget } from "@/lib/game";
import styles from "./TapConfirmation.module.css";

export function TapConfirmation({ champion }: { champion: TapTarget }) {
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");
  const scan = useCallback(async () => {
    setStatus("loading");
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token") || params.get("t");
    if (!token) { setMessage("This page needs the link from your box. Scan the hidden tag with your phone."); setStatus("error"); return; }
    try {
      const response = await fetch(`/api/tap/${champion}`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }), signal: AbortSignal.timeout(10000)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setStatus("success");
    } catch (error) {
      setMessage(error instanceof Error && error.name !== "TimeoutError" ? error.message : "The connection is taking longer than expected. Please try again.");
      setStatus("error");
    }
  }, [champion]);
  useEffect(() => { void scan(); }, [scan]);
  return <main className={styles.page}>
    <section className={styles.message} aria-live="polite">
      <div className={styles.symbol}>{status === "success" ? <Check size={32} strokeWidth={1.3} /> : status === "loading" ? <LoaderCircle size={32} strokeWidth={1.3} className={styles.spinner} /> : <ScanLine size={32} strokeWidth={1.3} />}</div>
      <h1>{status === "success" ? "Something moved\nbetween worlds." : status === "loading" ? "A little magic\nis on its way." : "The path is\nnot quite open."}</h1>
      <p>{status === "success" ? "Look at the larger screen.\nYour story is waiting for you." : status === "loading" ? "Let the two worlds find each other." : message}</p>
      {status === "error" && <button onClick={() => void scan()}>Try again <ArrowRight size={16} /></button>}
    </section>
  </main>;
}
