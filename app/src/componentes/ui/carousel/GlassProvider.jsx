"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import gsap from "gsap";

const VERTEX = `#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uView;
uniform float uRatio;
uniform float uFocal;
uniform vec3 uCenter;
uniform mat3 uInverse;
uniform float uScale;
uniform float uBound;
uniform float uIor;
uniform float uDispersion;
uniform float uReflection;
uniform vec3 uTint;
uniform float uTintAmount;
uniform float uPresence;
uniform sampler2D uText;
uniform float uTextOn;
uniform float uShowBgText;

out vec4 fragColor;

// Exact 3D extruded logo SDF with sharper cube-like facets
float map(vec3 w) {
  vec3 p = uInverse * (w - uCenter);
  vec2 xy = p.xy;
  float s = 0.78;

  // Slight tilt (~1.6 deg) matching the mark
  float ca = cos(0.028);
  float sa = sin(0.028);
  vec2 rxy = mat2(ca, -sa, sa, ca) * xy;

  // Base square
  vec2 b = abs(rxy) - vec2(s);
  float square = length(max(b, 0.0)) + min(max(b.x, b.y), 0.0);

  // Sharp rectangular cutouts: top-left & bottom-right
  vec2 tl = abs(rxy - vec2(-0.56, 0.56)) - vec2(0.46, 0.44);
  float cutTL = length(max(tl, 0.0)) + min(max(tl.x, tl.y), 0.0);

  vec2 br = abs(rxy - vec2(0.56, -0.56)) - vec2(0.46, 0.44);
  float cutBR = length(max(br, 0.0)) + min(max(br.x, br.y), 0.0);

  // Concave quarter-circle cutouts: top-right & bottom-left
  float cutTR = length(rxy - vec2(s, s)) - 0.46;
  float cutBL = length(rxy - vec2(-s, -s)) - 0.46;

  float d2 = square;
  d2 = max(d2, -cutTL);
  d2 = max(d2, -cutBR);
  d2 = max(d2, -cutTR);
  d2 = max(d2, -cutBL);

  // Sharper bevel so each face reflects in its own direction like a cube
  float bevel = 0.045;
  vec2 q = vec2(d2 + bevel, abs(p.z) - 0.28);
  return (length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - bevel) * uScale;
}

vec3 normalAt(vec3 w) {
  float e = 0.35;
  vec2 k = vec2(1.0, -1.0);
  return normalize(
    k.xyy * map(w + k.xyy * e) +
    k.yyx * map(w + k.yyx * e) +
    k.yxy * map(w + k.yxy * e) +
    k.xxx * map(w + k.xxx * e)
  );
}

vec4 sampleText(vec2 w) {
  if (uTextOn < 0.5) return vec4(0.0);
  vec2 uv = vec2(w.x, uView.y - w.y) / uView;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
  return texture(uText, uv);
}

// Mirror-wrapped sample so side faces always catch nearby text/colors cleanly
vec4 sampleTextMirror(vec2 w) {
  if (uTextOn < 0.5) return vec4(0.0);
  vec2 uv = vec2(w.x, uView.y - w.y) / uView;
  uv = abs(mod(uv - 1.0, 2.0) - 1.0);
  return texture(uText, uv);
}

// Crisp white studio light strips
float studioLight(vec3 d) {
  vec2 a = vec2(atan(d.x, d.z), d.y);
  float key = smoothstep(0.42, 0.10, abs(a.x + 0.55)) * smoothstep(0.32, 0.06, abs(a.y - 0.45));
  float strip = smoothstep(0.14, 0.03, abs(a.x - 0.90)) * smoothstep(0.85, 0.22, abs(a.y - 0.02));
  return clamp(key * 1.35 + strip * 1.15, 0.0, 1.0);
}

// Spectral rainbow palette for prismatic edge dispersion
vec3 rainbow(float t) {
  return 0.55 + 0.45 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
}

void main() {
  vec2 w = gl_FragCoord.xy / uRatio;
  vec3 ro = vec3(uView * 0.5, uFocal);
  vec3 rd = normalize(vec3(w, 0.0) - ro);
  float pixel = 1.0 / uRatio;
  float eps = 0.28 * pixel;

  vec4 bg = uShowBgText > 0.5 ? sampleText(w) : vec4(0.0);

  vec3 oc = ro - uCenter;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - uBound * uBound;
  float disc = b * b - c;

  if (disc <= 0.0 || uPresence <= 0.0) {
    fragColor = bg;
    return;
  }

  float sq = sqrt(disc);
  float t = max(-b - sq, 0.0);
  float tEnd = -b + sq;
  float closest = 1e5;
  float closestT = t;
  bool hit = false;

  for (int i = 0; i < 96; i++) {
    float d = map(ro + rd * t);
    if (d < closest) {
      closest = d;
      closestT = t;
    }
    if (d < eps) {
      hit = true;
      break;
    }
    t += d * 0.9;
    if (t > tEnd) break;
  }

  float cover = 1.0;
  if (!hit) {
    if (closest >= pixel * 1.2) {
      fragColor = bg;
      return;
    }
    cover = clamp(1.0 - closest / (pixel * 1.2), 0.0, 1.0);
    t = closestT;
  }

  vec3 p = ro + rd * t;
  vec3 n = normalAt(p);
  float cosi = clamp(-dot(rd, n), 0.0, 1.0);
  float edge = clamp(1.0 - cosi, 0.0, 1.0);
  float sideFacet = smoothstep(0.22, 0.72, edge);
  float razorRim = smoothstep(0.76, 0.99, edge);

  // 1. MULTI-DIRECTIONAL CUBE MIRROR REFLECTION
  vec3 rDir = reflect(rd, n);
  vec2 mirrorShift = rDir.xy * (uBound * 0.92);
  vec2 mDisp = n.xy * uDispersion * 12.0;

  vec4 mR = sampleTextMirror(w + mirrorShift - mDisp);
  vec4 mG = sampleTextMirror(w + mirrorShift);
  vec4 mB = sampleTextMirror(w + mirrorShift + mDisp);
  vec4 mirrored = vec4(mR.r, mG.g, mB.b, max(mR.a, max(mG.a, mB.a)));

  // 2. FRONT-FACE REFRACTION & MAGNIFYING ZOOM
  vec2 fromCenter = w - uCenter.xy;
  float lensZoom = (uIor - 1.0) * 0.36;
  vec2 refrOffset = -fromCenter * lensZoom + n.xy * (uIor - 1.0) * 40.0;
  vec2 uvDisp = n.xy * uDispersion * 15.0;

  vec4 tR = sampleText(w + refrOffset - uvDisp);
  vec4 tG = sampleText(w + refrOffset);
  vec4 tB = sampleText(w + refrOffset + uvDisp);
  vec4 refracted = vec4(tR.r, tG.g, tB.b, max(tR.a, max(tG.a, tB.a)));

  // 3. FRESNEL BLEND: clear zoom on front face, directional mirror on side walls
  float mirrorWeight = clamp((0.18 + sideFacet * 0.72) * uReflection, 0.0, 0.92);
  vec4 combinedText = mix(refracted, mirrored, mirrorWeight);

  // 4. PRISMATIC RAINBOW & CRISP EDGE GLINTS
  float spec = studioLight(rDir) * uReflection;
  vec3 prism = rainbow(atan(n.y, n.x) / 6.28318 + edge * 0.9 + uDispersion * 0.25);

  vec3 tintMix = mix(vec3(1.0), uTint, uTintAmount);
  vec3 edgeColor = mix(vec3(1.0), prism, clamp(uDispersion * 0.95, 0.0, 1.0)) * tintMix;

  float rimAlpha = clamp(razorRim * 0.85 + sideFacet * 0.30 + spec * 0.55, 0.0, 0.88);
  vec3 rimRgb = mix(edgeColor, vec3(1.0), spec * 0.65);

  vec4 outColor = vec4(
    rimRgb * rimAlpha + combinedText.rgb * (1.0 - rimAlpha),
    rimAlpha + combinedText.a * (1.0 - rimAlpha)
  );

  fragColor = mix(bg, outColor, cover * uPresence);
}`;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const parseColor = (value) => {
  const text = String(value || "").trim();
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
  if (hex) {
    const full = hex[1].length === 3 ? hex[1].replace(/./g, (d) => d + d) : hex[1];
    return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
  }
  return [1, 1, 1];
};

