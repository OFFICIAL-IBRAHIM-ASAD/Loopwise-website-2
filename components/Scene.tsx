"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const PINE = "#10342b", GOLD = "#f2b234", PAPER = "#eef1ec";

function rounded(w: number, h: number, r: number) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function useTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, key: number) {
  const tex = useMemo(() => {
    const el = document.createElement("canvas");
    el.width = w; el.height = h;
    draw(el.getContext("2d")!);
    const t = new THREE.CanvasTexture(el);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [key]);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

function text(c: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, color: string) {
  c.fillStyle = color; c.font = `700 ${size}px system-ui, sans-serif`; c.fillText(s, x, y);
}

function Card({ stamps }: { stamps: number }) {
  const map = useTexture(600, 800, (c) => {
    c.fillStyle = PINE; c.beginPath(); c.roundRect(0, 0, 600, 800, 44); c.fill();
    text(c, "Northside Coffee", 48, 90, 44, PAPER);
    text(c, "Member: Sara K.", 48, 140, 28, "#9fbcb0");
    for (let i = 0; i < 8; i++) {
      c.beginPath(); c.arc(105 + (i % 4) * 130, 270 + Math.floor(i / 4) * 140, 48, 0, Math.PI * 2);
      c.fillStyle = i < stamps ? GOLD : "#24493f"; c.fill();
      if (i < stamps) text(c, "✓", 87 + (i % 4) * 130, 288 + Math.floor(i / 4) * 140, 50, PINE);
    }
    text(c, stamps === 8 ? "Free coffee unlocked" : `${8 - stamps} stamps to a free coffee`, 48, 600, 36, stamps === 8 ? GOLD : PAPER);
    c.fillStyle = PAPER; c.fillRect(230, 640, 140, 120);
    for (let i = 0; i < 30; i++) if ((i * 7) % 3) { c.fillStyle = PINE; c.fillRect(245 + (i % 6) * 19, 652 + Math.floor(i / 6) * 19, 17, 17); }
  }, stamps);
  return <mesh position={[0, 0, 0.13]}><planeGeometry args={[2.25, 3]} /><meshBasicMaterial map={map} transparent toneMapped={false} /></mesh>;
}

function Dashboard({ visits }: { visits: number }) {
  const map = useTexture(700, 500, (c) => {
    c.fillStyle = "#fff"; c.beginPath(); c.roundRect(0, 0, 700, 500, 36); c.fill();
    text(c, "Visits this week", 44, 74, 32, PINE);
    text(c, String(128 + visits), 44, 160, 76, PINE);
    [40, 62, 55, 80, 72, 110, 90 + visits * 6].forEach((v, i) => {
      c.fillStyle = i === 6 ? GOLD : PINE; c.beginPath(); c.roundRect(50 + i * 90, 440 - v * 1.6, 56, v * 1.6, 10); c.fill();
    });
  }, visits);
  return <mesh position={[1.35, -0.9, -0.7]} rotation={[0, -0.3, 0]}><planeGeometry args={[2.8, 2]} /><meshBasicMaterial map={map} transparent toneMapped={false} /></mesh>;
}

function Rig({ still }: { still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const [stamps, setStamps] = useState(still ? 8 : 3);
  const width = useThree((s) => s.viewport.width);
  const body = useMemo(() => rounded(2.5, 4.9, 0.38), []);
  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setStamps((n) => (n === 8 ? 1 : n + 1)), 1100);
    return () => clearInterval(id);
  }, [still]);
  useFrame(({ pointer, clock }) => {
    const g = group.current;
    if (!g || still) return;
    g.rotation.y += (pointer.x * 0.4 - 0.15 - g.rotation.y) * 0.05;
    g.rotation.x += (-pointer.y * 0.2 - g.rotation.x) * 0.05;
    g.position.y = Math.sin(clock.elapsedTime) * 0.08;
  });
  return (
    <group scale={Math.min(1, width / 5.2)}>
      <group ref={group} position={[-0.4, 0, 0]}>
        <mesh position={[0, 0, -0.14]}>
          <extrudeGeometry args={[body, { depth: 0.2, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 4 }]} />
          <meshStandardMaterial color="#1b1f1e" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.115]}><shapeGeometry args={[rounded(2.38, 4.78, 0.33)]} /><meshBasicMaterial color={PAPER} toneMapped={false} /></mesh>
        <mesh position={[0, 2.13, 0.14]}><shapeGeometry args={[rounded(0.7, 0.19, 0.09)]} /><meshBasicMaterial color="#111" /></mesh>
        <Card stamps={stamps} />
      </group>
      <Dashboard visits={stamps} />
    </group>
  );
}

export default function Scene() {
  const [still, setStill] = useState<boolean | null>(null);
  useEffect(() => setStill(matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  if (still === null) return null;
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 40 }} dpr={[1, 2]}>
      <ambientLight intensity={1.2} /><directionalLight position={[3, 4, 5]} intensity={2} />
      <Rig still={still} />
    </Canvas>
  );
}
