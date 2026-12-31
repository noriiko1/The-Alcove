import { type KeyboardEvent, type PointerEvent, useRef, useState } from "react";
import styles from "./CrownHandle.module.css";
import type { Orbit } from "./orbit";

const KEY_STEP = Math.PI / 12;
const KEYS: Record<string, [yaw: number, pitch: number]> = {
  ArrowLeft: [-KEY_STEP, 0],
  ArrowRight: [KEY_STEP, 0],
  ArrowUp: [0, -KEY_STEP],
  ArrowDown: [0, KEY_STEP],
};

/**
 * The see-through layer over the canvas that lets people turn the crown. It is a
 * slider to assistive technology: arrow keys turn it and Home faces it forward.
 * On touch, sideways drags turn it and vertical ones still scroll the page
 * (touch-action in the CSS). The mouse wheel is left alone for the same reason.
 */
export function CrownHandle({ orbit }: { orbit: Orbit }) {
  const last = useRef({ x: 0, y: 0, time: 0 });
  const [used, setUsed] = useState(false);
  const [degrees, setDegrees] = useState(0);

  const report = () => {
    const turned = Math.round((orbit.yaw * 180) / Math.PI);
    setDegrees(((turned % 360) + 360) % 360);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    last.current = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    orbit.grab();
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!orbit.held || !event.isPrimary) return;
    const dx = event.clientX - last.current.x;
    const dy = event.clientY - last.current.y;
    const seconds = Math.max(event.timeStamp - last.current.time, 1) / 1000;
    last.current = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    // Dragging the full width of the alcove is one full turn, at any size.
    const perPixel = (Math.PI * 2) / event.currentTarget.clientWidth;
    orbit.drag(dx * perPixel, dy * perPixel * 0.7, seconds);
    if (!used) setUsed(true);
  };
  const release = (event: PointerEvent<HTMLDivElement>) => {
    if (!orbit.held || !event.isPrimary) return;
    orbit.release(event.timeStamp - last.current.time > 80);
    report();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const step = KEYS[event.key];
    if (step) orbit.turn(...step);
    else if (event.key === "Home") orbit.reset();
    else return;
    event.preventDefault();
    setUsed(true);
    report();
  };

  // A native range input would fight the drag gesture for control of the pointer.
  // oxlint-disable jsx-a11y/prefer-tag-over-role
  return (
    <div
      className={styles.handle}
      role="slider"
      tabIndex={0}
      aria-label="Turn the chrome crown"
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={degrees}
      aria-valuetext={`${degrees} degrees`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
      onKeyDown={onKeyDown}
    >
      <span className={styles.hint} data-used={used} aria-hidden="true">
        Drag to turn
      </span>
    </div>
  );
}
