in float vBright;

void main() {
  if (vBright < 0.02) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0; // -1..1 across the sparkle
  float d = length(p);

  // |x * y| is zero along both axes and grows between them, so dividing by it lights up
  // a thin cross: the four-pointed flare of a camera lens.
  float cross_ = 0.0035 / (abs(p.x * p.y) + 0.0035);
  float core = exp(-d * d * 90.0);
  float fade = pow(max(1.0 - d, 0.0), 2.5); // nothing left by the sprite's edge
  float light = (cross_ * fade + core) * vBright;
  gl_FragColor = vec4(vec3(0.86, 0.92, 1.0) * light, 1.0); // added to what is behind
}
