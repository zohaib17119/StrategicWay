import React, { useEffect, useState } from "react";

type XY = { x: number; y: number };
type PathItem = XY;
type AnimatedPassPath = {
  path: PathItem[];
  action: "pass" | "shot" | "handoff";
};

const PlayerCanvas = ({
  canvasRef,
  backgroundImage,
  players,
  path,
  selectedPlayer,
  selectedAction,
  startInteraction,
  handleInteraction,
  endInteraction,
  isAnimatingBall,
  ballPosition,
  animating,
  isAnimatingPaths,
  animatedPaths,
  animatedPassPaths, // now: Array<{ path: XY[], action: 'pass'|'shot'|'handoff' }>
  showAllPaths,
  allPaths, // now can include ball paths too
  showCourtLabels,
}: {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  backgroundImage: HTMLImageElement;
  players: any[];
  path: XY[];
  selectedPlayer: number | null;
  selectedAction: string | null;
  startInteraction: any;
  handleInteraction: any;
  endInteraction: any;
  isAnimatingBall: boolean;
  ballPosition: XY;
  animating: boolean;
  isAnimatingPaths: boolean;
  animatedPaths: any[];
  animatedPassPaths: AnimatedPassPath[];
  showAllPaths: boolean;
  allPaths: { path: XY[]; action: string }[];
  showCourtLabels: boolean;
}) => {
  const courtLabels = [
    { label: "Left Corner", x: 27, y: 90 },
    { label: "Right Corner", x: 623, y: 90 },
    { label: "Left Short Corner", x: 80, y: 130 },
    { label: "Right Short Corner", x: 563, y: 130 },
    { label: "Left Low Post (Block)", x: 210, y: 120 },
    { label: "Right Low Post (Block)", x: 435, y: 120 },
    { label: "Left Wing", x: 100, y: 320 },
    { label: "Right Wing", x: 543, y: 320 },
    { label: "Left High Post (Elbow)", x: 210, y: 255 },
    { label: "Right High Post (Elbow)", x: 435, y: 255 },
    { label: "Top of the Key", x: 325, y: 345 },
    { label: "Basket", x: 325, y: 85 },
    { label: "Restricted Area", x: 325, y: 112 },
    { label: "Three-Second Area", x: 325, y: 150 },
    { label: "Free-Throw Line", x: 325, y: 260 },
    { label: "Three Point Line", x: 325, y: 414 },
    { label: "Throw-In Line Left", x: 19, y: 365 },
    { label: "Throw-In Line Right", x: 629, y: 365 },
    { label: "SideLine Left", x: 3, y: 465 },
    { label: "SideLine Right", x: 639, y: 465 },
    { label: "Center Of Circle", x: 329, y: 550 },
    { label: "Endline", x: 329, y: 5 },
  ];

  const [hoveredSpot, setHoveredSpot] = useState<{
    label: string;
    x: number;
    y: number;
  } | null>(null);
  const baseRadius = 8;
  const hoverExtra = 4;

  const drawArrowhead = (
    ctx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    toX: number,
    toY: number,
    color: string,
    isScreen: boolean
  ) => {
    const headlen = 10;
    const angle = Math.atan2(toY - fromY, toX - fromX);
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.moveTo(toX, toY);
    if (isScreen) {
      const t = 10;
      ctx.lineTo(
        toX - t * Math.cos(angle + Math.PI / 2),
        toY - t * Math.sin(angle + Math.PI / 2)
      );
      ctx.moveTo(toX, toY);
      ctx.lineTo(
        toX - t * Math.cos(angle - Math.PI / 2),
        toY - t * Math.sin(angle - Math.PI / 2)
      );
    } else {
      ctx.lineTo(
        toX - headlen * Math.cos(angle - Math.PI / 6),
        toY - headlen * Math.sin(angle - Math.PI / 6)
      );
      ctx.lineTo(
        toX - headlen * Math.cos(angle + Math.PI / 6),
        toY - headlen * Math.sin(angle + Math.PI / 6)
      );
      ctx.lineTo(toX, toY);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.fill();
  };

  const setDashForAction = (
    ctx: CanvasRenderingContext2D,
    act?: string | null
  ) => {
    if (act === "screen") ctx.setLineDash([10, 5]);
    else if (act === "shot") ctx.setLineDash([2, 4]);
    else if (act === "pass") ctx.setLineDash([5, 5]);
    else if (act === "handoff") ctx.setLineDash([12, 4, 2, 4]);
    else ctx.setLineDash([]);
  };

  const drawStraightPath = (
    ctx: CanvasRenderingContext2D,
    pth: PathItem[],
    act?: string | null
  ) => {
    if (!pth || pth.length < 2) return;
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "black";
    setDashForAction(ctx, act || undefined);
    ctx.moveTo(pth[0].x, pth[0].y);
    for (let i = 1; i < pth.length; i++) ctx.lineTo(pth[i].x, pth[i].y);
    ctx.stroke();
    ctx.setLineDash([]);
    drawArrowhead(
      ctx,
      pth[pth.length - 2].x,
      pth[pth.length - 2].y,
      pth[pth.length - 1].x,
      pth[pth.length - 1].y,
      "black",
      act === "screen"
    );
  };

  const drawWavyPath = (ctx: CanvasRenderingContext2D, pth: PathItem[]) => {
    if (!pth || pth.length < 2) return;
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "black";
    const amp = 9;
    const numCycles = pth.length / 10;
    const totLen = pth.reduce(
      (t, _, i) =>
        i
          ? t + Math.hypot(pth[i].x - pth[i - 1].x, pth[i].y - pth[i - 1].y)
          : 0,
      0
    );
    let curLen = 0;
    for (let i = 1; i < pth.length; i++) {
      const a = pth[i - 1],
        b = pth[i];
      const segLen = Math.hypot(b.x - a.x, b.y - a.y);
      const steps = Math.max(2, Math.floor(segLen / 2));
      for (let j = 0; j <= steps; j++) {
        const t = j / steps;
        const x = a.x + (b.x - a.x) * t;
        const y = a.y + (b.y - a.y) * t;
        const cyc =
          ((curLen + segLen * t) % (totLen / numCycles)) / (totLen / numCycles);
        const off = Math.sin(cyc * Math.PI * 2) * amp;
        const ang = Math.atan2(b.y - a.y, b.x - a.x);
        const ox = off * Math.cos(ang + Math.PI / 2);
        const oy = off * Math.sin(ang + Math.PI / 2);
        j || i > 1 ? ctx.lineTo(x + ox, y + oy) : ctx.moveTo(x + ox, y + oy);
      }
      curLen += segLen;
    }
    ctx.stroke();
    drawArrowhead(
      ctx,
      pth[pth.length - 2].x,
      pth[pth.length - 2].y,
      pth[pth.length - 1].x,
      pth[pth.length - 1].y,
      "black",
      false
    );
  };

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (backgroundImage.complete)
      ctx.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height);
    else
      backgroundImage.onload = () =>
        ctx.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height);

    // rim dot
    ctx.beginPath();
    ctx.arc(325, 81, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    const renderPlayerPath = (pl: any) => {
      if (!pl.path?.length) return;
      if (pl.action === "dribble") drawWavyPath(ctx, pl.path);
      else drawStraightPath(ctx, pl.path, pl.action);
    };

    const renderAllPaths = (paths: { path: PathItem[]; action: string }[]) =>
      paths.forEach(({ path: pth, action: act }) => {
        if (pth?.length) {
          if (act === "dribble") drawWavyPath(ctx, pth);
          else drawStraightPath(ctx, pth, act);
        }
      });

    showAllPaths ? renderAllPaths(allPaths) : players.forEach(renderPlayerPath);

    // animated pass / shot / handoff previews
    animatedPassPaths.forEach(({ path: pp, action }) =>
      drawStraightPath(ctx, pp, action)
    );

    // players + ball ring
    players.forEach((pl) => {
      ctx.fillStyle = "black";
      ctx.font =
        "600 28px system-ui, -apple-system, Segoe UI, Roboto, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(pl.label, pl.x, pl.y);
      if (pl.hasBall) {
        ctx.beginPath();
        ctx.arc(pl.x, pl.y, pl.radius, 0, Math.PI * 2);
        ctx.strokeStyle = "#111";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      if (
        (pl.ballAction === "pass" ||
          pl.ballAction === "shot" ||
          pl.ballAction === "handoff") &&
        pl.ballPath?.length &&
        !animatedPassPaths.length
      ) {
        drawStraightPath(ctx, pl.ballPath, pl.ballAction);
      }
    });

    // live ball
    if (isAnimatingBall) {
      ctx.beginPath();
      ctx.arc(ballPosition.x, ballPosition.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = "#FFA500";
      ctx.fill();
    }

    // court labels
    if (showCourtLabels) {
      ctx.save();
      ctx.fillStyle = "rgba(255,0,0,0.9)";
      courtLabels.forEach((s) => {
        const h = hoveredSpot && hoveredSpot.label === s.label;
        ctx.beginPath();
        ctx.arc(
          s.x,
          s.y,
          h ? baseRadius + hoverExtra : baseRadius,
          0,
          Math.PI * 2
        );
        ctx.fill();
      });
      ctx.restore();
    }
  }, [
    players,
    path,
    isAnimatingBall,
    ballPosition,
    animatedPassPaths,
    showAllPaths,
    allPaths,
    showCourtLabels,
    hoveredSpot,
  ]);

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (!showCourtLabels) return;
    const rect = (canvasRef.current as HTMLCanvasElement).getBoundingClientRect();
    const mx = e.clientX - rect.left,
      my = e.clientY - rect.top;
    const spot = courtLabels.find(
      (s) => Math.hypot(s.x - mx, s.y - my) <= baseRadius + 2
    );
    setHoveredSpot(spot || null);
  };

  return (
    <div className="pc-wrapper">
      <div className="pc-canvasShell">
        <canvas
          ref={canvasRef}
          width={643}
          height={567}
          onMouseDown={startInteraction}
          onMouseMove={(e) => {
            handleInteraction(e);
            handleCanvasMouseMove(e);
          }}
          onMouseUp={endInteraction}
          onMouseLeave={() => setHoveredSpot(null)}
          className="pc-canvas"
        />
        {hoveredSpot && (
          <div
            className="pc-tooltip"
            style={{
              left: hoveredSpot.x + 10,
              top: hoveredSpot.y + 10,
            }}
          >
            {hoveredSpot.label}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayerCanvas;
