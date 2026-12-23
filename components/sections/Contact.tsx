"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { site } from "@/data/site";
import { Reveal } from "@/components/animations/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";

const v = (w: number, r: number, m: number) => ({ "--w": w, "--r": r, "--rm": m }) as CSSProperties;
type State = "idle" | "sending" | "sent" | "failed";
type Errs = Partial<Record<"name" | "email" | "message", string>>;

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [errs, setErrs] = useState<Errs>({});
  const opened = useRef(0);
  useEffect(() => {
    opened.current = performance.now();
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const bad: Errs = {};
    if (d.name.trim().length < 2) bad.name = "Please add your name.";
    if (!/^\S+@\S+\.\S{2,}$/.test(d.email)) bad.email = "This doesn't look like an email address.";
    if (d.message.trim().length < 10) bad.message = "A sentence or two is enough. Please add a little more.";
    setErrs(bad);
    const first = Object.keys(bad)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...d, elapsed: Math.round(performance.now() - opened.current) }),
      });
      const out = (await res.json()) as { ok: boolean; errors?: Errs };
      if (out.ok) return setState("sent");
      if (out.errors) {
        setErrs(out.errors);
        return setState("idle");
      }
      setState("failed");
    } catch {
      setState("failed");
    }
  };

  if (state === "sent")
    return (
      <div role="status" className="grid gap-4 content-start">
        <p className="d text-[clamp(56px,8vw,150px)]" style={{ "--w": 62 } as CSSProperties}>Got it.</p>
        <p className="lead">Your message arrived. I read every one and reply by email.</p>
      </div>
    );

  const field = (name: "name" | "email", label: string, type: string, auto: string) => (
    <div>
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} autoComplete={auto} required maxLength={160} aria-invalid={!!errs[name]} aria-describedby={errs[name] ? `${name}-e` : undefined} />
      {errs[name] && <p className="err" id={`${name}-e`}>{errs[name]}</p>}
    </div>
  );

  return (
    <form className="form relative" onSubmit={submit} noValidate>
      {field("name", "Your name", "text", "name")}
      {field("email", "Email", "email", "email")}
      <div className="full">
        <label htmlFor="topic">What is it about?</label>
        <select id="topic" name="topic" defaultValue="AI system">
          {["AI system", "Software product", "Website or store", "Automation", "Something else"].map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="full">
        <label htmlFor="message">The idea, in your own words</label>
        <textarea id="message" name="message" required maxLength={5000} aria-invalid={!!errs.message} aria-describedby={errs.message ? "message-e" : undefined} />
        {errs.message && <p className="err" id="message-e">{errs.message}</p>}
      </div>
      <div className="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="full flex flex-wrap items-center gap-6">
        <Magnetic><button className="btn" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send message"}</button></Magnetic>
        <p role="status" className="err m-0">{state === "failed" && <>That didn&rsquo;t send. Please email <a className="ul" href={`mailto:${site.email}`}>{site.email}</a> instead.</>}</p>
      </div>
    </form>
  );
}

export function Contact({ page = false }: { page?: boolean }) {
  const H = page ? "h1" : "h2";
  return (
    <section className={`ct wrap ${page ? "page" : ""}`} id="contact">
      <H className="d" aria-label="Have something worth building?">
        <Reveal as="span" mode="chars" className="l fit" style={v(62, 5.97, 5.97)}>Have something</Reveal>{" "}
        <Reveal as="span" mode="stretch" className="l fit mt-[0.07em]" style={v(125, 11.83, 6.19)}>worth building?</Reveal>
      </H>
      <div className="grid2">
        <div className="grid gap-7 content-start">
          <p className="max-w-[24em]">Tell me what you want to exist. A rough idea is fine, and so is a mess of notes.</p>
          <p className="grid gap-3 justify-items-start"><a className="mail ul" href={`mailto:${site.email}`}>{site.email}</a><a className="mail ul" href={site.linkedin} rel="me noopener">LinkedIn</a></p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
