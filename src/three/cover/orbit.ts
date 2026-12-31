const MAX_PITCH = 1.1;
const MAX_SPIN = 8;
const clamp = (value: number, limit: number) => Math.min(Math.max(value, -limit), limit);

/**
 * How the visitor has turned the crown. The page's drag layer writes to it and the
 * 3D scene reads it every frame. It is a plain object rather than React state because
 * it can change 120 times a second, and none of that needs a re-render.
 */
export class Orbit {
  /** Radians round the vertical axis. Unlimited. */
  yaw = 0;
  /** Radians of tilt. Limited, so the crown never ends up upside down. */
  pitch = 0;
  held = false;
  /** Radians per second. Carries on briefly after letting go. */
  private spin = 0;

  turn(yaw: number, pitch: number) {
    this.yaw += yaw;
    this.pitch = clamp(this.pitch + pitch, MAX_PITCH);
  }

  grab() {
    this.held = true;
    this.spin = 0;
  }

  drag(yaw: number, pitch: number, seconds: number) {
    this.turn(yaw, pitch);
    // Average with the last reading, so one jittery event cannot fling it.
    this.spin = this.spin * 0.6 + (yaw / seconds) * 0.4;
  }

  /** `paused`: the hand had stopped before letting go, so it should stay put. */
  release(paused: boolean) {
    this.held = false;
    this.spin = paused ? 0 : clamp(this.spin, MAX_SPIN);
  }

  reset() {
    this.yaw = 0;
    this.pitch = 0;
    this.spin = 0;
  }

  /** Coasting: the spin loses the same fraction of its speed every second. */
  coast(seconds: number) {
    if (this.held) return;
    this.yaw += this.spin * seconds;
    this.spin *= Math.exp(-2.8 * seconds);
  }
}
