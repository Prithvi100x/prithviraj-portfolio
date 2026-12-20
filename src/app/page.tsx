import { About } from "@/components/sections/About";
import { Journey } from "@/components/sections/Journey";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Contact } from "@/components/sections/Details";
import { SystemMap } from "@/components/sections/SystemMap";
import { timeline } from "@/content/site";
import { createHash } from "node:crypto";
export default function Home() {
  return (
    <>
      <Hero />
      <div className="wrap">
        <About />
        <Work />
        <Journey
          hashes={timeline.map(([, role, org]) =>
            createHash("sha256")
              .update(org + role)
              .digest("hex")
              .slice(0, 7),
          )}
        />
        <SystemMap />

        <Contact />
      </div>
    </>
  );
}
