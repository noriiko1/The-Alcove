import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { AdditiveBlending, Color, DoubleSide, type Mesh, type ShaderMaterial, Vector4 } from "three";
import type { SceneProps } from "../CanvasGate";
import chromeFragment from "./chrome.frag.glsl?raw";
import chromeVertex from "./chrome.vert.glsl?raw";
import crown from "./crown.glsl?raw";
import { crownGeometry, tipGeometry } from "./crownGeometry";
import glintFragment from "./glint.frag.glsl?raw";
import glintVertex from "./glint.vert.glsl?raw";
import nicheFragment from "./niche.frag.glsl?raw";
import nicheVertex from "./niche.vert.glsl?raw";
import { nicheGeometry } from "./nicheGeometry";
import noise from "./noise.glsl?raw";
import type { Orbit } from "./orbit";

// Development only: /?still holds the first frame, for capturing the still image.
const FROZEN = import.meta.env.DEV && new URLSearchParams(window.location.search).has("still");

const FORM = { x: 0, y: 0.08, z: -0.42 };
const FOV = 28;
// Far enough back that the 2-unit opening exactly fills the canvas.
const CAMERA_Z = 1 / Math.tan((FOV / 2) * (Math.PI / 180));

// GLSL has no imports, so the pieces are joined in dependency order.
const crownVertex = `${noise}\n${crown}\n${chromeVertex}`;
const sparkleVertex = `${noise}\n${crown}\n${glintVertex}`;
// The crown rests tipped forward a little, so the far side shows through the ring.
const REST = { yaw: -0.24, pitch: 0.2 };

const lights = () => ({
  uBlood: { value: new Color("#cc0a18") },
  uCobalt: { value: new Color("#1238ff") },
});

function Niche() {
  const geometry = useMemo(() => nicheGeometry(), []);
  const uniforms = useMemo(
    () => ({ ...lights(), uForm: { value: new Vector4(FORM.x, FORM.y, FORM.z, 0.5) } }),
    [],
  );
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh geometry={geometry}>
      <shaderMaterial vertexShader={nicheVertex} fragmentShader={nicheFragment} uniforms={uniforms} />
    </mesh>
  );
}

