import { Download, Mail } from "lucide-react";
import { Mark } from "./Mark";
import { motion } from "motion/react";
import Link from "next/link";
import { site, labProjects, ui, tools } from "@/content/site";
export function Recruiter({ close }: { close: () => void }) {
  return (
    <motion.section
      layout
      layoutId="quick"
      transition={{ layout: { type: "tween", duration: 0.18 } }}
      className="summary"
    >
      <span className="label accent">{site.available}</span>
      <h2>{site.name}</h2>
      <h3>{site.role}</h3>
      <p>{site.offer}</p>
      {labProjects.map((p) => (
        <Link key={p.slug} href={"/work/" + p.slug + "/"} onClick={close}>
          <strong>
            <Mark name={p.slug} /> {p.name}
          </strong>{" "}
          {p.summary}
        </Link>
      ))}
      <p className="mono">{tools.core}</p>
      <div className="row">
        <a href={site.resume} download="Prithviraj-Resume.pdf" className="btn">
          <Download size={18} />
          {site.cv}
        </a>
        <a href={"mailto:" + site.email}>
          <Mail size={16} /> {site.email}
        </a>
        <button onClick={close}>{ui.full}</button>
      </div>
    </motion.section>
  );
}
