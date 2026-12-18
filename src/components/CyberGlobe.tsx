import { useEffect, useRef, useState } from "react";
import { Globe, ZoomIn, ZoomOut } from "lucide-react";
import { WORLD_POLYGONS } from "@/data/worldPolygons";
import { useLanguage } from "@/contexts/LanguageContext";

export interface GlobeHop {
  id: number;
  code: string;
  shortName: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
}

interface CyberGlobeProps {
  hops: GlobeHop[];
  activeHop: number;
  onSelectHop: (id: number) => void;
}

const DEG2RAD = Math.PI / 180;

function latLonToVec(lat: number, lon: number, radius = 1) {
  const phi = (90 - lat) * DEG2RAD;
  const theta = (lon + 180) * DEG2RAD;
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return { x, y, z };
}

function rotatePoint(
  p: { x: number; y: number; z: number },
  rotY: number,
  rotX: number
) {
  // Rotate around Y axis (longitude)
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  // Rotate around X axis (latitude tilt)
  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

function targetAnglesForLatLon(lat: number, lon: number) {
  // Align (lat, lon) to face the viewer (+z)
  const rotY = (lon + 90) * DEG2RAD;
  const rotX = lat * DEG2RAD * 0.85;
  return { rotY, rotX };
}

function shortestAngleDiff(from: number, to: number) {
  const diff = (to - from + Math.PI) % (Math.PI * 2);
  return diff < 0 ? diff + Math.PI : diff - Math.PI;
}

const CyberGlobe = ({ hops, activeHop, onSelectHop }: CyberGlobeProps) => {
  const { lang } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeHopRef = useRef<number>(activeHop);
  const hopsRef = useRef<GlobeHop[]>(hops);
  const radiusRef = useRef<number>(200);
  const [zoomLabel, setZoomLabel] = useState<string>("3.6x");

  const initialHop = hops.find((h) => h.id === activeHop) ?? hops[0];
  const initialTarget = targetAnglesForLatLon(initialHop.lat, initialHop.lon);
  const initialZoom = activeHop === 1 ? 1.15 : 3.6;

  const rotRef = useRef({
    rotY: initialTarget.rotY,
    rotX: initialTarget.rotX,
    targetY: initialTarget.rotY,
    targetX: initialTarget.rotX,
    zoom: initialZoom,
    targetZoom: initialZoom,
    isDragging: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    moved: false,
    userInteracted: false,
  });

  const projectedHopsRef = useRef<Array<{ id: number; sx: number; sy: number; visible: boolean }>>([]);

  const setZoomTarget = (nextZoom: number, focusLat?: number, focusLon?: number) => {
    const clamped = Math.max(0.9, Math.min(5.0, nextZoom));
    rotRef.current.targetZoom = clamped;
    setZoomLabel(`${clamped.toFixed(1)}x`);
    if (focusLat !== undefined && focusLon !== undefined) {
      const { rotY, rotX } = targetAnglesForLatLon(focusLat, focusLon);
      rotRef.current.targetY = rotY;
      rotRef.current.targetX = rotX;
      rotRef.current.userInteracted = false;
    }
  };

  useEffect(() => {
    activeHopRef.current = activeHop;
    const hop = hops.find((h) => h.id === activeHop);
    if (hop) {
      const { rotY, rotX } = targetAnglesForLatLon(hop.lat, hop.lon);
      rotRef.current.targetY = rotY;
      rotRef.current.targetX = rotX;
      const autoZoom = hop.id === 1 ? 1.15 : 3.6;
      rotRef.current.targetZoom = autoZoom;
      setZoomLabel(`${autoZoom.toFixed(1)}x`);
      rotRef.current.userInteracted = false;
    }
  }, [activeHop, hops]);

  useEffect(() => {
    hopsRef.current = hops;
  }, [hops]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      const state = rotRef.current;

      // Smoothly interpolate zoom and rotation
      state.zoom += (state.targetZoom - state.zoom) * 0.08;
      if (!state.isDragging && !state.userInteracted) {
        state.rotY += shortestAngleDiff(state.rotY, state.targetY) * 0.08;
        state.rotX += (state.targetX - state.rotX) * 0.08;
      }

      const R = Math.min(w, h) * 0.4 * state.zoom;
      radiusRef.current = R;

      ctx.clearRect(0, 0, w, h);

      // 1. Atmospheric outer glow
      const halo = ctx.createRadialGradient(cx, cy, R * 0.78, cx, cy, R * 1.28);
      halo.addColorStop(0, "hsla(190, 100%, 50%, 0.14)");
      halo.addColorStop(0.6, "hsla(280, 100%, 60%, 0.06)");
      halo.addColorStop(1, "hsla(190, 100%, 50%, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.28, 0, Math.PI * 2);
      ctx.fill();

      // 2. Globe sphere base with 3D shading
      const sphereGrad = ctx.createRadialGradient(
        cx - R * 0.32,
        cy - R * 0.32,
        R * 0.1,
        cx,
        cy,
        R
      );
      sphereGrad.addColorStop(0, "hsla(195, 65%, 16%, 0.95)");
      sphereGrad.addColorStop(0.65, "hsla(200, 50%, 8%, 0.98)");
      sphereGrad.addColorStop(1, "hsla(210, 40%, 4%, 1)");
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Rim border
      ctx.strokeStyle = "hsla(190, 100%, 55%, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // 3. Latitude & Longitude graticule
      ctx.lineWidth = 0.7;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = rotatePoint(latLonToVec(lat, lon, R), state.rotY, state.rotX);
          if (p.z > 0) {
            const sx = cx + p.x;
            const sy = cy - p.y;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = "hsla(190, 100%, 50%, 0.12)";
        ctx.stroke();
      }

      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -84; lat <= 84; lat += 6) {
          const p = rotatePoint(latLonToVec(lat, lon, R), state.rotY, state.rotX);
          if (p.z > 0) {
            const sx = cx + p.x;
            const sy = cy - p.y;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = "hsla(190, 100%, 50%, 0.12)";
        ctx.stroke();
      }

      // 4. All world continents clipped to the sphere disc
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R - 0.5, 0, Math.PI * 2);
      ctx.clip();

      WORLD_POLYGONS.forEach((poly) => {
        const frontPoints: Array<{ sx: number; sy: number; front: boolean }> = [];
        let hasFront = false;

        for (let i = 0; i < poly.length - 1; i++) {
          const [latA, lonA] = poly[i];
          const [latB, lonB] = poly[i + 1];
          const vA = latLonToVec(latA, lonA, 1);
          const vB = latLonToVec(latB, lonB, 1);
          const dist = Math.hypot(vA.x - vB.x, vA.y - vB.y, vA.z - vB.z);
          const subSteps = Math.max(1, Math.ceil(dist * 12));

          for (let s = 0; s <= subSteps; s++) {
            if (i > 0 && s === 0) continue;
            const t = s / subSteps;
            const ix = vA.x * (1 - t) + vB.x * t;
            const iy = vA.y * (1 - t) + vB.y * t;
            const iz = vA.z * (1 - t) + vB.z * t;
            const len = Math.hypot(ix, iy, iz) || 1;
            const p = rotatePoint(
              { x: (ix / len) * R, y: (iy / len) * R, z: (iz / len) * R },
              state.rotY,
              state.rotX
            );

            if (p.z >= 0) {
              hasFront = true;
              frontPoints.push({ sx: cx + p.x, sy: cy - p.y, front: true });
            } else {
              // Clamp back-hemisphere vertices to the horizon rim so fills stay seamless
              const xyLen = Math.hypot(p.x, p.y) || 1;
              frontPoints.push({
                sx: cx + (p.x / xyLen) * R,
                sy: cy - (p.y / xyLen) * R,
                front: false,
              });
            }
          }
        }

        if (!hasFront || frontPoints.length === 0) return;

        // 1. Seamless closed fill up to the horizon
        ctx.beginPath();
        ctx.moveTo(frontPoints[0].sx, frontPoints[0].sy);
        for (let i = 1; i < frontPoints.length; i++) {
          ctx.lineTo(frontPoints[i].sx, frontPoints[i].sy);
        }
        ctx.closePath();
        ctx.fillStyle = "hsla(190, 100%, 50%, 0.14)";
        ctx.fill();

        // 2. Crisp coastline stroke only on front-hemisphere segments
        ctx.beginPath();
        let started = false;
        for (let i = 0; i < frontPoints.length; i++) {
          const pt = frontPoints[i];
          if (pt.front) {
            if (!started) {
              ctx.moveTo(pt.sx, pt.sy);
              started = true;
            } else {
              ctx.lineTo(pt.sx, pt.sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = "hsla(190, 100%, 60%, 0.5)";
        ctx.lineWidth = 1.1;
        ctx.stroke();
      });

      ctx.restore();

      // 5. Elevated 3D Great-Circle Arcs between hops
      const currentHops = hopsRef.current;
      const currentActive = activeHopRef.current;

      for (let i = 0; i < currentHops.length - 1; i++) {
        const a = currentHops[i];
        const b = currentHops[i + 1];
        const vA = latLonToVec(a.lat, a.lon, 1);
        const vB = latLonToVec(b.lat, b.lon, 1);
        const isLit = b.id <= currentActive;

        const steps = 36;
        ctx.beginPath();
        let started = false;

        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          // Spherical linear-ish interpolation + arc altitude
          const ix = vA.x * (1 - t) + vB.x * t;
          const iy = vA.y * (1 - t) + vB.y * t;
          const iz = vA.z * (1 - t) + vB.z * t;
          const len = Math.hypot(ix, iy, iz) || 1;
          const alt = 1 + Math.sin(t * Math.PI) * 0.14;
          const p = rotatePoint(
            { x: (ix / len) * R * alt, y: (iy / len) * R * alt, z: (iz / len) * R * alt },
            state.rotY,
            state.rotX
          );
          if (p.z > -R * 0.1) {
            const sx = cx + p.x;
            const sy = cy - p.y;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }

        ctx.strokeStyle = isLit
          ? "hsla(190, 100%, 60%, 0.95)"
          : "hsla(190, 100%, 50%, 0.25)";
        ctx.lineWidth = isLit ? 2.2 : 1;
        ctx.stroke();

        // Animated glowing data packet along lit arcs
        if (isLit) {
          const packetT = (elapsed * 0.55 + i * 0.3) % 1;
          const ix = vA.x * (1 - packetT) + vB.x * packetT;
          const iy = vA.y * (1 - packetT) + vB.y * packetT;
          const iz = vA.z * (1 - packetT) + vB.z * packetT;
          const len = Math.hypot(ix, iy, iz) || 1;
          const alt = 1 + Math.sin(packetT * Math.PI) * 0.14;
          const p = rotatePoint(
            { x: (ix / len) * R * alt, y: (iy / len) * R * alt, z: (iz / len) * R * alt },
            state.rotY,
            state.rotX
          );
          if (p.z > 0) {
            const sx = cx + p.x;
            const sy = cy - p.y;
            ctx.fillStyle = "hsl(160, 100%, 70%)";
            ctx.beginPath();
            ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 6. Hop pins & labels
      const nextProjected: Array<{ id: number; sx: number; sy: number; visible: boolean }> = [];

      currentHops.forEach((hop) => {
        const p = rotatePoint(latLonToVec(hop.lat, hop.lon, R * 1.02), state.rotY, state.rotX);
        const sx = cx + p.x;
        const sy = cy - p.y;
        const visible = p.z > 0;
        nextProjected.push({ id: hop.id, sx, sy, visible });

        if (!visible) return;

        const isSelected = hop.id === currentActive;
        const isReached = hop.id <= currentActive;

        // Pulsing halo for selected hop
        if (isSelected) {
          const pulseR = 6 + ((elapsed * 14) % 14);
          const alpha = Math.max(0, 1 - (pulseR - 6) / 14);
          ctx.strokeStyle = `hsla(190, 100%, 60%, ${alpha * 0.8})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(sx, sy, pulseR, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Pin dot
        ctx.fillStyle = isSelected
          ? "hsl(190, 100%, 65%)"
          : isReached
          ? "hsl(190, 100%, 50%)"
          : "hsl(210, 20%, 40%)";
        ctx.beginPath();
        ctx.arc(sx, sy, isSelected ? 5.5 : 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = isSelected ? 1.5 : 0.8;
        ctx.stroke();

        // Label badge with anti-overlap offset & leader line
        const label = `${hop.code.replace("HOP_", "#")} ${hop.shortName}`;
        ctx.font = `${isSelected ? "bold " : ""}11px "Fira Code", monospace`;
        const textW = ctx.measureText(label).width;
        const padX = 7;
        const boxW = textW + padX * 2;
        const boxH = 20;

        let offsetX = 14;
        let offsetY = -boxH / 2;
        if (hop.id === 1) {
          offsetX = 14;
          offsetY = -boxH / 2;
        } else if (hop.id === 2) {
          // ISSAT Mahdia -> bottom-left
          offsetX = -boxW - 18;
          offsetY = 12;
        } else if (hop.id === 3) {
          // SUP'COM Tunis -> top-left
          offsetX = -boxW - 14;
          offsetY = -boxH - 12;
        }

        const bx = sx + offsetX;
        const by = sy + offsetY;

        // Leader line from pin to label box
        const anchorX = offsetX < 0 ? bx + boxW : bx;
        const anchorY = by + boxH / 2;
        ctx.strokeStyle = isSelected
          ? "hsla(190, 100%, 70%, 0.9)"
          : "hsla(190, 100%, 50%, 0.45)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(anchorX, anchorY);
        ctx.stroke();

        ctx.fillStyle = isSelected
          ? "hsla(190, 100%, 50%, 0.95)"
          : "hsla(210, 30%, 8%, 0.88)";
        ctx.strokeStyle = isSelected
          ? "hsl(190, 100%, 80%)"
          : "hsla(190, 100%, 50%, 0.5)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, boxW, boxH, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isSelected ? "#050b10" : "hsl(190, 100%, 88%)";
        ctx.textBaseline = "middle";
        ctx.fillText(label, bx + padX, by + boxH / 2 + 0.5);
      });

      projectedHopsRef.current = nextProjected;
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    rotRef.current.isDragging = true;
    rotRef.current.startX = e.clientX;
    rotRef.current.startY = e.clientY;
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
    rotRef.current.moved = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!rotRef.current.isDragging) return;
    const dx = e.clientX - rotRef.current.lastX;
    const dy = e.clientY - rotRef.current.lastY;

    if (
      Math.hypot(e.clientX - rotRef.current.startX, e.clientY - rotRef.current.startY) > 4
    ) {
      rotRef.current.moved = true;
      rotRef.current.userInteracted = true;
    }

    const r = radiusRef.current || 140;
    rotRef.current.rotY -= dx / r;
    rotRef.current.rotX = Math.max(
      -1.15,
      Math.min(1.15, rotRef.current.rotX + dy / r)
    );
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const wasClick = !rotRef.current.moved;
    rotRef.current.isDragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (wasClick) {
      const rect = e.currentTarget.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const hit = projectedHopsRef.current.find(
        (h) => h.visible && Math.hypot(h.sx - px, h.sy - py) < 20
      );
      if (hit) {
        onSelectHop(hit.id);
      }
    }
  };

  return (
    <div className="relative h-[420px] sm:h-[500px] lg:h-[560px] w-full rounded-lg border border-primary/30 bg-background/80 overflow-hidden box-glow">
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Zoom & View Controls */}
      <div className="absolute top-3 right-3 flex flex-wrap items-center gap-1.5 font-mono text-xs">
        <button
          type="button"
          onClick={() => setZoomTarget(1.1, 24, 5)}
          className="px-2.5 py-1.5 rounded border border-primary/40 bg-background/85 backdrop-blur-sm text-foreground hover:border-primary hover:text-primary transition-colors flex items-center gap-1.5 cursor-pointer"
          title={lang === "fr" ? "Vue Monde" : "World View"}
        >
          <Globe className="w-3.5 h-3.5 text-primary" />
          <span className="hidden sm:inline">{lang === "fr" ? "Vue Monde" : "World View"}</span>
        </button>
        <div className="flex items-center rounded border border-primary/40 bg-background/85 backdrop-blur-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setZoomTarget(rotRef.current.targetZoom - 0.6)}
            className="p-1.5 text-foreground hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="px-2 text-[11px] text-primary border-x border-primary/20">
            {zoomLabel}
          </span>
          <button
            type="button"
            onClick={() => setZoomTarget(rotRef.current.targetZoom + 0.6)}
            className="p-1.5 text-foreground hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-3 left-3 font-mono text-[10px] sm:text-xs text-muted-foreground/85 bg-background/70 backdrop-blur-sm px-2 py-1 rounded border border-primary/20 pointer-events-none">
        {lang === "fr"
          ? "Glisser pour pivoter • Cliquer sur un nœud"
          : "Drag to rotate • Click a node"}
      </div>
    </div>
  );
};

export default CyberGlobe;
