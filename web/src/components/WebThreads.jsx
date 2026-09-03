"use client";

import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle } from 'ogl';
import './WebThreads.css';

// Fanned thread field. A set of sinusoidal filaments pinch to a point and fan
// outward, drifting slowly. Written for a *light* background: every thread is
// composited over what is behind it with straight alpha (an "over" blend) rather
// than added to it, so brand blue and yellow stay themselves on white instead of
// blowing out to nothing the way an additive glow shader would.
//
// Sizes that need to survive a resize (thickness, glow, spread) are expressed in
// normalised height units, so the field looks identical at any canvas size or DPR.

const hexToRgb = hex => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return [0, 0, 0];
  return [parseInt(result[1], 16) / 255, parseInt(result[2], 16) / 255, parseInt(result[3], 16) / 255];
};

const FAN_MODES = { none: 0, center: 1, left: 2, right: 3 };

// `speed` reads as "drift", not radians per second — this maps 1.0 onto roughly
// one wave crest per second so the prop stays in a friendly 0-1 range.
const TAU_SCALE = 6.28318530718;

const vertex = `#version 300 es
precision highp float;
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragment = `#version 300 es
precision highp float;

uniform vec2  uResolution;
uniform float uTime;
uniform vec3  uColor1;
uniform vec3  uColor2;
uniform vec3  uColor3;
uniform vec3  uColorWeights;
uniform float uThreadCount;
uniform float uFrequency;
uniform float uSpread;
uniform float uTaper;
uniform float uPosition;
uniform float uFanMode;
uniform float uGlow;
uniform float uFalloff;
uniform float uThickness;
uniform float uBrightness;
uniform float uOpacity;
uniform float uMirror;
uniform float uShimmer;
uniform float uGrain;
uniform float uGrainIntensity;
uniform vec2  uMouse;
uniform float uMouseStrength;

out vec4 fragColor;

const int MAX_THREADS = 24;
const float TAU = 6.28318530718;

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

