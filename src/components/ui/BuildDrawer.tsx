import { ToolLinks } from "./ToolLink";
import { tools, ui, copy, portfolioTech } from "@/content/site";
import log from "@/content/build-log.json";
export function BuildDrawer() {
  const scores: { device: string; results: string }[] = log.scores;
  return (
    <div className="log">
      <h2>{ui.build}</h2>
      <div className="chips">
        {[tools.commits, tools.components, tools.lines].map((t, i) => (
          <span key={t}>
            {t} {[log.commits, log.components, log.lines][i]}
          </span>
        ))}
      </div>
      <h3>{copy.portfolioTech}</h3>
      <ToolLinks names={portfolioTech} />
      {log.phases.map(
        (sha, i) =>
          sha && (
            <p key={sha}>
              <span className="mono accent">✓ {sha}</span> {tools.phases[i]}
            </p>
          ),
      )}
      <h3>{tools.audit}</h3>
      {scores.length ? (
        scores.map((s) => (
          <p key={s.device}>
            {s.device} · {s.results}
          </p>
        ))
      ) : (
        <p>{tools.unavailable}</p>
      )}
      <h3>{tools.decisions}</h3>
      <ul>
        {log.decisions.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
    </div>
  );
}
