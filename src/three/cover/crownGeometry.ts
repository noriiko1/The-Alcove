import {
  BufferGeometry,
  CatmullRomCurve3,
  Float32BufferAttribute,
  Matrix4,
  PlaneGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// An original spiked crown, built from four kinds of part: blades, stars, wires and
// chains. The front faces +z and the band sits near y = 0.
const RADIUS = 0.6;
const SPIKES = 12;
const STEP = (Math.PI * 2) / SPIKES;

type Surface = (u: number, v: number, out: Vector3) => Vector3;

/**
 * Bends a flat grid into a shape. `us` and `vs` say where the grid lines go, so they
 * can crowd together at a ridge and keep it crisp. Normals come from the slope: step
 * a little each way along the surface and take the direction square to both steps.
 */
function surface(at: Surface, us: number[], vs: number[]): BufferGeometry {
  const geometry = new PlaneGeometry(1, 1, us.length - 1, vs.length - 1);
  const position: number[] = [];
  const normal: number[] = [];
  const [p, a, b, du, dv] = Array.from({ length: 5 }, () => new Vector3()) as [
    Vector3, Vector3, Vector3, Vector3, Vector3,
  ];
  const E = 0.004;
  for (const v of vs) {
    for (const u of us) {
      at(u, v, p);
      // Tips are a single point, where slope has no meaning: measure just beside them.
      const w = Math.min(Math.max(v, 2 * E), 1 - 2 * E);
      du.subVectors(at(u + E, w, a), at(u - E, w, b));
      dv.subVectors(at(u, w + E, a), at(u, w - E, b));
      du.cross(dv).normalize();
      position.push(p.x, p.y, p.z);
      normal.push(du.x, du.y, du.z);
    }
  }
  geometry.setAttribute("position", new Float32BufferAttribute(position, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normal, 3));
  return geometry;
}

/** Grid lines for `count` flat facets, doubled up either side of every ridge. */
const facets = (count: number) => [
  ...Array.from({ length: count }, (_, i) => [0.04, 0.2, 0.4, 0.6, 0.8, 0.96].map((f) => (i + f) / count)).flat(),
  1 + 0.04 / count,
];

const smooth = (count: number) => Array.from({ length: count + 1 }, (_, i) => i / count);

/** Value at `u` (0..1, wrapping) along a closed loop of corner values. */
function around(corners: number[], u: number) {
  const at = (((u % 1) + 1) % 1) * corners.length;
  const i = Math.floor(at);
  const from = corners[i % corners.length] ?? 0;
  const to = corners[(i + 1) % corners.length] ?? 0;
  return from + (to - from) * (at - i);
}

/**
 * Hollow-grinds the facets, like a razor: 1 at each ridge, less in between. A flat
 * facet reflects one spot of the room and looks like grey card. A curved one sweeps
 * across the room, and that sweep of light into dark is what reads as chrome.
 */
function hollow(count: number, u: number, amount: number) {
  const f = (((u * count) % 1) + 1) % 1;
  return 1 - amount * 4 * f * (1 - f);
}

/** A four-sided thorn, widest at y = 0, with sides that curve in toward each tip. */
function blade(up: number, down: number, width: number, thickness: number) {
  return surface(
    (u, v, out) => {
      const y = -down + (up + down) * v;
      const taper = Math.max(1 - (y > 0 ? y / up : -y / down), 0) ** 1.45 * hollow(4, u, 0.24);
      return out.set(
        around([1, 0, -1, 0], u) * width * taper,
        y,
        around([0, 1, 0, -1], u) * thickness * taper,
      );
    },
    facets(4),
    // Extra rings where the two halves meet, to keep that edge sharp too.
    [...smooth(8).map((t) => (t * down * 0.96) / (up + down)), ...smooth(12).map((t) => (down + up * (0.03 + 0.97 * t)) / (up + down))],
  );
}

/** A four-pointed star with a ridge down each arm and a raised centre, front and back. */
function star(up: number, down: number, side: number, thickness: number) {
  const waist = Math.min(up, down, side) * 0.3;
  return surface(
    (u, v, out) => {
      const front = 1 - 2 * v; // 1 at the front centre, 0 at the outline, -1 at the back
      const reach = (1 - Math.abs(front)) * hollow(8, u, 0.09);
      return out.set(
        around([0, waist, side, waist, 0, -waist, -side, -waist], u) * reach,
        around([up, waist, 0, -waist, -down, -waist, 0, waist], u) * reach,
        Math.sign(front) * thickness * Math.abs(front) ** 1.5,
      );
    },
    facets(8),
    [0, 0.06, 0.14, 0.24, 0.34, 0.43, 0.49, 0.51, 0.57, 0.66, 0.76, 0.86, 0.94, 1],
  );
}

/** A point on the crown's cylinder: `turn` radians round from the front. */
const onBand = (turn: number, y: number, radius = RADIUS) =>
  new Vector3(Math.sin(turn) * radius, y, Math.cos(turn) * radius);

/** Moves a part from the origin out to the band, tipping it outward by `lean`. */
const mount = (turn: number, y: number, lean = 0, radius = RADIUS) =>
  new Matrix4()
    .makeRotationY(turn)
    .multiply(new Matrix4().makeTranslation(0, y, radius))
    .multiply(new Matrix4().makeRotationX(lean));

function wire(points: Vector3[], thickness: number, segments: number, closed = false) {
  return new TubeGeometry(new CatmullRomCurve3(points, closed), segments, thickness, 6, closed);
}

/** Height and outward lean of each spike. The front and back ones are stars. */
function spike(i: number) {
  if (i === 0) return { up: 0.6, lean: 0.1, radius: RADIUS + 0.03, y: 0.03 };
  if (i === SPIKES / 2) return { up: 0.48, lean: 0.1, radius: RADIUS + 0.02, y: 0.02 };
  return { up: i % 2 === 0 ? 0.44 : 0.3, lean: 0.16, radius: RADIUS, y: 0 };
}

/** Just below the tip of every spike, where it is still thick enough to see: the glints go here. */
export function tipGeometry(): BufferGeometry {
  const tips = Array.from({ length: SPIKES }, (_, i) => {
    const { up, lean, radius, y } = spike(i);
    return new Vector3(0, up * 0.93, 0).applyMatrix4(mount(i * STEP, y, lean, radius));
  });
  return new BufferGeometry().setFromPoints(tips);
}

/** `detail` is 1 on laptops and about 0.5 on phones. */
export function crownGeometry(detail: number): BufferGeometry {
  const parts: BufferGeometry[] = [];
  const add = (part: BufferGeometry, place?: Matrix4) => {
    part.deleteAttribute("uv");
    if (place) part.applyMatrix4(place);
    parts.push(part);
  };
  const count = (n: number) => Math.max(6, Math.round(n * detail));

  // The band: two rails that part between spikes and cross behind each one.
  for (const sign of [1, -1]) {
    const rail = Array.from({ length: SPIKES * 8 }, (_, i) => {
      const turn = (i / 8) * STEP;
      return onBand(turn, sign * 0.045 * Math.sin((i / 8) * Math.PI), RADIUS - 0.012);
    });
    add(wire(rail, 0.019, count(288), true));
  }

  // The spikes, tall and short by turns, with a star at the front and the back.
  for (let i = 0; i < SPIKES; i++) {
    const turn = i * STEP;
    const { up, lean, radius, y } = spike(i);
    const place = mount(turn, y, lean, radius);
    if (i === 0) add(star(up, 0.38, 0.27, 0.11), place);
    else if (i === SPIKES / 2) add(star(up, 0.26, 0.2, 0.09), place);
    else if (i % 2 === 0) add(blade(up, 0.16, 0.088, 0.07), place);
    else add(blade(up, 0.11, 0.068, 0.055), place);
    // A small thorn lying along the band, pointing both ways out of each gap.
    add(
      blade(0.11, 0.11, 0.034, 0.034),
      mount(turn + STEP / 2, 0, 0, RADIUS - 0.012).multiply(new Matrix4().makeRotationZ(Math.PI / 2)),
    );
  }

  // Loose wires, sagging from spike to spike. 4t(1 - t) is a parabola: 0 at both ends, 1 midway.
  const swag = (from: number, to: number, sag: number) =>
    add(
      wire(
        Array.from({ length: 9 }, (_, i) => {
          const t = i / 8;
          return onBand((from + (to - from) * t) * STEP, -0.03 - sag * 4 * t * (1 - t), RADIUS + 0.02);
        }),
        0.0075,
        count(36),
      ),
    );
  for (let i = 0; i < SPIKES; i += 2) swag(i, i + 2, 0.13);
  for (const [from, to] of [[-3, 0], [0, 3], [4, 8]] as const) swag(from, to, 0.24);

  // Chains: each link is a stretched ring, turned a quarter from the one above.
  const chain = (turn: number, top: number, links: number, end: "blade" | "star", radius = RADIUS) => {
    const PITCH = 0.047;
    for (let i = 0; i < links; i++) {
      add(
        new TorusGeometry(0.0175, 0.0062, count(6), count(14)).scale(1, 1.75, 1),
        mount(turn, top - i * PITCH, 0, radius).multiply(new Matrix4().makeRotationY((i % 2) * (Math.PI / 2) + 0.5)),
      );
    }
    const y = top - links * PITCH;
    if (end === "blade") add(blade(0.075, 0.18, 0.044, 0.038), mount(turn, y - 0.05, 0, radius));
    else add(star(0.08, 0.14, 0.065, 0.034), mount(turn, y - 0.055, 0, radius));
  };
  chain(0, -0.36, 2, "blade", RADIUS);
  for (const side of [1, -1]) {
    chain(side * STEP * 1.5, -0.03, 4, "star");
    chain(side * STEP * 3, -0.13, 8, "blade");
    chain(side * STEP * 4.5, -0.03, 5, "star");
  }

  const crown = mergeGeometries(parts);
  for (const part of parts) part.dispose();
  return crown;
}