// A fixed 7-slot pattern rather than a hash. Over the handful of threads this
// actually draws, a hash skews badly — nine samples of a 50/28/22 split came out
// almost all accent, which read as grey mesh instead of brand colour. The
// pattern guarantees 4/7 primary, 2/7 secondary, 1/7 accent at any thread count.
//
// Returns the colour in .rgb and its coverage weight in .a. A dark accent needs
// far less coverage than a saturated one to carry the same visual weight on a
// light page: at parity it stops reading as a colour and starts reading as a
// drop shadow of whichever thread runs beside it.
//
// The accent slot is deliberately not the middle thread (m == 3). Dead centre it
// is flanked by two primaries and reads as their shadow no matter how light it is.
vec4 threadPaint(float fi) {
  float m = mod(fi, 7.0);
  if (m < 0.5) return vec4(uColor1, uColorWeights.x);
  if (m < 1.5) return vec4(uColor2, uColorWeights.y);
  if (m < 2.5) return vec4(uColor3, uColorWeights.z);
  if (m < 3.5) return vec4(uColor1, uColorWeights.x);
  if (m < 4.5) return vec4(uColor2, uColorWeights.y);
  if (m < 5.5) return vec4(uColor1, uColorWeights.x);
  return vec4(uColor1, uColorWeights.x);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;

  // Where the fan pinches on x, and how far the farthest edge sits from it.
  float pinch = uFanMode > 2.5 ? 1.0 : (uFanMode > 1.5 ? 0.0 : 0.5);
  float reach = max(pinch, 1.0 - pinch);
  float fx = uFanMode < 0.5
    ? 1.0
    : clamp(abs(uv.x - pinch) / max(reach, 1e-4), 0.0, 1.0);

  // Mirrored fans drive the wave from the distance to the pinch, so the two
  // sides are exact reflections; unmirrored ones use raw x and drift apart.
  float wx = uMirror > 0.5 ? fx * reach : uv.x;

  // taper pulls every thread onto the same point at the pinch; both the fan
  // offset and the wobble scale by it, so nothing frays at the origin.
  float env = pow(fx, max(uTaper, 0.001));
  float lengthFade = pow(1.0 - fx, uFalloff * 1.6);

  float mouseLift = (uMouse.y - 0.5) * uMouseStrength * env;

  vec3 acc = vec3(0.0);
  float accA = 0.0;

  for (int i = 0; i < MAX_THREADS; i++) {
    if (float(i) >= uThreadCount) break;
    float fi = float(i);

    float slot = uThreadCount > 1.0 ? (fi / (uThreadCount - 1.0)) * 2.0 - 1.0 : 0.0;
    float phase = hash11(fi + 3.1) * TAU;
    float rate = 0.6 + hash11(fi + 9.4) * 0.8;

    float wave = sin(wx * uFrequency * TAU + uTime * rate + phase);
    float y = uPosition
      + slot * uSpread * env
      + wave * uSpread * 0.55 * env
      + mouseLift * slot;

    float d = abs(uv.y - y);

    // Hairline core plus an exponential halo. Both are in normalised height
    // units, so a resize never changes the apparent line weight.
    float hw = uThickness * 0.0016;
    float core = 1.0 - smoothstep(hw, hw * 2.2, d);
    float halo = uGlow > 0.0 ? exp(-d / max(uGlow, 1e-4)) * 0.55 : 0.0;

    float shim = uShimmer > 0.5
      ? 0.65 + 0.45 * sin(wx * 9.0 - uTime * 1.7 + phase)
      : 1.0;

    vec4 paint = threadPaint(fi);
    float a = clamp((core + halo) * lengthFade * uBrightness * shim * paint.a, 0.0, 1.0);

    // Straight-alpha "over", accumulated premultiplied and un-premultiplied at
    // the end. Addition would wash brand colour out against a white page.
    acc = paint.rgb * a + acc * (1.0 - a);
    accA = a + accA * (1.0 - a);
  }

  // Colour has to be recovered from the *unmodulated* alpha, so the edge fade
  // and grain below only ever change coverage, never hue.
  vec3 straight = acc / max(accA, 1e-4);

  float edge =
      smoothstep(0.0, 0.06, uv.x) * smoothstep(1.0, 0.94, uv.x)
    * smoothstep(0.0, 0.10, uv.y) * smoothstep(1.0, 0.90, uv.y);
  float outA = accA * edge;

  // Grain is scaled by coverage so it only ever textures the threads. Applied
  // to the whole frame it would show up as dirt on the white page behind.
  if (uGrain > 0.5) {
    float g = hash21(floor(gl_FragCoord.xy)) - 0.5;
    outA = clamp(outA + g * uGrainIntensity * outA * 2.0, 0.0, 1.0);
  }

  outA *= uOpacity;
  if (outA <= 0.0) {
    fragColor = vec4(0.0);
    return;
  }
  fragColor = vec4(straight, outA);
}
`;

export const WebThreads = ({
  color1 = '#1B46F4',
  color2 = '#FACC15',
  color3 = '#0A090B',
  /** Per-colour coverage weight [color1, color2, color3]. See threadPaint. */
  colorWeights = [1, 1, 1],
  speed = 0.2,
  threadCount = 6,
  frequency = 5,
  spread = 0.18,
  taper = 1,
  position = 0.5,
  fanMode = 'center',
  glow = 0.02,
  falloff = 0.6,
  thickness = 1.1,
  brightness = 0.6,
  opacity = 1,
  mirror = false,
  shimmer = false,
  grain = false,
  grainIntensity = 0.05,
  mouseInteraction = false,
  mouseStrength = 0.3,
  renderScale = 1,
  maxDpr = 2,
  targetFps = 60,
  className = '',
}) => {
  const containerRef = useRef(null);
  const mouse = useRef({ x: 0.5, y: 0.5 });
  const pendingMouse = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const containerEl = containerRef.current;
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new Renderer({
        webgl: 2,
        alpha: true,
        antialias: false,
        premultipliedAlpha: false,
        dpr: Math.min(window.devicePixelRatio || 1, maxDpr),
      });
    } catch {
      return;
    }
    const gl = renderer.gl;
    if (!gl) return;
    gl.clearColor(0, 0, 0, 0);

    const canvas = gl.canvas;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    containerEl.appendChild(canvas);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex,
      fragment,
      // Threads are drawn over the page, so blending has to be on and depth off.
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uResolution: { value: new Float32Array([1, 1]) },
        uTime: { value: 0 },
        uColor1: { value: new Float32Array(hexToRgb(color1)) },
        uColor2: { value: new Float32Array(hexToRgb(color2)) },
        uColor3: { value: new Float32Array(hexToRgb(color3)) },
        uColorWeights: { value: new Float32Array(colorWeights) },
        uThreadCount: { value: Math.max(1, Math.min(24, Math.round(threadCount))) },
        uFrequency: { value: frequency },
        uSpread: { value: spread },
        uTaper: { value: taper },
        uPosition: { value: position },
        uFanMode: { value: FAN_MODES[fanMode] ?? FAN_MODES.center },
        uGlow: { value: glow },
        uFalloff: { value: falloff },
        uThickness: { value: thickness },
        uBrightness: { value: brightness },
        uOpacity: { value: opacity },
        uMirror: { value: mirror ? 1 : 0 },
        uShimmer: { value: shimmer ? 1 : 0 },
        uGrain: { value: grain ? 1 : 0 },
        uGrainIntensity: { value: grainIntensity },
        uMouse: { value: new Float32Array([0.5, 0.5]) },
        uMouseStrength: { value: mouseInteraction ? mouseStrength : 0 },
      },
    });
    const mesh = new Mesh(gl, { geometry, program });

    const handleMouseMove = event => {
      const rect = containerEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pendingMouse.current = {
        x: (event.clientX - rect.left) / rect.width,
        // Shader space is y-up; pointer space is y-down.
        y: 1 - (event.clientY - rect.top) / rect.height,
      };
    };
    // Bound to the window, not the container: as a background layer this sits
    // behind the page content under `pointer-events: none`, so container-level
    // pointer events would never fire.
    if (mouseInteraction) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    let resizePending = false;
    const setSize = () => {
      const rect = containerEl.getBoundingClientRect();
      renderer.setSize(
        Math.max(1, Math.floor(rect.width * renderScale)),
        Math.max(1, Math.floor(rect.height * renderScale))
      );
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      const res = program.uniforms.uResolution.value;
      res[0] = gl.drawingBufferWidth;
      res[1] = gl.drawingBufferHeight;
    };
    const ro = new ResizeObserver(() => {
      if (resizePending) return;
      resizePending = true;
      requestAnimationFrame(() => {
        resizePending = false;
        setSize();
        if (prefersReducedMotion) renderer.render({ scene: mesh });
      });
    });
    ro.observe(containerEl);
    setSize();

    let raf = 0;
    let contextLost = false;
    let isVisible = true;
    let tabVisible = document.visibilityState !== 'hidden';
    const t0 = performance.now();
    const frameInterval = 1000 / targetFps;
    let lastFrameTime = 0;

    const loop = t => {
      if (contextLost || !isVisible || !tabVisible) return;
      if (t - lastFrameTime < frameInterval) {
        raf = requestAnimationFrame(loop);
        return;
      }
      lastFrameTime = t;

      if (pendingMouse.current) {
        mouse.current = pendingMouse.current;
        pendingMouse.current = null;
      }
      // Eased toward the pointer so a fast flick bends the fan instead of
      // snapping it.
      const m = program.uniforms.uMouse.value;
      m[0] += (mouse.current.x - m[0]) * 0.06;
      m[1] += (mouse.current.y - m[1]) * 0.06;

      program.uniforms.uTime.value = (t - t0) * 0.001 * speed * TAU_SCALE;
      renderer.render({ scene: mesh });
      raf = requestAnimationFrame(loop);
    };

    const handleContextLost = event => {
      event.preventDefault();
      contextLost = true;
      cancelAnimationFrame(raf);
    };
    const handleContextRestored = () => {
      contextLost = false;
      if (isVisible && tabVisible && !prefersReducedMotion) raf = requestAnimationFrame(loop);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    const io = new IntersectionObserver(
      ([entry]) => {
        const wasVisible = isVisible;
        isVisible = entry.isIntersecting;
        if (isVisible && !wasVisible && !contextLost && tabVisible && !prefersReducedMotion) {
          cancelAnimationFrame(raf);
          lastFrameTime = 0;
          raf = requestAnimationFrame(loop);
        }
      },
      { threshold: 0 }
    );
    io.observe(containerEl);

    const handleVisibilityChange = () => {
      tabVisible = document.visibilityState !== 'hidden';
      if (tabVisible && isVisible && !contextLost && !prefersReducedMotion) {
        cancelAnimationFrame(raf);
        lastFrameTime = 0;
        raf = requestAnimationFrame(loop);
      } else {
        cancelAnimationFrame(raf);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Reduced motion still gets the artwork, just frozen on frame zero.
    if (prefersReducedMotion) renderer.render({ scene: mesh });
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      if (mouseInteraction) window.removeEventListener('mousemove', handleMouseMove);
      try {
        containerEl.removeChild(canvas);
      } catch {}
    };
  }, [
    color1,
    color2,
    color3,
    colorWeights,
    speed,
    threadCount,
    frequency,
    spread,
    taper,
    position,
    fanMode,
    glow,
    falloff,
    thickness,
    brightness,
    opacity,
    mirror,
    shimmer,
    grain,
    grainIntensity,
    mouseInteraction,
    mouseStrength,
    renderScale,
    maxDpr,
    targetFps,
  ]);

  return <div ref={containerRef} className={`web-threads-container ${className}`.trim()} />;
};

export default WebThreads;
