"use client";
import dynamic from "next/dynamic";
import { useEffect, useState, Component } from "react";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
// Check for a usable graphics context before importing the 3D layer.
function canRender() {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    if (!gl || gl.isContextLost()) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class Boundary extends Component<{ children: React.ReactNode }> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? null : this.props.children;
  }
}
export function Backdrop() {
  const [on, enable] = useState(false);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & {
        connection?: EventTarget & { saveData?: boolean };
      }
    ).connection;
    let cancel = () => {};
    function sync() {
      cancel();
      if (
        m.matches ||
        connection?.saveData ||
        !("WebGL2RenderingContext" in window)
      ) {
        enable(false);
        return;
      }
      const start = () => enable(canRender());
      if (typeof requestIdleCallback === "function") {
        const id = requestIdleCallback(start, { timeout: 1100 });
        cancel = () => cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(start, 180);
        cancel = () => window.clearTimeout(id);
      }
    }
    sync();
    m.addEventListener("change", sync);
    connection?.addEventListener("change", sync);
    return () => {
      cancel();
      m.removeEventListener("change", sync);
      connection?.removeEventListener("change", sync);
    };
  }, []);
  return (
    <div aria-hidden="true" className="field">
      <Boundary>{on && <Scene />}</Boundary>
    </div>
  );
}
