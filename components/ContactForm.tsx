"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { company } from "@/content/company";

// No server: the message is written for the visitor, who sends it from their own WhatsApp or email.
export function ContactForm({ t }: { t: Dictionary["contact"] }) {
  const [f, setF] = useState({ name: "", type: t.types[0], place: "", message: "" });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const text = [t.greeting, "", `${t.name}: ${f.name}`, `${t.type}: ${f.type}`, `${t.place}: ${f.place}`, "", f.message].join("\n");
  const field = "mt-2 w-full bg-white border border-foreground/30 px-4 py-3 text-base focus:outline-2 focus:outline-bronze";

  return (
    <form
      className="grid gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        const mail = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "mail";
        const body = encodeURIComponent(text);
        if (mail) window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`${f.type}: ${f.name}`)}&body=${body}`;
        else window.open(`https://wa.me/${company.whatsapp}?text=${body}`, "_blank", "noopener");
      }}
    >
      <label>{t.name}<input required autoComplete="name" className={field} value={f.name} onChange={set("name")} /></label>
      <label>{t.type}<select className={field} value={f.type} onChange={set("type")}>{t.types.map((x) => <option key={x}>{x}</option>)}</select></label>
      <label>{t.place}<input required className={field} value={f.place} onChange={set("place")} /></label>
      <label>{t.message}<textarea required rows={4} className={field} value={f.message} onChange={set("message")} /></label>
      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" className="btn">{t.send}</button>
        <button type="submit" value="mail" className="py-3 underline underline-offset-4 text-bronze-deep">{t.sendEmail}</button>
      </div>
    </form>
  );
}
