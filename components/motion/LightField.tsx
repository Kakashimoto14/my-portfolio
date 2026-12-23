"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "./useMotion";

const vertex = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

/* Folded noise mapped to a ramp from black iron through cold steel to molten orange. */
const fragment = `
precision highp float;
uniform vec2 size; uniform vec2 pointer; uniform float time; uniform float press;
float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+7.1;a*=.5;}return v;}
vec3 ramp(float t){
 vec3 c=mix(vec3(.09,.10,.12),vec3(.30,.34,.39),smoothstep(.0,.34,t));
 c=mix(c,vec3(.66,.71,.77),smoothstep(.32,.58,t));
 c=mix(c,vec3(1.,.36,.05),smoothstep(.60,.74,t));
 return mix(c,vec3(1.,.80,.42),smoothstep(.80,1.,t));}
/* Picked so the page opens on mostly steel, with the heat at both ends of the word, on narrow screens too. */
const vec2 start=vec2(40.2,22.1);
void main(){
 vec2 uv=gl_FragCoord.xy/size; float ratio=size.x/size.y;
 vec2 p=vec2(uv.x*max(ratio,1.7),uv.y)*1.35+start; float t=time*.09;
 vec2 q=vec2(fbm(p+vec2(t,-t*.6)),fbm(p+vec2(5.2-t*.7,1.3+t)));
 float f=fbm(p+2.6*q+vec2(t*.5,0.));
 float fold=1.-abs(2.*fract(f*1.7+q.x*.6)-1.);
 float d=distance(vec2(uv.x*ratio,uv.y),vec2(pointer.x*ratio,pointer.y));
 float glow=exp(-d*d*9.)*(.34+press*.3);
 float v=clamp(f*.62+pow(fold,3.)*.42+glow-.06,0.,1.);
 gl_FragColor=vec4(ramp(v),1.);
}`;

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

/** False when the driver draws a flat field, which would hide the CSS version behind it. */
function hasDetail(gl: WebGLRenderingContext, width: number, height: number): boolean {
  const pixels = new Uint8Array(width * height * 4);
  gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  let low = 255;
  let high = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    const red = pixels[i] ?? 0;
    low = Math.min(low, red);
    high = Math.max(high, red);
  }
  return high - low > 60;
}

/**
 * Moving light, drawn small and scaled up because it has no fine detail.
 * Stops when off screen, in a hidden tab, or when motion is off. The CSS behind it is the fallback.
 */
export function LightField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const motion = useMotion();

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!canvas || !host || !gl) return;
    // The noise needs 32-bit floats. Many phones run "mediump" at 16 bits, where it collapses to zero.
    if (!gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)?.precision) return;

    const vs = compile(gl, gl.VERTEX_SHADER, vertex);
    const fs = compile(gl, gl.FRAGMENT_SHADER, fragment);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uSize = uniform("size");
    const uPointer = uniform("pointer");
    const uTime = uniform("time");
    const uPress = uniform("press");

    const target = { x: 0.7, y: 0.6, press: 0 };
    const now = { ...target };
    let frame = 0;
    let visible = true;
    let elapsed = 14;
    let last = 0;
    let checked = false;

    const draw = () => {
      gl.uniform2f(uSize, canvas.width, canvas.height);
      gl.uniform2f(uPointer, now.x, now.y);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uPress, now.press);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!checked) {
        checked = true;
        canvas.style.opacity = hasDetail(gl, canvas.width, canvas.height) ? "1" : "0";
      }
    };
    const tick = (time: number) => {
      elapsed += Math.min(0.05, last ? (time - last) / 1000 : 0);
      last = time;
      now.x += (target.x - now.x) * 0.06;
      now.y += (target.y - now.y) * 0.06;
      now.press += (target.press - now.press) * 0.08;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (motion && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      const scale = Math.min(1, 420 / Math.max(width, height));
      canvas.width = Math.max(2, Math.round(width * scale));
      canvas.height = Math.max(2, Math.round(height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    });
    resize.observe(host);

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      update();
    });
    seen.observe(host);

    const section = host.closest("section") ?? host;
    const onMove = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      target.x = (event.clientX - box.left) / box.width;
      target.y = 1 - (event.clientY - box.top) / box.height;
    };
    const onDown = () => (target.press = 1);
    const onUp = () => (target.press = 0);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    document.addEventListener("visibilitychange", update);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.removeEventListener("visibilitychange", update);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [motion]);

  return <canvas ref={ref} aria-hidden="true" className="light-canvas" />;
}
