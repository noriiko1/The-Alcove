// The recess: matte walls lit by a blood-red strip hidden under the top lip and one
// small cobalt lamp low on the right.
uniform vec3 uBlood;
uniform vec3 uCobalt;
uniform vec4 uForm; // xyz = centre of the chrome form, w = its rough radius
in vec3 vWorld;
in vec3 vNormal;

// Light falls off with the square of distance, and by how directly it lands.
float lamp(vec3 p, vec3 n, vec3 at, float softness) {
  vec3 toLamp = at - p;
  float d2 = dot(toLamp, toLamp);
  float facing = max(dot(n, toLamp / sqrt(d2)), 0.0);
  return (0.15 + 0.85 * facing) / (d2 + softness);
}

void main() {
  vec3 n = normalize(vNormal);
  vec3 p = vWorld;

  // A strip light: treat its nearest point as a lamp.
  vec3 strip = vec3(clamp(p.x, -0.6, 0.6), 0.96, -0.3);
  vec3 col = uBlood * lamp(p, n, strip, 0.10) * 0.42;
  col *= smoothstep(-1.5, 0.9, p.y); // the lip shades the lower half
  col += vec3(1.0, 0.26, 0.20) * lamp(p, n, strip, 0.03) * 0.035;  // hot core
  col += vec3(0.34, 0.09, 0.12) * lamp(p, n, vec3(0.0, 0.3, 3.0), 1.0) * 0.05; // room light
  col += uCobalt * lamp(p, n, vec3(0.70, -0.93, -0.55), 0.004) * 0.007;

  // Soft shadow: how much of this spot's view does the form block? For a sphere
  // that is (radius / distance)^2, scaled by how directly we face it.
  vec3 toForm = uForm.xyz - p;
  float dist = length(toForm);
  float blocked = max(dot(n, toForm / dist), 0.0) * (uForm.w * uForm.w) / (dist * dist);
  col *= 1.0 - clamp(blocked * 0.85, 0.0, 0.8);

  col = 1.0 - exp(-col * 1.5);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  // Tiny per-pixel grain hides banding in the dark gradients.
  gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 200.0;
}