function Crown({ coarse, orbit }: { coarse: boolean; orbit: Orbit }) {
  const mesh = useRef<Mesh>(null);
  const chrome = useRef<ShaderMaterial>(null);
  const sparkle = useRef<ShaderMaterial>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const lean = useRef({ x: 0, y: 0 });
  const swing = useRef({ angle: 0, speed: 0, lastYaw: 0 });
  const time = useRef(0);

  const geometry = useMemo(() => crownGeometry(coarse ? 0.6 : 1), [coarse]);
  const tips = useMemo(() => tipGeometry(), []);
  useEffect(
    () => () => {
      geometry.dispose();
      tips.dispose();
    },
    [geometry, tips],
  );

  const uniforms = useMemo(
    () => ({ ...lights(), uTime: { value: 0 }, uSwing: { value: 0 }, uScale: { value: 1 } }),
    [],
  );

  // Listen on the window: the crown leans toward the pointer anywhere on the page.
  useEffect(() => {
    if (coarse || FROZEN) return;
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [coarse]);

  useFrame(({ camera, gl }, delta) => {
    if (!mesh.current) return;
    const step = Math.min(delta, 0.05); // no jump after the tab was hidden
    if (!FROZEN) time.current += step;
    const t = time.current;

    orbit.coast(step);

    // The gentle lean on top. Phones have no pointer, so theirs wanders by itself.
    // It holds still during a drag, so the crown follows the hand and nothing else.
    if (!orbit.held) {
      const targetX = coarse ? Math.sin(t * 0.35) * 0.6 : pointer.current.x;
      const targetY = coarse ? Math.sin(t * 0.27) * 0.5 : pointer.current.y;
      const ease = 1 - Math.exp(-3 * step);
      lean.current.x += (targetX - lean.current.x) * ease;
      lean.current.y += (targetY - lean.current.y) * ease;
    }

    // Three applies y before x here, so tilt is always toward the viewer however far
    // the crown has been orbit.
    const { rotation, position } = mesh.current;
    rotation.y = REST.yaw + orbit.yaw + lean.current.x * 0.3;
    rotation.x = REST.pitch + orbit.pitch + lean.current.y * 0.16;
    position.y = FORM.y + Math.sin(t * 0.6) * 0.015;
    camera.position.x = lean.current.x * 0.1;
    camera.position.y = lean.current.y * -0.07;
    camera.lookAt(0, 0, 0);

    // The chains are a damped spring that gets pulled back by however fast we turn.
    const s = swing.current;
    const yawSpeed = step > 0 ? (rotation.y - s.lastYaw) / step : 0;
    s.lastYaw = rotation.y;
    if (t > 0.1) {
      s.speed += (-60 * (s.angle + yawSpeed * 0.12) - 7 * s.speed) * step;
      s.angle = Math.min(Math.max(s.angle + s.speed * step, -0.7), 0.7);
    }

    // React Three Fiber gives each material its own copy of the uniforms: set both.
    const now = { uTime: t, uSwing: s.angle, uScale: gl.domElement.height };
    for (const { current } of [chrome, sparkle]) {
      for (const [name, value] of Object.entries(now)) {
        const uniform = current?.uniforms[name];
        if (uniform) uniform.value = value;
      }
    }
  });

  return (
    <mesh ref={mesh} geometry={geometry} position={[FORM.x, FORM.y, FORM.z]} scale={1.16}>
      <shaderMaterial
        ref={chrome}
        vertexShader={crownVertex}
        fragmentShader={chromeFragment}
        uniforms={uniforms}
        side={DoubleSide}
      />
      <points geometry={tips}>
        <shaderMaterial
          ref={sparkle}
          vertexShader={sparkleVertex}
          fragmentShader={glintFragment}
          uniforms={uniforms}
          blending={AdditiveBlending}
          depthWrite={false}
          transparent
        />
      </points>
    </mesh>
  );
}

function FirstFrame({ onReady }: { onReady: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    // Frame 1 is requested before anything is drawn; by frame 2 it is on screen.
    if (frames.current === 2) onReady();
  });
  return null;
}

/**
 * A safety net for slow phones: if the first couple of seconds average under about
 * 35 frames a second, draw fewer pixels. It steps down once and never back up, so the
 * picture cannot flicker between two sharpnesses.
 */
function Governor({ onSlow }: { onSlow: () => void }) {
  const seen = useRef({ frames: 0, seconds: 0 });
  useFrame((_, delta) => {
    const s = seen.current;
    if (s.frames > 90 || delta > 0.25) return; // decided already, or just un-paused
    s.frames += 1;
    if (s.frames > 10) s.seconds += delta; // the first few include compiling shaders
    if (s.frames === 90 && s.seconds / 80 > 1 / 35) onSlow();
  });
  return null;
}

export default function CoverScene({
  active,
  onReady,
  onFail,
  orbit,
}: SceneProps & { orbit: Orbit }) {
  const coarse = useMemo(() => window.matchMedia("(pointer: coarse), (max-width: 767px)").matches, []);
  const [slow, setSlow] = useState(false);
  // React Three Fiber drops the graphics context itself when this unmounts. That is
  // tidying up, not a failure, so it must not switch 3D off for good.
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  return (
    <Canvas
      dpr={slow ? 1 : [1, coarse ? 1.5 : 2]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: FOV, position: [0, 0, CAMERA_Z], near: 0.5, far: 10 }}
      gl={{ antialias: true, alpha: false }}
      flat
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", () => mounted.current && onFail(), { once: true });
      }}
    >
      <Niche />
      <Crown coarse={coarse} orbit={orbit} />
      <Governor onSlow={() => setSlow(true)} />
      <FirstFrame onReady={onReady} />
    </Canvas>
  );
}
