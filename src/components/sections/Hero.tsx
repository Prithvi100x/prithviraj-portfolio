"use client";
import { Download, Layers, MapPin } from "lucide-react";
import { site, ui } from "@/content/site";
import { useLocalTime } from "@/hooks/useLocalTime";
import { Magnetic } from "../ui/Magnetic";
import { Mark } from "../ui/Mark";
import { Loader } from "./Loader";
import { Portrait } from "./Portrait";
import s from "@/styles/hero.module.css";
export function Clock() {
  const time = useLocalTime();
  return (
    <time>
      {time} {ui.ist}
    </time>
  );
}
export function Hero() {
  return (
    <>
      <section id="home" className={s.hero}>
        <div className={s.stage}>
          <div className={s.copy}>
            <div className={"label " + s.intro}>
              <span className={s.wave} aria-hidden="true">
                {[7, 14, 9, 19, 12, 6].map((h) => (
                  <i key={h} style={{ height: h }} />
                ))}
              </span>
              {site.title}
              <Loader />
            </div>
            <h1 data-name aria-label={site.name}>
              {Array.from(site.name + ".").map((ch, i) => (
                <span
                  aria-hidden="true"
                  key={i}
                  style={{ "--order": i } as React.CSSProperties}
                >
                  <span>{ch}</span>
                  {i === site.name.length && <i className={s.satellite} />}
                </span>
              ))}
            </h1>
            <h2>{site.role}</h2>
            <p>{site.pitch}</p>
            <div className={s.actions}>
              <Magnetic href="#lab">
                <Layers size={18} />
                {site.cta}
              </Magnetic>
              <Magnetic href={site.resume} download>
                <Download size={18} />
                {site.cv}
              </Magnetic>
            </div>
          </div>
          <Portrait />
        </div>
        <div className={"label " + s.rail}>
          <div className={s.location}>
            <MapPin size={16} />
            <span>{ui.place}</span>
            <b>·</b>
            <Clock />
          </div>
          <a className={s.scroll} href="#about">
            <i />
            {ui.scroll}
          </a>
          <div className={s.socials}>
            {Object.entries(site.links).map(([label, url]) => (
              <a
                key={label}
                aria-label={label}
                title={label}
                href={url}
                target="_blank"
                rel="noreferrer"
              >
                <Mark name={label} size={18} />{" "}
                {label === "X" ? null : <span>{label}</span>}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
