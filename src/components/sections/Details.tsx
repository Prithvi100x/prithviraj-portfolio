"use client";
import { Horizon } from "./Horizon";
import { Mark } from "../ui/Mark";
import { Copy, Check, Download } from "lucide-react";
import { useState, useEffect } from "react";
import { site, nav, copy } from "@/content/site";
import { Clock } from "./Hero";
export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(site.email);
    window.dispatchEvent(new Event("pulse"));
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = site.email;
    field.style.cssText = "position:fixed;left:-100vw;top:0";
    const previous = document.activeElement;
    (document.querySelector("dialog[open]") ?? document.body).append(field);
    try {
      field.select();
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
      if (previous instanceof HTMLElement)
        previous.focus({ preventScroll: true });
    }
  }
}
export function Contact() {
  const [ok, set] = useState<boolean | null>(null);
  useEffect(() => {
    if (ok === null) return;
    const t = setTimeout(() => set(null), 2600);
    return () => clearTimeout(t);
  }, [ok]);
  return (
    <section id="contact" className="block chapter">
      <div className="chapterLabel label">{nav.contact}</div>
      <h2>
        {copy.contact} <em className="accent">{copy.em}</em>
        {copy.end}
      </h2>
      <p>{site.offer}</p>
      <div className="row address">
        <a href={"mailto:" + site.email}>{site.email}</a>
        <button
          className="icon"
          aria-label={copy.copy}
          onClick={async () => set(await copyEmail())}
        >
          {ok ? <Check /> : <Copy size={21} />}
        </button>
      </div>
      <output role="status">
        {ok === null ? "" : ok ? copy.copied : copy.failed}
      </output>
      <div className="row socials">
        {Object.entries(site.links).map(([k, v]) => (
          <a
            key={k}
            aria-label={k}
            title={k}
            href={v}
            rel="noreferrer"
            target="_blank"
          >
            <Mark name={k} size={20} />
            {k === "X" ? null : k}
          </a>
        ))}
        <a download="Prithviraj-Resume.pdf" href={site.resume}>
          <Download size={19} />
          {site.cv}
        </a>
        <span className="mono">
          {site.city} · <Clock />
        </span>
      </div>
      <Horizon />
    </section>
  );
}
