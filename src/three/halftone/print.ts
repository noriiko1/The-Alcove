import fragmentSource from "./halftone.frag.glsl?raw";
import vertexSource from "./halftone.vert.glsl?raw";

const DURATION = 700;
const DOT = 8; // CSS pixels between dots

export type Print = {
  /** Develops the print into the picture, then calls back. */
  play: (onDone: () => void) => void;
  dispose: () => void;
};

/**
 * Lays a canvas over `image` showing it as a halftone print. Plain WebGL rather than
 * Three.js: this is one flat picture, and a couple of KB is a better price for it than Three.js at about 245 KB.
 * Throws if the browser cannot do it, and the caller shows the ordinary image.
 */
export async function makePrint(image: HTMLImageElement, onLost: () => void): Promise<Print> {
  const phone = window.matchMedia("(pointer: coarse), (max-width: 767px)").matches;
  const ratio = Math.min(window.devicePixelRatio, phone ? 1.5 : 2);
  const width = Math.round(image.clientWidth * ratio);
  const height = Math.round(image.clientHeight * ratio);

  // Shrinks and decodes off the main thread, so a large screenshot cannot cause a stutter.
  const bitmap = await createImageBitmap(image, {
    resizeWidth: Math.min(width, image.naturalWidth),
    resizeQuality: "high",
  });

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
  if (!gl) throw new Error("WebGL 2 is not available");

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("The graphics context was lost");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader); // freed together with the program
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? "The halftone shader did not link");
  }
  gl.useProgram(program);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const stretch = bitmap.width / bitmap.height / (width / height);
  bitmap.close();

  const at = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform2f(at("uSize"), width, height);
  gl.uniform2f(at("uFit"), Math.min(1 / stretch, 1), Math.min(stretch, 1));
  gl.uniform1f(at("uCell"), DOT * ratio);
  const progress = at("uProgress");

  const draw = (value: number) => {
    gl.uniform1f(progress, value);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  let frame = 0;
  const dispose = () => {
    cancelAnimationFrame(frame);
    canvas.removeEventListener("webglcontextlost", onLost);
    canvas.remove();
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
    gl.getExtension("WEBGL_lose_context")?.loseContext(); // hand the context back now
  };
  canvas.addEventListener("webglcontextlost", onLost);

  draw(0);
  image.after(canvas);

  return {
    dispose,
    play(onDone) {
      let start = 0;
      const step = (now: number) => {
        start ||= now;
        const t = Math.min((now - start) / DURATION, 1);
        draw(t);
        if (t < 1) frame = requestAnimationFrame(step);
        else onDone();
      };
      frame = requestAnimationFrame(step);
    },
  };
}
