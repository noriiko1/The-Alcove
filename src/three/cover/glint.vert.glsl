// noise.glsl and crown.glsl (which defines deform) are pasted in above this.
// A sparkle on the tip of each spike, bright only while that tip faces the key light.
uniform float uScale; // canvas height in pixels
out float vBright;

void main() {
  vec4 world = modelMatrix * vec4(deform(position), 1.0);

  // Which way does this tip lean, seen from the middle of the crown? Compare it with
  // the direction of the light. The high power means only a near-perfect match shows,
  // so sparkles pop on and off one at a time as the crown turns.
  vec3 out_ = normalize(mat3(modelMatrix) * vec3(position.x, 0.12, position.z));
  const vec3 KEY = vec3(-0.236, 0.0, 0.972); // where the front spike points at rest
  float facing = pow(max(dot(out_, KEY), 0.0), 45.0);
  float twinkle = 0.82 + 0.18 * sin(uTime * 2.3 + position.x * 40.0);
  vBright = facing * twinkle;

  gl_Position = projectionMatrix * viewMatrix * world;
  gl_PointSize = uScale * 0.36 * (0.45 + 0.55 * vBright);
}
