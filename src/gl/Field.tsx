import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, Vector2, ShaderMaterial } from "three";
import { vertex, fragment } from "./shaders/terrain";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useTheme } from "next-themes";
export function Field({ count }: { count: number }) {
  const path = usePathname(),
    { resolvedTheme } = useTheme();
  const material = useRef<ShaderMaterial>(null);
  const points = useMemo(() => {
    const a = new Float32Array(count * count * 2);
    for (let i = 0; i < count * count; i++) {
      a[i * 2] = (i % count) / (count - 1);
      a[i * 2 + 1] = Math.floor(i / count) / (count - 1);
    }
    return a;
  }, [count]);
  const target = useMemo(() => new Vector2(-3, -3), []);
  const uniforms = useMemo(
    () => ({
      uColorBg: { value: new Color("#10121c") },
      uColorInk: { value: new Color("#fff5e9") },
      uColorAccent: { value: new Color("#ffab79") },
      uMouse: { value: new Vector2(-3, -3) },
      uViewport: { value: new Vector2() },
      uBand: { value: -1 },
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uDrift: { value: 0 },
      uPulse: { value: 0 },
      uHeal: { value: 0 },
    }),
    [],
  );
  const ref = useRef(uniforms);
  useGSAP(() => {
    const u = ref.current;
    const styles = getComputedStyle(document.documentElement);
    for (const [name, key] of [
      ["--bg", "uColorBg"],
      ["--ink", "uColorInk"],
      ["--pass", "uColorAccent"],
    ] as const) {
      const { r, g, b } = new Color(styles.getPropertyValue(name).trim());
      gsap.to(u[key].value, { r, g, b, duration: 0.6, overwrite: true });
    }
  }, [resolvedTheme]);
  useGSAP(
    () => {
      const u = ref.current;
      const about = document.getElementById("about");
      const lab = document.getElementById("lab");
      const contact = document.getElementById("contact");
      u.uBand.value = -1;
      u.uProgress.value = about ? 0 : 1;
      u.uDrift.value = count === 60 ? 1 : 0;
      if (document.querySelector("[data-heal]"))
        gsap.fromTo(u.uHeal, { value: 1 }, { value: 0, duration: 2 });
      if (!about || !lab || !contact) return;
      const t = (el: HTMLElement) =>
        Math.max(
          0,
          Math.min(1, 1 - el.getBoundingClientRect().top / innerHeight),
        );
      const sync = () => {
        u.uProgress.value = t(about) + t(lab) + t(contact);
      };
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: sync,
        onRefresh: sync,
      });
      sync();

      document.querySelectorAll("[data-project]").forEach((trigger) =>
        ScrollTrigger.create({
          trigger,
          start: "top 95%",
          end: "top 25%",
          onUpdate: (self) => {
            u.uBand.value = self.progress;
          },
        }),
      );
    },
    { dependencies: [path, count], revertOnUpdate: true },
  );
  useEffect(() => {
    const u = ref.current;
    const move = (e: PointerEvent) =>
      target.set(
        (e.clientX / innerWidth) * 2 - 1,
        1 - (e.clientY / innerHeight) * 2,
      );
    const pulse = () => {
      gsap.fromTo(u.uPulse, { value: 1 }, { value: 0, duration: 1.25 });
    };
    const debug = () => {
      if (material.current)
        material.current.wireframe =
          document.documentElement.hasAttribute("data-debug");
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pulse", pulse);
    window.addEventListener("debug", debug);
    debug();
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pulse", pulse);
      window.removeEventListener("debug", debug);
      gsap.killTweensOf(u.uPulse);
    };
  }, [target]);
  const stats = useRef({ elapsed: 0, n: 0 });
  useFrame(({ size }, dt) => {
    const u = ref.current;
    if (material.current && material.current.uniforms.uTime !== u.uTime)
      Object.assign(material.current.uniforms, u);
    u.uViewport.value.set(size.width, size.height);
    u.uMouse.value.lerp(target, 1 - Math.exp(-4.7 * dt));
    u.uTime.value += Math.min(dt, 0.085);
    if (document.documentElement.hasAttribute("data-debug")) {
      const s = stats.current;
      s.elapsed += dt;
      s.n++;
      if (s.elapsed > 0.35) {
        const meter = document.getElementById("meter");
        if (meter)
          meter.textContent =
            Math.round(s.n / s.elapsed) + " FPS · " + count * count;
        s.elapsed = 0;
        s.n = 0;
      }
    }
  });
  return (
    <instancedMesh
      args={[undefined, undefined, count * count]}
      frustumCulled={false}
    >
      <planeGeometry args={[1, 1]}>
        <instancedBufferAttribute attach="attributes-seed" args={[points, 2]} />
      </planeGeometry>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertex}
        fragmentShader={fragment}
        transparent
        depthWrite={false}
        depthTest={false}
      />
    </instancedMesh>
  );
}
