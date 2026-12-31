// 3D gradient noise: smooth random hills, roughly -1..1.
//
// Space is cut into unit cubes. Each cube corner gets a random direction. At any
// point we ask each of the 8 surrounding corners "how far along your direction am
// I?" (a dot product), then blend the 8 answers together.

// Scrambles three integers into three random ones (PCG hash). Integer maths gives
// the same result on every GPU, unlike the common sin() trick.
uvec3 scramble(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}

float cornerValue(ivec3 cell, vec3 local, ivec3 corner) {
  uvec3 random = scramble(uvec3(cell + corner));
  vec3 direction = vec3(random) / 4294967295.0 * 2.0 - 1.0;
  return dot(direction, local - vec3(corner));
}

float noise(vec3 p) {
  ivec3 cell = ivec3(floor(p));
  vec3 f = fract(p);
  // Quintic fade, 6t^5 - 15t^4 + 10t^3. Its first and second derivatives are zero
  // at 0 and 1, so there is no visible crease in reflections between cubes.
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(mix(cornerValue(cell, f, ivec3(0,0,0)), cornerValue(cell, f, ivec3(1,0,0)), u.x),
        mix(cornerValue(cell, f, ivec3(0,1,0)), cornerValue(cell, f, ivec3(1,1,0)), u.x), u.y),
    mix(mix(cornerValue(cell, f, ivec3(0,0,1)), cornerValue(cell, f, ivec3(1,0,1)), u.x),
        mix(cornerValue(cell, f, ivec3(0,1,1)), cornerValue(cell, f, ivec3(1,1,1)), u.x), u.y),
    u.z);
}
