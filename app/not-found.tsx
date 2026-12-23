import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { TLink } from "@/components/transitions/Shell";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="page wrap pb-[8vw]">
      <h1 className="d ph" style={{ "--w": 125, "--r": 2.6 } as CSSProperties}>404<span className="sr-only">: page not found</span></h1>
      <div className="flex flex-wrap justify-between items-end gap-8 mt-[4vw]"><p className="lead">This wire doesn&rsquo;t connect to anything.</p><TLink href="/" label="Home" className="btn">Go home</TLink></div>
    </div>
  );
}
