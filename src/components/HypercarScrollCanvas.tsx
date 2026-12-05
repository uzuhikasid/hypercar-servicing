import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  TOTAL_FRAMES,
  getFramePath,
  SEQUENCE_PHASES,
  EXPLODED_CALLOUTS,
} from '../data/servicingData';

interface HypercarScrollCanvasProps {
  onSelectSubsystem: (subsystemId: string) => void;
  onScrollStateChange?: (isInHeroStage: boolean) => void;
}

interface DrawBox {
  dx: number;
  dy: number;
  dw: number;
  dh: number;
}

const FRAME_WIDTH = 640;
const FRAME_HEIGHT = 360;

export const HypercarScrollCanvas: React.FC<HypercarScrollCanvasProps> = ({
  onSelectSubsystem,
  onScrollStateChange,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const targetProgressRef = useRef<number>(0);
  const smoothProgressRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const drawBoxRef = useRef<DrawBox>({ dx: 0, dy: 0, dw: 640, dh: 360 });

  const [currentFrame, setCurrentFrame] = useState<number>(1);
  const [progress, setProgress] = useState<number>(0);
  const [drawBox, setDrawBox] = useState<DrawBox>({ dx: 0, dy: 0, dw: 640, dh: 360 });
  const [isCompactViewport, setIsCompactViewport] = useState<boolean>(false);

  // Compute active phase from current frame
  const activePhase =
    SEQUENCE_PHASES.find(
      (phase) => currentFrame >= phase.startFrame && currentFrame <= phase.endFrame
    ) || SEQUENCE_PHASES[0];

  // Draw a specific 0-based frame index onto the canvas
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const vw = stage.clientWidth;
    const vh = stage.clientHeight;
    if (vw === 0 || vh === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(vw * dpr);
    const targetH = Math.round(vh * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Find exact frame or closest loaded fallback so scrolling never flashes blank
    let img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const down = frameIndex - offset;
        if (down >= 0) {
          const candidate = imagesRef.current[down];
          if (candidate && candidate.complete && candidate.naturalWidth > 0) {
            img = candidate;
            break;
          }
        }
        const up = frameIndex + offset;
        if (up < TOTAL_FRAMES) {
          const candidate = imagesRef.current[up];
          if (candidate && candidate.complete && candidate.naturalWidth > 0) {
            img = candidate;
            break;
          }
        }
      }
    }

    // Studio cyclorama backdrop matching the 640x360 frame studio lighting
    const bgGrad = ctx.createLinearGradient(0, 0, 0, vh);
    bgGrad.addColorStop(0, '#9fa3a2');
    bgGrad.addColorStop(0.28, '#b6baba');
    bgGrad.addColorStop(0.62, '#c5c9c8');
    bgGrad.addColorStop(1, '#b8bcbc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, vw, vh);

    // Soft overhead cyclorama studio key light
    const keyLight = ctx.createRadialGradient(
      vw * 0.5,
      vh * 0.42,
      vw * 0.05,
      vw * 0.5,
      vh * 0.46,
      Math.max(vw, vh) * 0.65
    );
    keyLight.addColorStop(0, 'rgba(222, 225, 224, 0.55)');
    keyLight.addColorStop(0.6, 'rgba(195, 199, 198, 0.18)');
    keyLight.addColorStop(1, 'rgba(130, 134, 134, 0.35)');
    ctx.fillStyle = keyLight;
    ctx.fillRect(0, 0, vw, vh);

    // Responsive image placement: leaves clean space above, below, and on sides
    const imgAspect = FRAME_WIDTH / FRAME_HEIGHT;
    const viewAspect = vw / vh;

    let dw: number;
    let dh: number;
    if (viewAspect > imgAspect) {
      dh = vh * 0.74;
      dw = dh * imgAspect;
      if (dw > vw * 0.92) {
        dw = vw * 0.92;
        dh = dw / imgAspect;
      }
    } else {
      dw = vw * 0.96;
      dh = dw / imgAspect;
    }

    const dx = (vw - dw) * 0.5;
    const dy = (vh - dh) * 0.5;

    drawBoxRef.current = { dx, dy, dw, dh };

    if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, dx, dy, dw, dh);

      // Feather the 4 perimeter edges into the studio backdrop
      const edgeX = Math.max(24, dw * 0.06);
      const edgeY = Math.max(24, dh * 0.08);

      const leftFade = ctx.createLinearGradient(dx, 0, dx + edgeX, 0);
      leftFade.addColorStop(0, '#afb3b2');
      leftFade.addColorStop(1, 'rgba(175, 179, 178, 0)');
      ctx.fillStyle = leftFade;
      ctx.fillRect(dx - 2, dy - 2, edgeX + 2, dh + 4);

      const rightFade = ctx.createLinearGradient(dx + dw - edgeX, 0, dx + dw, 0);
      rightFade.addColorStop(0, 'rgba(175, 179, 178, 0)');
      rightFade.addColorStop(1, '#afb3b2');
      ctx.fillStyle = rightFade;
      ctx.fillRect(dx + dw - edgeX, dy - 2, edgeX + 2, dh + 4);

      const topFade = ctx.createLinearGradient(0, dy, 0, dy + edgeY);
      topFade.addColorStop(0, '#a8acac');
      topFade.addColorStop(1, 'rgba(168, 172, 172, 0)');
      ctx.fillStyle = topFade;
      ctx.fillRect(dx - 2, dy - 2, dw + 4, edgeY + 2);

      const bottomFade = ctx.createLinearGradient(0, dy + dh - edgeY, 0, dy + dh);
      bottomFade.addColorStop(0, 'rgba(188, 192, 191, 0)');
      bottomFade.addColorStop(1, '#bcc0bf');
      ctx.fillStyle = bottomFade;
      ctx.fillRect(dx - 2, dy + dh - edgeY, dw + 4, edgeY + 2);

      ctx.restore();
    }
  }, []);

  // Progressive two-pass preloader for all 240 frames
  useEffect(() => {
    let cancelled = false;

    const order: number[] = [0];
    const seen = new Set<number>([0]);
    for (let i = 8; i < TOTAL_FRAMES; i += 8) {
      if (!seen.has(i)) {
        order.push(i);
        seen.add(i);
      }
    }
    order.push(TOTAL_FRAMES - 1);
    seen.add(TOTAL_FRAMES - 1);

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      if (!seen.has(i)) {
        order.push(i);
        seen.add(i);
      }
    }

    let cursor = 0;
    const concurrency = 10;

    const loadNext = async () => {
      while (!cancelled && cursor < order.length) {
        const idx = order[cursor++];
        const img = new Image();
        img.decoding = 'async';
        img.src = getFramePath(idx + 1);

        await new Promise<void>((resolve) => {
          img.onload = () => {
            if (typeof img.decode === 'function') {
              img.decode().catch(() => {}).finally(resolve);
            } else {
              resolve();
            }
          };
          img.onerror = () => resolve();
        });

        if (cancelled) return;
        imagesRef.current[idx] = img;

        if (idx === 0) {
          drawFrame(0);
          setDrawBox(drawBoxRef.current);
        }
      }
    };

    for (let w = 0; w < concurrency; w++) {
      loadNext();
    }

    return () => {
      cancelled = true;
    };
  }, [drawFrame]);

  // Update target progress from scroll position
  const updateScrollProgress = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const rect = track.getBoundingClientRect();
    const maxScroll = Math.max(1, rect.height - window.innerHeight);
    const raw = -rect.top / maxScroll;
    const clamped = Math.max(0, Math.min(1, raw));
    targetProgressRef.current = clamped;

    if (onScrollStateChange) {
      onScrollStateChange(rect.bottom > 96);
    }
  }, [onScrollStateChange]);

  // Scroll + Resize listeners & rAF interpolation loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const checkViewport = () => {
      setIsCompactViewport(window.innerWidth <= 860);
    };

    const handleScroll = () => {
      updateScrollProgress();
    };

    const handleResize = () => {
      checkViewport();
      updateScrollProgress();
      lastDrawnFrameRef.current = -1;
      const frameIdx = Math.round(smoothProgressRef.current * (TOTAL_FRAMES - 1));
      drawFrame(frameIdx);
      setDrawBox(drawBoxRef.current);
    };

    checkViewport();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    updateScrollProgress();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.00025) {
        const factor = 1 - Math.exp(-16 * dt);
        smoothProgressRef.current = current + diff * factor;
      } else {
        smoothProgressRef.current = target;
      }

      const nextFrameIndex = Math.round(
        smoothProgressRef.current * (TOTAL_FRAMES - 1)
      );

      setProgress(smoothProgressRef.current);

      if (nextFrameIndex !== lastDrawnFrameRef.current) {
        lastDrawnFrameRef.current = nextFrameIndex;
        drawFrame(nextFrameIndex);
        setDrawBox(drawBoxRef.current);
        setCurrentFrame(nextFrameIndex + 1);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [drawFrame, updateScrollProgress]);

  // Smooth crossfade: side narrative cards fade out as exploded arrow callouts appear
  const sideCardOpacity = Math.max(0, Math.min(1, 1 - (progress - 0.68) / 0.12));
  const arrowProgress = Math.max(0, Math.min(1, (progress - 0.72) / 0.16));
  const labelReveal = Math.max(0, Math.min(1, (arrowProgress - 0.28) / 0.62));

  return (
    <section
      id="architecture"
      ref={trackRef}
      className="sequence-track"
      aria-label="Scroll-linked hypercar disassembly canvas"
    >
      <div ref={stageRef} className="sequence-sticky-stage">
        <canvas ref={canvasRef} className="sequence-canvas" />

        {/* Top Heading Only */}
        <div className="stage-hero-intro">
          <h1 className="hero-title">
            Hypercar Architecture,
            <span>Care in Every Detail.</span>
          </h1>
        </div>

        {/* Left & Right Side Panels (phases 01–03, fade seamlessly before final callouts) */}
        <aside
          className="side-panel side-panel-left"
          style={{
            opacity: sideCardOpacity,
            transform: `translateY(${(1 - sideCardOpacity) * 12}px)`,
            pointerEvents: sideCardOpacity > 0.1 ? 'auto' : 'none',
          }}
          aria-live="polite"
        >
          <span className="side-kicker">{activePhase.subtitle}</span>
          <h2 className="side-title">{activePhase.title}</h2>
          <p className="side-desc">{activePhase.description}</p>
        </aside>

        <aside
          className="side-panel side-panel-right"
          style={{
            opacity: sideCardOpacity,
            transform: `translateY(${(1 - sideCardOpacity) * 12}px)`,
            pointerEvents: sideCardOpacity > 0.1 ? 'auto' : 'none',
          }}
          aria-live="polite"
        >
          <span className="side-kicker">
            {progress < 0.03 ? 'SCROLL TO EXPLORE' : activePhase.label.toUpperCase()}
          </span>
          <div className="side-metrics-list">
            {activePhase.telemetry.map((metric) => (
              <div key={metric.label} className="side-metric-row">
                <span className="metric-label">{metric.label}</span>
                <span className="metric-value">{metric.value}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* Seamless Exploded-View Arrow Callouts in Final Sequence Stage */}
        {arrowProgress > 0.01 && !isCompactViewport && (
          <div
            className="exploded-arrows-layer"
            aria-label="Exploded component callouts"
          >
            <svg className="exploded-arrows-svg">
              <defs>
                <marker
                  id="callout-arrowhead"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#e07b26" />
                </marker>
              </defs>

              {EXPLODED_CALLOUTS.map((item) => {
                const tx = drawBox.dx + item.tx * drawBox.dw;
                const ty = drawBox.dy + item.ty * drawBox.dh;
                const ex = drawBox.dx + item.ex * drawBox.dw;
                const ey = drawBox.dy + item.ey * drawBox.dh;
                const lx = drawBox.dx + item.lx * drawBox.dw;
                const ly = drawBox.dy + item.ly * drawBox.dh;

                return (
                  <g key={item.id} style={{ opacity: arrowProgress }}>
                    {/* Soft glow halo at target component */}
                    <circle
                      cx={tx}
                      cy={ty}
                      r={7 * arrowProgress}
                      fill="rgba(224, 123, 38, 0.2)"
                    />
                    <circle
                      cx={tx}
                      cy={ty}
                      r={3}
                      fill="#f5923d"
                      stroke="#090b0d"
                      strokeWidth="1.2"
                    />
                    {/* Animated leader polyline with arrowhead pointing to part */}
                    <polyline
                      points={`${lx},${ly} ${ex},${ey} ${tx},${ty}`}
                      fill="none"
                      stroke="#101317"
                      strokeOpacity="0.4"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength={100}
                      strokeDasharray={100}
                      strokeDashoffset={100 * (1 - arrowProgress)}
                    />
                    <polyline
                      points={`${lx},${ly} ${ex},${ey} ${tx},${ty}`}
                      fill="none"
                      stroke="#e07b26"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      markerEnd="url(#callout-arrowhead)"
                      pathLength={100}
                      strokeDasharray={100}
                      strokeDashoffset={100 * (1 - arrowProgress)}
                    />
                  </g>
                );
              })}
            </svg>

            {EXPLODED_CALLOUTS.map((item) => {
              const lx = drawBox.dx + item.lx * drawBox.dw;
              const ly = drawBox.dy + item.ly * drawBox.dh;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSubsystem(item.subsystemId)}
                  className={`callout-label-card align-${item.align}`}
                  style={{
                    left: `${lx}px`,
                    top: `${ly}px`,
                    opacity: labelReveal,
                    transform: `translate(${
                      item.align === 'right'
                        ? '-100%'
                        : item.align === 'center'
                        ? '-50%'
                        : '0%'
                    }, calc(-50% + ${(1 - labelReveal) * 8}px))`,
                    pointerEvents: labelReveal > 0.25 ? 'auto' : 'none',
                  }}
                >
                  <div className="callout-card-top">
                    <span className="callout-card-code">{item.code}</span>
                    <ArrowUpRight size={13} className="callout-card-arrow" />
                  </div>
                  <strong className="callout-card-title">{item.title}</strong>
                  <span className="callout-card-sub">{item.subtitle}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Mobile / Compact Viewport Callout Strip (appears seamlessly in final frames) */}
        {arrowProgress > 0.05 && isCompactViewport && (
          <div
            className="mobile-callouts-tray"
            style={{
              opacity: arrowProgress,
              transform: `translateY(${(1 - arrowProgress) * 14}px)`,
            }}
          >
            {EXPLODED_CALLOUTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="mobile-callout-chip"
                onClick={() => onSelectSubsystem(item.subsystemId)}
              >
                <span className="callout-card-code">{item.code}</span>
                <strong>{item.title}</strong>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
