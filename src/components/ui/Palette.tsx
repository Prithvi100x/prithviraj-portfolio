"use client";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import type { Panel } from "../layout/Shell";
import { nav, tools, site, copy, projects, ui } from "@/content/site";
import { copyEmail } from "../sections/Details";
export default function Palette({
  show,
  grid,
  debug,
  notify,
}: {
  show: (p: Panel) => void;
  grid: () => void;
  debug: () => void;
  notify: (t: string) => void;
}) {
  const router = useRouter();
  const actions: [string, string, () => void][] = [
    ...Object.entries(nav).map(([id, t]): [string, string, () => void] => [
      t,
      "",
      () => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView();
        else router.push("/#" + id);
      },
    ]),
    ...projects.map((p): [string, string, () => void] => [
      p.name,
      "",
      () => router.push("/work/" + p.slug + "/"),
    ]),
    [ui.quick, "R", () => show("recruiter")],
    [ui.build, "B", () => show("build")],
    [tools.inspect, "G", grid],
    [
      ui.theme,
      "",
      () => document.querySelector<HTMLButtonElement>(".theme")?.click(),
    ],
    [
      copy.copy,
      "",
      async () => notify((await copyEmail()) ? copy.copied : copy.failed),
    ],
    [
      site.cv,
      "",
      () => {
        const a = document.createElement("a");
        a.href = site.resume;
        a.download = "Prithviraj-Resume.pdf";
        a.click();
      },
    ],
    [tools.debug, tools.konami, debug],
    [tools.console, "", () => notify(tools.hello + " " + site.links.GitHub)],
    [tools.error, "", () => router.push("/404.html")],
  ];
  return (
    <Command label={ui.command} loop>
      <Command.Input autoFocus placeholder={tools.search} />
      <Command.List>
        <Command.Empty>{tools.none}</Command.Empty>
        {actions.map(([title, key, fn]) => (
          <Command.Item
            key={title}
            value={title}
            onSelect={() => {
              show(null);
              fn();
            }}
          >
            {title}
            <kbd>{key}</kbd>
          </Command.Item>
        ))}
      </Command.List>
    </Command>
  );
}
