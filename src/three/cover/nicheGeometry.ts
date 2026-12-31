import { BufferGeometry, Float32BufferAttribute } from "three";

/** Points round a rounded rectangle, with each one's outward direction. */
function outline(half: number, radius: number, perCorner: number) {
  const points: { x: number; y: number; nx: number; ny: number }[] = [];
  for (let corner = 0; corner < 4; corner++) {
    const cx = (corner === 0 || corner === 3 ? 1 : -1) * (half - radius);
    const cy = (corner < 2 ? 1 : -1) * (half - radius);
    for (let i = 0; i <= perCorner; i++) {
      const angle = ((corner + i / perCorner) * Math.PI) / 2;
      const nx = Math.cos(angle);
      const ny = Math.sin(angle);
      points.push({ x: cx + nx * radius, y: cy + ny * radius, nx, ny });
    }
  }
  return points;
}

/**
 * The alcove: a square opening with rounded corners, straight walls going back,
 * and a curved fillet into the rear wall so light rolls round the edge.
 */
export function nicheGeometry({ half = 1, radius = 0.26, depth = 1.5, fillet = 0.2, segments = 12 } = {}) {
  const position: number[] = [];
  const normal: number[] = [];
  const index: number[] = [];
  // Each ring: how far it is inset, its depth, and how much its normal faces us.
  const rings = [
    { inset: 0, z: 0.8, face: 0 }, // starts in front so camera drift never shows a gap
    ...Array.from({ length: 9 }, (_, i) => {
      const a = (i / 8) * (Math.PI / 2);
      return {
        inset: fillet * (1 - Math.cos(a)),
        z: -(depth - fillet) - fillet * Math.sin(a),
        face: Math.sin(a),
      };
    }),
  ];
  let count = 0;
  for (const { inset, z, face } of rings) {
    const points = outline(half - inset, radius - inset, segments);
    count = points.length;
    const side = Math.sqrt(1 - face * face);
    for (const { x, y, nx, ny } of points) {
      position.push(x, y, z);
      normal.push(-nx * side, -ny * side, face);
    }
  }
  for (let ring = 0; ring < rings.length - 1; ring++) {
    for (let i = 0; i < count; i++) {
      const next = (i + 1) % count;
      const a = ring * count + i;
      const b = ring * count + next;
      index.push(a, b, a + count, b, b + count, a + count);
    }
  }
  // Rear wall: a fan from the centre to the last ring.
  const centre = position.length / 3;
  position.push(0, 0, -depth);
  normal.push(0, 0, 1);
  const last = (rings.length - 1) * count;
  for (let i = 0; i < count; i++) index.push(centre, last + i, last + ((i + 1) % count));

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(position, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normal, 3));
  geometry.setIndex(index);
  return geometry;
}
