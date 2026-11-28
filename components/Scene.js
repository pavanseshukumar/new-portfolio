"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Text } from "@react-three/drei";
import * as THREE from "three";
import { shots, phoneShots, stations, SHOT_VH } from "@/lib/shots";
import { projects, stack } from "@/lib/content";
import { panes } from "./fragments/Panes";
import { camState } from "@/lib/camState";

const FONT = "fonts/unbounded-700.woff";
const INK = "#0a1220";
const KEY = "#ffc46b";
const PAPER = "#f3efe6";

const smooth = (t) => t * t * (3 - 2 * t);
const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();
const fwd = new THREE.Vector3();
const right = new THREE.Vector3();
const up = new THREE.Vector3();
const worldUp = new THREE.Vector3(0, 1, 0);

// --- the camera: follows the shot list as the page scrolls, with a little handheld life ---
function Rig() {
  const { camera, size } = useThree();
  const look = useRef(new THREE.Vector3(...shots[0].look));
  const roll = useRef(0);
  const pointer = useRef([0, 0]);
  const still = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  useMemo(() => {
    if (typeof window === "undefined") return;
    window.addEventListener("pointermove", (e) => {
      pointer.current = [(e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1];
    });
  }, []);

  useFrame((state, dt) => {
    const per = (window.innerHeight * SHOT_VH) / 100;
    const p = Math.min(Math.max(window.scrollY / per, 0), shots.length - 1);
    const i = Math.min(Math.floor(p), shots.length - 2);
    const frac = p - i;
    // hold on each shot while its words are read, travel in between
    const t = smooth(Math.min(Math.max((frac - 0.3) / 0.6, 0), 1));
    const aspect = size.width / size.height;
    const list = aspect < 1 ? phoneShots : shots;
    const a = list[i];
    const b = list[i + 1];

    tmpA.set(...a.pos).lerp(tmpB.set(...b.pos), t);
    const targetLook = new THREE.Vector3(...a.look).lerp(new THREE.Vector3(...b.look), t);
    let fov = a.fov + (b.fov - a.fov) * t;
    const r = a.roll + (b.roll - a.roll) * t;

    // narrow screens: widen the lens so the subject still fits, and on phones raise the subject
    // into the top half of the frame, clear of the words at the bottom
    if (aspect < 1.2) {
      const k = Math.min(1.9, 1.2 / aspect);
      fov = Math.min(78, fov * Math.sqrt(k) * 1.12);
      tmpA.sub(targetLook).multiplyScalar(aspect < 1 && i > 0 ? 1.5 : 0.82 + 0.1 * k).add(targetLook);
      if (aspect < 1 && i > 0) {
        fwd.copy(targetLook).sub(tmpA).normalize();
        right.crossVectors(fwd, worldUp).normalize();
        up.crossVectors(right, fwd).normalize().multiplyScalar(-1.25 * (1 - (i === 0 ? 1 - t : 0)));
        tmpA.add(up);
        targetLook.add(up);
      }
    }

    if (!still) {
      const time = state.clock.elapsedTime;
      tmpA.x += Math.sin(time * 0.6) * 0.06 + pointer.current[0] * 0.35;
      tmpA.y += Math.cos(time * 0.8) * 0.04 - pointer.current[1] * 0.2;
    }

    const k = still ? 1 : 1 - Math.exp(-dt * 3.2);
    camera.position.lerp(tmpA, k);
    look.current.lerp(targetLook, k);
    roll.current += (r - roll.current) * k;
    camera.fov += (fov - camera.fov) * k;
    camera.updateProjectionMatrix();
    camera.lookAt(look.current);
    camera.rotateZ(roll.current);

    camState.progress = p;
    camState.fov = camera.fov;
  });
  return null;
}

// --- the studio: a floor of dots, fog, dust in the key light ---
function Floor() {
  const geo = useMemo(() => {
    const pts = [];
    for (let x = -40; x <= 40; x += 1.2) for (let z = -130; z <= 30; z += 1.2) pts.push(x, 0, z);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  return (
    <points geometry={geo}>
      <pointsMaterial color="#3a4a66" size={0.05} sizeAttenuation />
    </points>
  );
}

function Dust() {
  const ref = useRef();
  const geo = useMemo(() => {
    const n = 1400;
    const pts = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pts[i * 3] = (Math.random() - 0.5) * 30;
      pts[i * 3 + 1] = Math.random() * 10;
      pts[i * 3 + 2] = 20 - Math.random() * 140;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pts, 3));
    return g;
  }, []);
  useFrame((s) => {
    if (ref.current) ref.current.position.y = Math.sin(s.clock.elapsedTime * 0.15) * 0.4;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color={KEY} size={0.035} transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

// a cone of light from above, the way a studio key light falls on a set
function Beam({ position, height = 9, radius = 2.6 }) {
  return (
    <mesh position={[position[0], height / 2, position[2]]}>
      <coneGeometry args={[radius, height, 40, 1, true]} />
      <meshBasicMaterial color={KEY} transparent opacity={0.045} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

// flat type given depth by stacking copies that darken toward the back
function Extruded({ children, depth = 14, step = 0.022, color = PAPER, size, ...props }) {
  const layers = useMemo(() => Array.from({ length: depth }, (_, i) => i), [depth]);
  return (
    <group {...props}>
      {layers.map((i) => (
        <Text
          key={i}
          font={FONT}
          fontSize={size}
          letterSpacing={-0.04}
          anchorX="center"
          anchorY="middle"
          position={[0, 0, -i * step]}
          color={i === 0 ? color : new THREE.Color(KEY).lerp(new THREE.Color(INK), 0.35 + (i / depth) * 0.6)}
        >
          {children}
        </Text>
      ))}
    </group>
  );
}

function Title({ narrow }) {
  const ref = useRef();
  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.25) * 0.04;
  });
  return (
    <group ref={ref}>
      <Extruded size={narrow ? 2.1 : 3.3} position={[0, narrow ? 3.4 : 3.1, 0]}>
        PAVAN
      </Extruded>
      <Extruded size={narrow ? 0.62 : 0.95} depth={8} position={[0, narrow ? 1.9 : 0.95, 0]}>
        SESHU KUMAR
      </Extruded>
      <Beam position={[0, 0, 0]} height={11} radius={6} />
    </group>
  );
}

// each project is a screen standing on the studio floor, showing two pieces of its interface
function Screen({ station, project }) {
  const [Left, Right] = panes[station.id];
  const el = useRef(null);
  const at = useMemo(() => new THREE.Vector3(...station.pos), [station]);
  const dir = useMemo(() => new THREE.Vector3(), []);
  // the DOM screen is not touched by the fog, so fade it with distance the same way
  useFrame(({ camera }) => {
    if (!el.current) return;
    const d = camera.position.distanceTo(at);
    camera.getWorldDirection(dir);
    const ahead = dir.dot(tmpB.copy(at).sub(camera.position)) > 0;
    const o = ahead ? Math.min(1, Math.max(0, 1 - (d - 11) / 16)) : 0;
    el.current.style.opacity = o.toFixed(3);
    el.current.style.visibility = o < 0.01 ? "hidden" : "visible";
  });
  return (
    <group position={station.pos} rotation={station.rot}>
      <mesh position={[0, 0, -0.03]}>
        <planeGeometry args={[5.1, 3.5]} />
        <meshBasicMaterial color="#121d31" />
      </mesh>
      <Html transform distanceFactor={2.3} position={[0, 0, 0]} zIndexRange={[10, 0]} pointerEvents="none">
        <div className="screen" ref={el}>
          <div className="screen-head">
            <strong>{project.title.filter(Boolean).join(" ")}</strong>
            <span>{project.kind}</span>
          </div>
          <div className="screen-body">
            <Left />
            <Right />
          </div>
        </div>
      </Html>
    </group>
  );
}

const bigFigures = [
  ["10,000+", "downloads", [-4.2, 4.6, -93]],
  ["50,000+", "events a day", [3.8, 3.6, -95]],
  ["1,000+", "users in 3 months", [-3.4, 1.8, -97]],
  ["~40%", "faster pages", [4.2, 1.2, -91]],
];

function Figures() {
  return (
    <group>
      {bigFigures.map(([n, label, pos]) => (
        <group key={n} position={pos}>
          <Extruded size={1.15} depth={10}>
            {n}
          </Extruded>
          <Text font={FONT} fontSize={0.28} color={KEY} anchorX="center" position={[0, -0.95, 0]}>
            {label}
          </Text>
        </group>
      ))}
      <Beam position={[0, 0, -94]} height={12} radius={7} />
    </group>
  );
}

function StackWords() {
  const words = useMemo(() => {
    const all = stack.flatMap((g) => g.items.map(([a]) => a.split(",")[0]));
    return all.map((w, i) => {
      const ang = i * 2.399;
      const r = 1.2 + Math.sqrt(i) * 1.15;
      return { w, x: Math.cos(ang) * r, z: -105 + Math.sin(ang) * r, rot: ang + Math.PI / 2, big: i < 6 };
    });
  }, []);
  return (
    <group>
      {words.map((o) => (
        <Text
          key={o.w}
          font={FONT}
          fontSize={o.big ? 0.62 : 0.36}
          color={o.big ? PAPER : "#9fb0cc"}
          anchorX="center"
          anchorY="middle"
          position={[o.x, 0.02, o.z]}
          rotation={[-Math.PI / 2, 0, o.rot * 0.15]}
        >
          {o.w}
        </Text>
      ))}
    </group>
  );
}

export default function Scene() {
  const narrow = typeof window !== "undefined" && window.innerWidth < 700;
  return (
    <div className="scene" aria-hidden>
      <Canvas
        dpr={[1, narrow ? 1.5 : 2]}
        camera={{ position: shots[0].pos, fov: shots[0].fov, near: 0.1, far: 220 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={[INK]} />
        <fog attach="fog" args={[INK, 16, 64]} />
        <Rig />
        <Floor />
        <Dust />
        <Title narrow={narrow} />
        {stations.map((s, i) => (
          <group key={s.id}>
            <Screen station={s} project={projects[i]} />
            {s.rot[0] > -1 && <Beam position={s.pos} height={8} radius={3} />}
          </group>
        ))}
        <Figures />
        <StackWords />
      </Canvas>
    </div>
  );
}
