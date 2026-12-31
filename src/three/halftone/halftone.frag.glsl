#version 300 es
// A blood-red halftone print that develops into the real picture.
precision highp float;
uniform sampler2D uImage;
uniform vec2 uSize;     // canvas size in pixels
uniform vec2 uFit;      // crops the picture the way CSS "object-fit: cover" does
uniform float uCell;    // distance between dots, in pixels
uniform float uProgress; // 0 = print, 1 = picture
in vec2 vUv;
out vec4 colour;

const vec3 BLOOD = vec3(156.0, 12.0, 23.0) / 255.0;
const vec3 PAPER = vec3(244.0, 247.0, 250.0) / 255.0;

vec2 fit(vec2 uv) { return (uv - 0.5) * uFit + 0.5; }

void main() {
  // 1. Lay a grid over the picture, turned 45 degrees as printers do: the eye notices
  // upright rows of dots far more than diagonal ones.
  const mat2 TURN = mat2(0.7071, 0.7071, -0.7071, 0.7071);
  vec2 grid = TURN * (vUv * uSize) / uCell;
  vec2 cell = floor(grid) + 0.5;                       // centre of the nearest dot
  vec2 centre = (transpose(TURN) * cell) * uCell / uSize; // the same point in the picture

  // 2. One colour per dot. Mipmaps are ready-made shrunken copies of the picture, so
  // reading a small enough copy gives the average colour under the whole dot.
  float shrink = log2(max(uCell * uFit.x * float(textureSize(uImage, 0).x) / uSize.x, 1.0));
  vec3 average = textureLod(uImage, fit(clamp(centre, 0.0, 1.0)), shrink).rgb;
  float brightness = dot(average, vec3(0.2126, 0.7152, 0.0722)); // eyes favour green

  // 3. Darker areas get bigger dots. A circle's area grows with its radius squared, so
  // the square root makes the amount of ink, not the radius, follow the darkness. Dots
  // stop just short of 0.71, where they would close up, so even black shows its dots.
  // The pow lifts shadows: dark screenshots would otherwise print as one red slab.
  float inked = 0.655 * sqrt(1.0 - pow(brightness, 0.7));

  // 4. The change sweeps from the top left corner. Each spot runs its own 0 to 1, and
  // starts later the further along the diagonal it lies.
  float diagonal = (vUv.x + vUv.y) * 0.5;
  float t = clamp(uProgress * 1.7 - diagonal * 0.7, 0.0, 1.0);

  // 5. Dots swell until they touch (past 0.71 they fill the cell) while the red turns
  // into each dot's own colour. That leaves a mosaic, which melts into the sharp picture.
  float radius = mix(inked, 0.8, smoothstep(0.0, 0.6, t));
  float away = length(grid - cell);
  float soft = 0.75 / uCell; // edge blurred by under a pixel either side
  float dot_ = 1.0 - smoothstep(radius - soft, radius + soft, away);
  vec3 print_ = mix(PAPER, mix(BLOOD, average, smoothstep(0.1, 0.6, t)), dot_);

  vec3 sharp = texture(uImage, fit(vUv)).rgb;
  colour = vec4(mix(print_, sharp, smoothstep(0.5, 1.0, t)), 1.0);
}
