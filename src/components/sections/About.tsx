import { ArrowDownRight, Code2, GraduationCap, Users } from "lucide-react";
import { copy, labProjects } from "@/content/site";
import { Spin } from "../ui/Spin";
import { Mark } from "../ui/Mark";

const symbols = [Code2, GraduationCap, Users];

function Underline() {
  return (
    <svg
      className="inkLine"
      viewBox="0 0 410 30"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        pathLength="1"
        d="M4 21 C94 3 285 0 397 13 Q411 15 392 15 Q332 11 231 19"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        pathLength="1"
        d="M12 25 Q103 10 246 10"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function About() {
  const bio = copy.about;
  return (
    <section id="about" className="two block" aria-labelledby="about-title">
      <div>
        <h2 id="about-title" className="chapterLabel label">
          {bio.title}
        </h2>
        <p className="bio">
          <span className="bioLead">{bio.start}</span>{" "}
          <em>
            {bio.emphasis}
            <Underline />
          </em>
        </p>
        <p className="bioDetail">
          {bio.home} <strong>{bio.city}</strong>
          {bio.study} <strong>{bio.school}</strong> {bio.and}{" "}
          <strong>{bio.college}</strong>.
        </p>
        <p className="bioNote">{bio.internship}</p>
        <div className="bioProjects">
          {labProjects.map((project, i) => (
            <a key={project.slug} href={"#" + project.slug}>
              <Mark name={project.slug} size={19} />
              <span>
                <strong>{project.name}</strong> {bio.projects[i]}
              </span>
              <ArrowDownRight size={19} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <div className="rightNow">
        <Spin />
        <h3 className="label accent">{copy.now}</h3>
        {copy.current.map(([head, value], i) => {
          const Icon = symbols[i];
          return (
            <div className="now" key={head}>
              <Icon size={18} aria-hidden="true" />
              <div>
                <span className="mono">{head}</span>
                <p>{value}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
