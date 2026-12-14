"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const vertexShader = `attribute vec2 position; varying vec2 vUv; void main(){vUv=position*.5+.5;gl_Position=vec4(position,0.,1.);}`;
const fragmentShader = `
precision highp float; varying vec2 vUv; uniform vec2 u_resolution; uniform float u_time; uniform float u_grain; uniform vec3 u_colors[3];
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;} vec2 mod289(vec2 x){return x-floor(x*(1./289.))*289.;} vec3 permute(vec3 x){return mod289(((x*34.)+1.)*x);}
float snoise(vec2 v){const vec4 C=vec4(.2113248654,.3660254038,-.5773502692,.0243902439);vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod289(i);vec3 p=permute(permute(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;m*=1.792842914-.853734721*(a0*a0+h*h);vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}
void main(){vec2 uv=vUv;float ratio=u_resolution.x/max(u_resolution.y,1.);vec2 p=uv*vec2(ratio,1.);float t=u_time*.2;float n1=snoise(p*.55+t);float n2=snoise(p*.95-t*.45+n1);float light=pow(abs(n2),2.5)*.48;vec3 col=vec3(.004,.003,.009);col+=u_colors[0]*smoothstep(.08,1.,n1)*.34;col+=u_colors[1]*light;col+=u_colors[2]*smoothstep(.3,.95,-n2)*.16;float grain=fract(sin(dot(uv,vec2(12.9898,78.233)))*43758.5453+u_time);col+=(grain-.5)*u_grain*.15;col*=smoothstep(.96,.18,length(uv-vec2(.58,.48)));gl_FragColor=vec4(col,1.);}`;

type AuralisProps = { className?: string; colors?: [string, string, string]; speed?: number; grain?: number };
const hexToRgb = (hex: string) => { const value = hex.replace("#", ""); return [0, 2, 4].map((index) => Number.parseInt(value.slice(index, index + 2), 16) / 255); };

const defaultColors: [string, string, string] = ["#ef4444", "#7c3aed", "#b91c1c"];

export function Auralis({ className, colors = defaultColors, speed = 0.32, grain = 0.38 }: AuralisProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
    if (!gl) return;
    const makeShader = (type: number, source: string) => {
      const shader = gl.createShader(type); if (!shader) return null;
      gl.shaderSource(shader, source); gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { gl.deleteShader(shader); return null; }
      return shader;
    };
    const vertex = makeShader(gl.VERTEX_SHADER, vertexShader);
    const fragment = makeShader(gl.FRAGMENT_SHADER, fragmentShader);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return;
    gl.attachShader(program, vertex); gl.attachShader(program, fragment); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position"); gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const resolution = gl.getUniformLocation(program, "u_resolution");
    const time = gl.getUniformLocation(program, "u_time");
    const grainLocation = gl.getUniformLocation(program, "u_grain");
    const colorLocation = gl.getUniformLocation(program, "u_colors");
    const colorValues = new Float32Array(colors.flatMap(hexToRgb));
    const resize = () => { const dpr = Math.min(window.devicePixelRatio, 1.5); canvas.width = Math.max(1, Math.round(container.clientWidth * dpr)); canvas.height = Math.max(1, Math.round(container.clientHeight * dpr)); gl.viewport(0, 0, canvas.width, canvas.height); };
    const observer = new ResizeObserver(resize); observer.observe(container); resize();
    let frame = 0;
    const render = (timestamp: number) => { gl.uniform2f(resolution, canvas.width, canvas.height); gl.uniform1f(time, timestamp * .001 * speed); gl.uniform1f(grainLocation, grain); gl.uniform3fv(colorLocation, colorValues); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); frame = window.requestAnimationFrame(render); };
    let visible = false;
    const update = () => {
      window.cancelAnimationFrame(frame);
      setReady(!reducedMotion.matches);
      if (visible && !reducedMotion.matches) frame = window.requestAnimationFrame(render);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    visibility.observe(container);
    reducedMotion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      visibility.disconnect();
      reducedMotion.removeEventListener("change", update);
      window.cancelAnimationFrame(frame);
      gl.deleteBuffer(buffer);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      gl.deleteProgram(program);
    };
  }, [colors, grain, speed]);

  return <div ref={containerRef} className={cn("auralis-fallback", className)} aria-hidden="true"><canvas ref={canvasRef} className={cn("absolute inset-0 size-full transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")} /></div>;
}
