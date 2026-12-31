// noise.glsl and crown.glsl (which defines deform) are pasted in above this.
out vec3 vWorld;
out vec3 vNormal;

void main() {
  // Moving vertices invalidates the normals that came with the mesh, and chrome is
  // nothing but normals, so work out new ones. Take two tiny steps across the
  // original surface, move those neighbours with the same function, and see which
  // way the little triangle now faces.
  vec3 helper = abs(normal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 tangent = normalize(cross(helper, normal));
  vec3 bitangent = cross(normal, tangent);
  const float STEP = 0.004;

  vec3 here = deform(position);
  vec3 alongT = deform(position + tangent * STEP) - here;
  vec3 alongB = deform(position + bitangent * STEP) - here;
  vec3 bent = normalize(cross(alongT, alongB));

  vec4 world = modelMatrix * vec4(here, 1.0);
  vWorld = world.xyz;
  vNormal = mat3(modelMatrix) * bent; // safe: the model is only rotated and evenly scaled
  gl_Position = projectionMatrix * viewMatrix * world;
}
