"use client";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { Overlay } from "../ui/Overlay";
import { copy, labProjects } from "@/content/site";

const pictures = [
  { src: "/work/pablo.png", alt: copy.screenshot, width: 1922, height: 2456 },
  { src: "/work/chemaxis.jpg", alt: copy.chemScreen, width: 1280, height: 720 },
];

export function ProjectImage({ chem }: { chem: boolean }) {
  const image = pictures[chem ? 1 : 0];
  const name = labProjects[chem ? 2 : 0].name;
  const [open, show] = useState(false);
  const [zoom, setZoom] = useState(1);
  return (
    <div className="projectImage">
      <div
        className={chem ? "websiteShot" : "consoleShot"}
        {...(chem
          ? {}
          : {
              role: "region",
              "aria-label": image.alt,
              tabIndex: 0,
              "data-lenis-prevent": "",
            })}
      >
        <Image
          {...image}
          loading="lazy"
          decoding="async"
          sizes="(max-width:899px) 90vw, 48vw"
          alt={image.alt}
        />
      </div>
      <button
        type="button"
        className="expandImage"
        aria-haspopup="dialog"
        aria-label={copy.enlarge + " · " + name}
        title={copy.enlarge}
        onClick={() => {
          setZoom(1);
          show(true);
        }}
      >
        <span>
          <Maximize2 size={18} />
        </span>
      </button>
      {open &&
        createPortal(
          <Overlay kind="imageZoom" title={name} close={() => show(false)}>
            <div className="zoomBar">
              <strong>{name}</strong>
              <button
                type="button"
                className="icon"
                aria-label={copy.smaller}
                disabled={zoom === 1}
                onClick={() => setZoom(zoom - 1)}
              >
                <ZoomOut size={19} />
              </button>
              <output className="mono" aria-live="polite">
                {zoom}×
              </output>
              <button
                type="button"
                className="icon"
                aria-label={copy.larger}
                disabled={zoom === 4}
                onClick={() => setZoom(zoom + 1)}
              >
                <ZoomIn size={19} />
              </button>
            </div>
            <div
              className="imagePan"
              tabIndex={0}
              data-lenis-prevent
              role="region"
              aria-label={image.alt}
            >
              <Image
                {...image}
                alt={image.alt}
                style={{ width: zoom * 100 + "%", height: "auto" }}
              />
            </div>
          </Overlay>,
          document.body,
        )}
    </div>
  );
}