const compile = (gl, type, source) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
};

const quaternion = (x, y, z) => {
  const cx = Math.cos(x / 2), sx = Math.sin(x / 2);
  const cy = Math.cos(y / 2), sy = Math.sin(y / 2);
  const cz = Math.cos(z / 2), sz = Math.sin(z / 2);
  return [
    sx * cy * cz - cx * sy * sz,
    cx * sy * cz + sx * cy * sz,
    cx * cy * sz - sx * sy * cz,
    cx * cy * cz + sx * sy * sz,
  ];
};

const multiply = (a, b) => [
  a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
  a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
  a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2],
];

const toMatrix = ([x, y, z, w]) => [
  1 - 2 * (y * y + z * z), 2 * (x * y + z * w),     2 * (x * z - y * w),
  2 * (x * y - z * w),     1 - 2 * (x * x + z * z), 2 * (y * z + x * w),
  2 * (x * z + y * w),     2 * (y * z - x * w),     1 - 2 * (x * x + y * y),
];

const GlassLogoIcon = forwardRef(
  (
    {
      targetRef = null,
      text = "",
      textColor = "#000000",
      fontFamily,
      fontWeight = 900,
      fontSize,
      showBgText = false,
      liveCapture = true,
      captureInterval = 2,
      size = 260,
      color = "#ffffff",
      tint = 0,
      refraction = 1.25,
      dispersion = 0.85,
      reflection = 1.35,
      spin = 0.35,
      followCursor = true,
      followDuration = 0.5,
      followEase = "power3.out",
      maxDevicePixelRatio = 2,
      className = "",
      style,
    },
    ref
  ) => {
    const wrapperRef = useRef(null);
    const canvasRef = useRef(null);
    const posRef = useRef({ x: 0, y: 0, placed: false });
    const [generation, setGeneration] = useState(0);

    useImperativeHandle(ref, () => wrapperRef.current);

    const settingsRef = useRef({});
    settingsRef.current = {
      targetRef,
      text: String(text ?? ""),
      textColor,
      fontFamily,
      fontWeight,
      fontSize,
      showBgText,
      liveCapture,
      captureInterval: Math.max(1, captureInterval),
      size: Math.max(24, size),
      color: parseColor(color),
      tint: clamp(tint, 0, 1),
      ior: 1 + 0.5 * clamp(refraction, 0, 2),
      dispersion: clamp(dispersion, 0, 1),
      reflection: clamp(reflection, 0, 2),
      spin,
      maxRatio: clamp(maxDevicePixelRatio, 0.5, 3),
    };

    // GSAP smooth cursor tracking via x & y coordinates
    useEffect(() => {
      const el = wrapperRef.current;
      if (!followCursor || !el) return;

      const xTo = gsap.quickTo(posRef.current, "x", {
        duration: followDuration,
        ease: followEase,
      });
      const yTo = gsap.quickTo(posRef.current, "y", {
        duration: followDuration,
        ease: followEase,
      });

      const onPointerMove = (e) => {
        const rect = el.getBoundingClientRect();
        posRef.current.placed = true;
        xTo(e.clientX - rect.left);
        yTo(e.clientY - rect.top);
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      return () => {
        window.removeEventListener("pointermove", onPointerMove);
      };
    }, [followCursor, followDuration, followEase]);

    // WebGL2 render loop
    useEffect(() => {
      const wrapper = wrapperRef.current;
      const canvas = canvasRef.current;
      if (!wrapper || !canvas) return;

      const gl = canvas.getContext("webgl2", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
      });
      if (!gl) return;

      const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
      const program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error(gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(program));
        return;
      }

      const u = {};
      const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const info = gl.getActiveUniform(program, i);
        if (info) u[info.name] = gl.getUniformLocation(program, info.name);
      }

      const vao = gl.createVertexArray();
      const textTexture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, textTexture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));

      const textCanvas = document.createElement("canvas");
      const range = document.createRange();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      let width = 1;
      let height = 1;
      let ratio = 1;
      let textReady = false;
      let angle = 0;
      let frameCount = 0;
      let presence = reduced ? 1 : 0;
      let raf = 0;
      let last = performance.now();
      let visible = true;
      let lost = false;

      const drawTargetToCanvas = () => {
        const s = settingsRef.current;
        const target = s.targetRef?.current || (s.text.trim() ? null : wrapper.parentElement);

        if (textCanvas.width !== canvas.width || textCanvas.height !== canvas.height) {
          textCanvas.width = canvas.width;
          textCanvas.height = canvas.height;
        }

        const ctx = textCanvas.getContext("2d");
        ctx.clearRect(0, 0, textCanvas.width, textCanvas.height);

        if (target) {
          ctx.save();
          ctx.scale(ratio, ratio);

          const origin = wrapper.getBoundingClientRect();

          // 1. Paint solid colored backgrounds (e.g. your blue marquee strip)
          const boxes = target.querySelectorAll("*");
          boxes.forEach((el) => {
            if (el === wrapper || wrapper.contains(el)) return;
            const cs = getComputedStyle(el);
            const bg = cs.backgroundColor;
            if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
              const r = el.getBoundingClientRect();
              if (r.width > 0 && r.height > 0) {
                ctx.fillStyle = bg;
                ctx.fillRect(r.left - origin.left, r.top - origin.top, r.width, r.height);
              }
            }
          });

          // 2. Paint every visible text node at its exact screen position
          const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
          let node;
          while ((node = walker.nextNode())) {
            const parent = node.parentElement;
            if (!parent || parent === wrapper || wrapper.contains(parent)) continue;
            if (!node.textContent || !node.textContent.trim()) continue;

            const cs = getComputedStyle(parent);
            if (
              cs.visibility === "hidden" ||
              cs.display === "none" ||
              parseFloat(cs.opacity) === 0
            ) {
              continue;
            }

            const content =
              cs.textTransform === "uppercase"
                ? node.textContent.toUpperCase()
                : cs.textTransform === "lowercase"
                ? node.textContent.toLowerCase()
                : node.textContent;

            ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
            ctx.fillStyle = cs.color;
            ctx.textBaseline = "top";
            if ("letterSpacing" in ctx && cs.letterSpacing !== "normal") {
              ctx.letterSpacing = cs.letterSpacing;
            }

            range.selectNodeContents(node);
            const rect = range.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;

            ctx.fillText(content, rect.left - origin.left, rect.top - origin.top);
          }

          ctx.restore();
          textReady = true;
        } else if (s.text.trim()) {
          // Fallback: draw the text prop directly
          const computed = getComputedStyle(wrapper);
          const family = s.fontFamily || computed.fontFamily || "sans-serif";
          const lines = s.text.split("\n");
          const font = (px) => `${s.fontWeight} ${px}px ${family}`;
          let px = s.fontSize ? s.fontSize * ratio : textCanvas.height * 0.3;
          if (!s.fontSize) {
            ctx.font = font(100);
            const widest = Math.max(...lines.map((l) => ctx.measureText(l).width), 1);
            px = Math.min(
              (textCanvas.width * 0.84 * 100) / widest,
              (textCanvas.height * 0.6) / (lines.length * 1.02)
            );
          }
          ctx.font = font(px);
          ctx.fillStyle = s.textColor;
          ctx.textAlign = "center";
          ctx.textBaseline = "alphabetic";
          if ("letterSpacing" in ctx) ctx.letterSpacing = `${-0.04 * px}px`;
          const metrics = ctx.measureText("Hg");
          const ascent = metrics.actualBoundingBoxAscent || px * 0.72;
          const descent = metrics.actualBoundingBoxDescent || px * 0.2;
          const lineHeight = px * 1.02;
          const total = lineHeight * (lines.length - 1) + ascent + descent;
          let y = (textCanvas.height - total) / 2 + ascent;
          lines.forEach((line) => {
            ctx.fillText(line, textCanvas.width / 2, y);
            y += lineHeight;
          });
          textReady = true;
        } else {
          textReady = false;
        }

        gl.bindTexture(gl.TEXTURE_2D, textTexture);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textCanvas);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      };

      const resize = () => {
        const rect = wrapper.getBoundingClientRect();
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
        ratio = Math.min(window.devicePixelRatio || 1, settingsRef.current.maxRatio);
        const w = Math.max(1, Math.round(width * ratio));
        const h = Math.max(1, Math.round(height * ratio));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        if (!posRef.current.placed) {
          posRef.current.x = width * 0.5;
          posRef.current.y = height * 0.5;
        }
        drawTargetToCanvas();
      };

      const frame = (now) => {
        raf = 0;
        if (lost) return;
        const dt = clamp((now - last) / 1000, 0, 0.05);
        last = now;
        frameCount += 1;

        const s = settingsRef.current;
        if (s.liveCapture && frameCount % s.captureInterval === 0) {
          drawTargetToCanvas();
        }

        if (!reduced && s.spin) angle = (angle + dt * s.spin) % (Math.PI * 2);
        if (presence < 1) presence = Math.min(1, presence + dt / 0.45);

        const baseQ = quaternion(-0.18, 0.42, 0.0);
        const spinQ = quaternion(Math.sin(angle * 0.6) * 0.14, angle, 0.0);
        const r = toMatrix(multiply(spinQ, baseQ));

        const unit = (s.size * 0.5) / 1.08;
        const inv = new Float32Array([
          r[0] / unit, r[3] / unit, r[6] / unit,
          r[1] / unit, r[4] / unit, r[7] / unit,
          r[2] / unit, r[5] / unit, r[8] / unit,
        ]);

        const focal = Math.max(width, height) * 2.2;
        const bound = s.size * 0.58;
        const cx = posRef.current.x;
        const cy = height - posRef.current.y;

        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.useProgram(program);
        gl.bindVertexArray(vao);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textTexture);
        gl.uniform1i(u.uText, 0);
        gl.uniform1f(u.uTextOn, textReady ? 1 : 0);
        gl.uniform1f(u.uShowBgText, s.showBgText ? 1 : 0);

        gl.uniform2f(u.uView, width, height);
        gl.uniform1f(u.uRatio, ratio);
        gl.uniform1f(u.uFocal, focal);
        gl.uniform3f(u.uCenter, cx, cy, 0.0);
        gl.uniformMatrix3fv(u.uInverse, false, inv);
        gl.uniform1f(u.uScale, unit);
        gl.uniform1f(u.uBound, bound);
        gl.uniform1f(u.uIor, s.ior);
        gl.uniform1f(u.uDispersion, s.dispersion);
        gl.uniform1f(u.uReflection, s.reflection);
        gl.uniform3f(u.uTint, s.color[0], s.color[1], s.color[2]);
        gl.uniform1f(u.uTintAmount, s.tint);
        gl.uniform1f(u.uPresence, presence);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        if (visible) raf = requestAnimationFrame(frame);
      };

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(wrapper);

      const intersectionObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf && !lost) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }else if (!visible && raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
      });
      intersectionObserver.observe(wrapper);

      const onLost = (e) => {
        e.preventDefault();
        lost = true;
        cancelAnimationFrame(raf);
        raf = 0;
      };
      const onRestored = () => setGeneration((g) => g + 1);

      canvas.addEventListener("webglcontextlost", onLost);
      canvas.addEventListener("webglcontextrestored", onRestored);

      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          drawTargetToCanvas();
        });
      }

      resize();
      raf = requestAnimationFrame(frame);

      return () => {
        cancelAnimationFrame(raf);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        canvas.removeEventListener("webglcontextlost", onLost);
        canvas.removeEventListener("webglcontextrestored", onRestored);
        if (!gl.isContextLost()) {
          gl.deleteProgram(program);
          gl.deleteShader(vs);
          gl.deleteShader(fs);
          gl.deleteTexture(textTexture);
          gl.deleteVertexArray(vao);
        }
      };
    }, [generation]);

    return (
      <div
        ref={wrapperRef}
        className={`pointer-events-none absolute inset-0 z-[999] overflow-hidden ${className}`.trim()}
        style={style}
        aria-hidden="true"
      >
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>
    );
  }
);

GlassLogoIcon.displayName = "GlassLogoIcon";
export default GlassLogoIcon;