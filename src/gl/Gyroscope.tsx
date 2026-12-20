import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Group, MathUtils } from "three";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

// Keep the WebGL sculpture in its reserved space, including at tall aspect ratios.
type Stop = { x: number; y: number; r: number };
export function Gyroscope() {
  const path = usePathname();
  const anchor = useRef<Stop | null>(null);
  const spin = useRef({ angle: 0 });
  const rig = useRef<Group>(null),
    rings = useRef<Group>(null);
  useGSAP(
    () => {
      function measure() {
        const el = document.querySelector<HTMLElement>(".orbitStop.spinner");
        const b = el?.getBoundingClientRect();
        anchor.current =
          b && b.height
            ? {
                x: b.left + b.width / 2,
                y: b.top + scrollY + b.height / 2,
                r: Math.min(b.width, b.height) * 0.43,
              }
            : null;
      }
      const rotor = spin.current;
      function turn() {
        gsap.to(rotor, {
          angle: rotor.angle + Math.PI * 2,
          duration: 1.6,
          ease: "power3.out",
          overwrite: true,
        });
      }
      window.addEventListener("spin", turn);
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(document.body);
      ScrollTrigger.addEventListener("refresh", measure);
      return () => {
        window.removeEventListener("spin", turn);
        gsap.killTweensOf(rotor);
        observer.disconnect();
        ScrollTrigger.removeEventListener("refresh", measure);
      };
    },
    { dependencies: [path], revertOnUpdate: true },
  );
  const elapsed = useRef(0);
  useFrame(({ viewport, size }, dt) => {
    const g = rig.current,
      rotor = rings.current;
    if (!g || !rotor) return;
    const w = size.width,
      h = size.height,
      sy = scrollY;
    const stop = anchor.current;
    const y = (stop?.y ?? 0) - sy;
    g.visible = !!stop && y > -stop.r && y < h + stop.r;
    if (!stop || !g.visible) return;
    const unit = viewport.width / w;
    const rise = MathUtils.smoothstep(y / h, 0, 1);
    const scale = 0.88 + 0.12 * Math.sin(rise * Math.PI);
    g.position.set((stop.x - w / 2) * unit, (h / 2 - y) * unit, 0);
    g.scale.setScalar(unit * stop.r * scale);
    elapsed.current += Math.min(dt, 0.085);
    const t = (sy / h) * 4.8 + elapsed.current * 0.22 + spin.current.angle;
    rotor.rotation.set(t * 0.43, t * 0.36, t * 0.21);
    rotor.children.forEach((ring, i) => {
      ring.rotation.x = t * (i % 2 ? -0.71 : 0.55) + i * 0.61;
      ring.rotation.z = i * 0.8 + t * 0.23;
    });
  });
  return (
    <group ref={rig}>
      <hemisphereLight args={["#fff1de", "#9c604c", 1.08]} />
      <directionalLight position={[-3, 4, 2]} intensity={3.6} color="#fff1df" />
      <directionalLight
        position={[2, -1, -2]}
        intensity={4.2}
        color="#ff7942"
      />
      <group ref={rings}>
        {[1, 0.83, 0.67, 0.52].map((r, i) => (
          <group key={r}>
            <mesh>
              <torusGeometry args={[r, 0.026, 16, 176]} />
              <meshStandardMaterial
                color={i % 2 ? "#ffd8aa" : "#ff884b"}
                metalness={0.38}
                roughness={0.26}
              />
            </mesh>
            <mesh>
              <torusGeometry args={[r - 0.055, 0.0105, 8, 160]} />
              <meshBasicMaterial color="#ffa675" />
            </mesh>
            <mesh position={[-r, 0, 0]}>
              <sphereGeometry args={[0.038, 16, 12]} />
              <meshStandardMaterial
                color={i % 2 ? "#75e3da" : "#9dafff"}
                metalness={0.32}
                roughness={0.2}
              />
            </mesh>
            <mesh position={[r, 0, 0]}>
              <sphereGeometry args={[0.062, 24, 16]} />
              <meshStandardMaterial color="#fff1d2" />
            </mesh>
          </group>
        ))}
        <group>
          <mesh>
            <icosahedronGeometry args={[0.34, 0]} />
            <meshStandardMaterial
              color="#ff6532"
              emissive="#ed3b0a"
              emissiveIntensity={0.22}
              flatShading
              roughness={0.27}
              metalness={0.25}
            />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.39, 0]} />
            <meshBasicMaterial color="#ffdfad" wireframe />
          </mesh>
        </group>
      </group>
    </group>
  );
}
