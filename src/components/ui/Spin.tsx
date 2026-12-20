"use client";
import { Rotate3d } from "lucide-react";
import { copy } from "@/content/site";

// This small orbit also fills the reserved space while WebGL starts.
export function Orbit() {
  return (
    <span aria-hidden="true" className="armillary">
      <span className="skyRotor">
        <span className="spinMotion">
          <i />
          <i />
          <i />
          <b />
        </span>
      </span>
    </span>
  );
}
export function Spin() {
  return (
    <button
      className="orbitStop spinner"
      type="button"
      onClick={(e) => {
        const fallback =
          e.currentTarget.querySelector<HTMLElement>(".spinMotion")!;
        if (fallback.offsetWidth) {
          fallback.getAnimations().forEach((animation) => animation.cancel());
          fallback.animate(
            [{ transform: "rotateY(0deg)" }, { transform: "rotateY(360deg)" }],
            { duration: 1300, easing: "cubic-bezier(.15,.52,.25,1)" },
          );
        } else window.dispatchEvent(new Event("spin"));
      }}
    >
      <span className="bearing" aria-hidden="true">
        <i />
        <i />
      </span>
      <Orbit />
      <span className="mono">
        <Rotate3d size={16} />
        {copy.spin}
      </span>
    </button>
  );
}
