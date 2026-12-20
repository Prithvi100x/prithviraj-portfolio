import { ArrowUpRight } from "lucide-react";
import { copy, references } from "@/content/site";
import { Mark } from "./Mark";

export function ToolLink({ name }: { name: string }) {
  const label = name + " · " + copy.reference;
  return (
    <a
      className="toolLink"
      href={references[name]}
      title={label}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Mark name={name} size={17} />
      {name}
      <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.7} />
    </a>
  );
}

export function ToolLinks({ names }: { names: readonly string[] }) {
  return (
    <div className="toolLinks" role="group" aria-label={copy.toolLinks}>
      {names.map((name) => (
        <ToolLink name={name} key={name} />
      ))}
    </div>
  );
}
