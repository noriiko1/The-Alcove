// What moves on the crown. The crown itself is modelled in crownGeometry.ts; this
// nudges each point of it every frame.
uniform float uTime;
uniform float uSwing; // how far the chains trail behind a turn, in radians

vec3 deform(vec3 p) {
  // 1. Chains swing. Everything below the band hangs, and the lower it hangs the
  // further it lags, so the angle grows with the square of the drop. Turning a point
  // about the vertical axis is the usual 2D rotation applied to x and z.
  float drop = max(-p.y - 0.06, 0.0);
  float angle = (uSwing + 0.05 * sin(uTime * 0.9)) * drop * drop * 4.0;
  p.xz = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * p.xz;

  // 2. Molten metal. The whole space around the crown is gently warped by noise that
  // drifts with time. Warping space, rather than pushing each surface outward, keeps
  // the thin wires and links joined up because neighbours always move together.
  vec3 q = p * 3.2 + vec3(0.0, uTime * 0.12, 0.0);
  return p + 0.022 * vec3(noise(q), noise(q + 17.0), noise(q + 41.0));
}
