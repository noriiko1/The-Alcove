// Chrome has no colour of its own: it only shows what is around it. So this shader
// is mostly a painting of an imaginary photo studio, looked up by direction.
uniform vec3 uCobalt;
uniform vec3 uLime;
in vec3 vWorld;
in vec3 vNormal;

// 1 inside a rectangle on the studio's walls, 0 outside, with a soft edge.
// Position is (compass angle, height angle) in radians.
float softbox(vec2 at, vec2 centre, vec2 halfSize, float edge) {
  vec2 e = min(max(fwidth(at), vec2(edge)), halfSize); // widen when squeezed, to stop shimmer
  vec2 inside = smoothstep(halfSize + e, halfSize - e, abs(at - centre));
  return inside.x * inside.y;
}

vec3 studio(vec3 dir) {
  float up = dir.y;

  // Sky: white at the horizon, falling through silver to deep blue overhead.
  vec3 sky = mix(vec3(0.95, 0.98, 1.0), vec3(0.30, 0.38, 0.50), smoothstep(0.0, 0.32, up));
  sky = mix(sky, uCobalt * 0.35, smoothstep(0.25, 0.85, up));
  // Floor: near black at the horizon, brightening to silver at the viewer's feet.
  vec3 ground = mix(vec3(0.006, 0.008, 0.016), vec3(0.55, 0.62, 0.72), smoothstep(-0.28, -0.98, up));

  // Black cards hung either side of the camera. Photographers use them on chrome:
  // without something dark to reflect, polished metal photographs as flat grey.
  float compass = atan(dir.x, dir.z);
  float cards = smoothstep(0.45, 0.62, abs(compass)) * smoothstep(1.02, 0.85, abs(compass));
  sky *= 1.0 - 0.85 * cards * smoothstep(0.6, 0.35, up);

  // The hard horizon is what makes it read as chrome. fwidth is how much "up"
  // changes between neighbouring pixels, so the edge is always about a pixel wide.
  float edge = max(fwidth(up), 0.004);
  vec3 col = mix(ground, sky, smoothstep(-edge, edge, up));

  // Behind the form is the alcove itself, washed in cobalt from above.
  float behind = smoothstep(0.15, -0.65, dir.z);
  col = mix(col, uCobalt * max(0.45 + 0.65 * up, 0.04) + 0.01, behind * 0.85);

  vec2 at = vec2(compass, asin(clamp(up, -1.0, 1.0)));
  col += 1.5 * softbox(at, vec2(-0.75, 0.62), vec2(0.42, 0.20), 0.03); // key light
  col += 1.0 * softbox(at, vec2(1.05, 0.10), vec2(0.07, 0.75), 0.02);  // tall strip light
  col += uLime * 1.2 * softbox(at, vec2(1.35, -0.42), vec2(0.20, 0.05), 0.01);  // lime accent
  return col;
}

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(cameraPosition - vWorld);
  if (dot(N, V) < 0.0) N = -N;

  vec3 col = studio(reflect(-V, N)) * vec3(0.90, 0.94, 1.0);

  // Fresnel (Schlick's approximation): every surface reflects more at a glancing
  // angle. Raised to the 5th power, it stays low until the very edge, then climbs.
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 5.0);
  col = mix(col, vec3(0.75, 0.85, 1.0), fresnel * 0.55);

  // Roll highlights off gently instead of clipping them to flat white.
  col = 1.0 - exp(-col * 1.7);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
