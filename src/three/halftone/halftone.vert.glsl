#version 300 es
// One triangle big enough to cover the whole canvas. Its corners come from the vertex
// number alone (0, 1, 2), so no vertex data has to be sent to the GPU.
out vec2 vUv;
void main() {
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); // (0,0) (2,0) (0,2)
  vUv = vec2(corner.x, 1.0 - corner.y); // images start at the top, WebGL at the bottom
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}
