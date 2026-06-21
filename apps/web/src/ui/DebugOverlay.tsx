import { useEffect, useRef } from "react";

import { useMetricsStore } from "../state/metricsStore";
import { usePrototypeStore } from "../state/prototypeStore";

const overlayStyle = {
  position: "fixed",
  top: 16,
  left: 16,
  zIndex: 10,
  minWidth: 172,
  padding: 12,
  border: "1px solid rgba(47, 183, 255, 0.45)",
  background: "rgba(16, 24, 32, 0.82)",
  color: "#ffffff",
  fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
  pointerEvents: "none",
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.28)"
} as const;

const rowStyle = {
  display: "grid",
  gridTemplateColumns: "80px 1fr",
  gap: 8,
  alignItems: "center",
  padding: "4px 0",
  borderTop: "1px solid rgba(36, 49, 61, 0.9)",
  fontSize: 12,
  lineHeight: 1.3
} as const;

const labelStyle = {
  color: "#2fb7ff",
  fontWeight: 700
} as const;

const valueStyle = {
  color: "#f8fbff",
  fontWeight: 600,
  textAlign: "right"
} as const;

export function DebugOverlay() {
  const fps = useMetricsStore((state) => state.fps);
  const entities = usePrototypeStore((state) => state.entityCount);
  const chunksLoaded = useMetricsStore((state) => state.chunksLoaded);
  const networkStatus = useMetricsStore((state) => state.networkStatus);
  const setFps = useMetricsStore((state) => state.setFps);
  const setEntities = useMetricsStore((state) => state.setEntities);
  const lastFrame = useRef(performance.now());
  const smoothedFps = useRef(0);

  useEffect(() => {
    setEntities(entities);
  }, [entities, setEntities]);

  useEffect(() => {
    let frameId = 0;

    const measureFrame = (now: number) => {
      const delta = Math.max(1, now - lastFrame.current);
      const instantFps = 1000 / delta;
      smoothedFps.current = smoothedFps.current === 0 ? instantFps : smoothedFps.current * 0.9 + instantFps * 0.1;
      setFps(Math.round(smoothedFps.current));
      lastFrame.current = now;
      frameId = requestAnimationFrame(measureFrame);
    };

    frameId = requestAnimationFrame(measureFrame);

    return () => cancelAnimationFrame(frameId);
  }, [setFps]);

  return (
    <aside data-testid="debug-overlay" aria-label="Prototype metrics" style={overlayStyle}>
      <div style={{ color: "#ffffff", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Prototype Metrics</div>
      <div style={rowStyle}>
        <span style={labelStyle}>FPS</span>
        <span style={valueStyle}>{fps}</span>
      </div>
      <div style={rowStyle}>
        <span style={labelStyle}>Entities</span>
        <span style={valueStyle}>{entities}</span>
      </div>
      <div style={rowStyle}>
        <span style={labelStyle}>Chunks</span>
        <span style={valueStyle}>{chunksLoaded} loaded</span>
      </div>
      <div style={rowStyle}>
        <span style={labelStyle}>Network</span>
        <span style={valueStyle}>{networkStatus}</span>
      </div>
    </aside>
  );
}
