import { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { IWorkspaceFile } from "src/types/workspace";
import {
  audioExtenions,
  imageExtenions,
  videoExtenions,
} from "src/utils/fileextenions";
import "../style.css";
import "./canvas.css";
import { useSearchParams, useNavigate } from "react-router-dom";
import uniq from "lodash/uniq";
import isEqual from "lodash/isEqual";
import cloneDeep from "lodash/cloneDeep";
import PlayerCanvas from "./PlayerCanvas";
import { Form } from "react-bootstrap";
import { CiBasketball } from "react-icons/ci";
import { CgArrowLongRight, CgChevronRight } from "react-icons/cg";
import { TbArrowCurveRight } from "react-icons/tb";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { BiTargetLock } from "react-icons/bi";
import {
  FaEraser,
  FaPlay
} from "react-icons/fa6";
import { FaRegSave, FaSave } from "react-icons/fa";
import { GrRedo, GrUndo } from "react-icons/gr";
import Button from "src/components/common/Button";
import Heading from "src/components/common/Heading";
import { toast } from "react-toastify";
import { IoArrowBack } from "react-icons/io5";
import Styles from "./styles.module.scss";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import Annotation from "react-image-annotation";
import DocumentViewer from "src/components/DocumentViewer";
import AudioPlayerMLB from "src/pages/WorkspaceFilePreviewMLB/AudioPlayerMLB";
import { PointSelector } from "react-image-annotation/lib/selectors";
import { useAuth } from "src/hooks/useAuth";
import TextEditor from "./TextEditor/TextEditor";

type XY = { x: number; y: number };
type AnimatedPassPath = { path: XY[]; action: "pass" | "shot" | "handoff" };

interface PreviewFileProps {
  workspace_file: IWorkspaceFile;
  hideAnnotations: boolean;
  zoomClicked?: boolean;
  transformComponentRef?: any;
  screenModal?: boolean;
  setScreenModal?: (param: boolean) => void;
}

const PreviewFileNBA = ({
  workspace_file,
  hideAnnotations,
  transformComponentRef,
  zoomClicked,
}: PreviewFileProps) => {
  const {
    addComment,
    getComment,
    highlightFileComment,
    saveSportsPlay,
  } = useWorkspace();
   const { permission, user } = useAuth()
  const comments = useAppSelector((s : RootState) => s.Workspace.comments);
  const workspace = useAppSelector((s : RootState) => s.Workspace.workspace);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [annotations, setannotations] = useState<any[]>([]);
  const annotationRef = useRef(null);

  const [param] = useSearchParams();
  const fileId = param.get("file_id");
  const { IsSidebarOpen } = useSelector((s: any) => s.LayoutActions);

  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [drawing, setDrawing] = useState(false);
  const [path, setPath] = useState<XY[]>([]);
  const [players, setPlayers] = useState<any[]>([]);
  const [selectedPlayer, setSelectedPlayer] = useState<number | null>(null);
  const [draggingPlayer, setDraggingPlayer] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [speed, setSpeed] = useState(60);
  const [passStartPlayer, setPassStartPlayer] = useState<number | null>(null);
  const [passEndPlayer, setPassEndPlayer] = useState<number | null>(null);
  const [ballPosition, setBallPosition] = useState<XY>({ x: 0, y: 0 });
  const [isAnimatingBall, setIsAnimatingBall] = useState(false);
  const [isAnimatingPaths, setIsAnimatingPaths] = useState(false);
  const [animatedPaths, setAnimatedPaths] = useState<any[]>([]);
  const [animatedPassPaths, setAnimatedPassPaths] = useState<
    AnimatedPassPath[]
  >([]);
  const [phases, setPhases] = useState<any[][]>([]);
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [pastPhases, setPastPhases] = useState<any[][]>([]);
  const [futurePhases, setFuturePhases] = useState<any[][]>([]);
  const [showAllPaths, setShowAllPaths] = useState(false);
  const [allPaths, setAllPaths] = useState<{ path: XY[]; action: string }[]>(
    []
  );
  const [showCourtLabels, setShowCourtLabels] = useState(false);
  const toggleCourtLabels = () => setShowCourtLabels((p) => !p);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showAnalyzeModal, setShowAnalyzeModal] = useState(false);
  const [strategyName, setStrategyName] = useState("");
  const [strategyDescription, setStrategyDescription] = useState("");
  const [saving, setSaving] = useState(false);

  // Editor state for notes
  const [editorContent, setEditorContent] = useState("");
  const handleEditorChange = (value: string) => setEditorContent(value);

  const backgroundImageURL = new Image();
  backgroundImageURL.src = workspace_file.url;

  const availablePlayers = [
    { id: 1, label: "1" },
    { id: 2, label: "2" },
    { id: 3, label: "3" },
    { id: 4, label: "4" },
    { id: 5, label: "5" },
    { id: "X1", label: "X1" },
    { id: "X2", label: "X2" },
    { id: "X3", label: "X3" },
    { id: "X4", label: "X4" },
    { id: "X5", label: "X5" },
    { id: "unknown", label: "?" },
  ];

  const selectPlayer = (p: any) => {
    const c = canvasRef.current as HTMLCanvasElement;
    const np = {
      id: p.id,
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      radius: 20,
      path: [],
      label: p.label,
      action: selectedAction,
      hasBall: false,
      ballAction: null,
      ballPath: [],
    };
    setPlayers((pr) => [...pr, np]);
    setSelectedPlayer(players.length);
  };

  const isInsidePlayer = (pl: any, x: number, y: number) =>
    Math.sqrt((x - pl.x) ** 2 + (y - pl.y) ** 2) < pl.radius;

  const startInteraction = (e: any) => {
    const { offsetX, offsetY } = e.nativeEvent;
    const idx = players.findIndex((pl) => isInsidePlayer(pl, offsetX, offsetY));

    if (selectedAction === "pass" || selectedAction === "handoff") {
      if (idx >= 0) {
        if (passStartPlayer == null) setPassStartPlayer(idx);
        else if (passEndPlayer == null && idx !== passStartPlayer)
          setPassEndPlayer(idx);
      }
      return;
    }
    if (selectedAction === "shot") {
      if (idx >= 0) setPassStartPlayer(idx);
      return;
    }
    if (selectedAction === "assignBall") {
      if (idx >= 0) {
        assignBallToPlayer(players[idx].id);
        setSelectedAction(null);
      }
      return;
    }

    // move / draw
    if (idx >= 0) {
      setSelectedPlayer(idx);
      setDraggingPlayer(true);
    } else if (selectedPlayer != null) {
      setDrawing(true);
      setPath([{ x: offsetX, y: offsetY }]);
    }
  };

  const handleInteraction = (e: any) => {
    const { offsetX, offsetY } = e.nativeEvent;
    if (
      selectedAction === "pass" ||
      selectedAction === "shot" ||
      selectedAction === "handoff" ||
      selectedAction === "assignBall"
    )
      return;

    if (draggingPlayer && selectedPlayer != null) {
      setPlayers((pr) =>
        pr.map((p, i) =>
          i === selectedPlayer ? { ...p, x: offsetX, y: offsetY } : p
        )
      );
    }
    if (drawing && selectedPlayer != null)
      setPath((pt) => [...pt, { x: offsetX, y: offsetY }]);
  };

  const endInteraction = () => {
    // finalize ball interactions
    if (
      (selectedAction === "pass" || selectedAction === "handoff") &&
      passStartPlayer != null &&
      passEndPlayer != null
    ) {
      const sp = players[passStartPlayer];
      const ep = players[passEndPlayer];
      const pass = [
        { x: sp.x, y: sp.y },
        { x: ep.x, y: ep.y },
      ];
      const ballAct = selectedAction; // 'pass' | 'handoff'
      setPlayers((pr) =>
        pr.map((p, i) => {
          if (i === passStartPlayer)
            return { ...p, hasBall: true, ballAction: ballAct, ballPath: pass };
          if (i === passEndPlayer) return { ...p, hasBall: false };
          return p;
        })
      );
      setPassStartPlayer(null);
      setPassEndPlayer(null);
    } else if (selectedAction === "shot" && passStartPlayer != null) {
      const sh = players[passStartPlayer];
      const shot = [
        { x: sh.x, y: sh.y },
        { x: 325, y: 81 },
      ];
      setPlayers((pr) =>
        pr.map((p, i) =>
          i === passStartPlayer
            ? { ...p, hasBall: true, ballAction: "shot", ballPath: shot }
            : p
        )
      );
      setPassStartPlayer(null);
    } else if (drawing && selectedPlayer != null) {
      setPlayers((pr) =>
        pr.map((p, i) =>
          i === selectedPlayer ? { ...p, path, action: selectedAction } : p
        )
      );
    }

    setDrawing(false);
    setDraggingPlayer(false);
    setPath([]);
  };

  const resetCanvas = (full = false) => {
    setDrawing(false);
    setPath([]);
    setPlayers((pr) =>
      pr.map((p) => ({
        ...p,
        path: [],
        action: null,
        ballAction: null,
        ballPath: [],
        hasBall: false,
      }))
    );
    setSelectedPlayer(null);
    setDraggingPlayer(false);
    setAnimating(false);
    setSelectedAction(null);
    setPassStartPlayer(null);
    setPassEndPlayer(null);
    setIsAnimatingBall(false);
    setIsAnimatingPaths(false);
    setAnimatedPaths([]);
    setAnimatedPassPaths([]);
    if (full) {
      setPhases([]);
      toast.success("All phases erased");
    }
  };

  const handleSavePhase = () => {
    if (!players.length) {
      toast.error("Add players first");
      return;
    }
    const snap = cloneDeep(players);
    if (phases.length && isEqual(snap, phases[phases.length - 1])) {
      toast.error("Same as last phase");
      return;
    }
    if (phases.length) setPastPhases((p) => [...p, cloneDeep(phases)]);
    setFuturePhases([]);
    const prev = phases[phases.length - 1] ?? null;
    const clean = snap.map((pl: any, i: number) =>
      prev &&
      isEqual(pl.path, prev[i]?.path) &&
      isEqual(pl.action, prev[i]?.action)
        ? { ...pl, path: [], action: null }
        : pl
    );
    const newPh = [...phases, clean];
    setPhases(newPh);
    setCurrentPhaseIndex(newPh.length - 1);
    resetCanvas();
    toast.success(`Phase ${newPh.length} saved`);
  };

  const buildAllPaths = (phs: any[][]) =>
    phs.map((ph) =>
      ph.flatMap((pl) => [
        ...(pl.path?.length ? [{ path: pl.path, action: pl.action }] : []),
        ...(pl.ballPath?.length
          ? [{ path: pl.ballPath, action: pl.ballAction }]
          : []),
      ])
    );

  const animatePassPaths = (phasePlayers: any[]) =>
    new Promise<void>((resolve) => {
      const totalSteps = 25;
      let step = 0;
      const passes = phasePlayers
        .filter(
          (p) =>
            (p.ballAction === "pass" ||
              p.ballAction === "shot" ||
              p.ballAction === "handoff") &&
            p.ballPath?.length >= 2
        )
        .map((p) => ({
          path: p.ballPath as XY[],
          action: p.ballAction as "pass" | "shot" | "handoff",
        }));

      if (!passes.length) {
        resolve();
        return;
      }
      const go = () => {
        setAnimatedPassPaths(
          passes.map(({ path: pp, action }) => {
            const x = pp[0].x + ((pp[1].x - pp[0].x) * step) / totalSteps;
            const y = pp[0].y + ((pp[1].y - pp[0].y) * step) / totalSteps;
            return {
              path: [
                { x: pp[0].x, y: pp[0].y },
                { x, y },
              ],
              action,
            };
          })
        );
        step++;
        if (step > totalSteps) {
          setAnimatedPassPaths([]);
          resolve();
        } else setTimeout(go, (100 - speed) * 2);
      };
      go();
    });

  const animateBallBounce = (x: number, y: number) =>
    new Promise<void>((resolve) => {
      const bh = 20;
      let count = 0;
      const bounce = () => {
        if (count >= 3) {
          resolve();
          return;
        }
        let up = true;
        let by = y;
        let bstep = 0;
        const go = () => {
          if (bstep >= 10) {
            up = !up;
            bstep = 0;
            count++;
            if (!up) {
              setBallPosition({ x, y });
              setTimeout(go, 50);
            } else if (count < 3) setTimeout(go, 50);
            else resolve();
            return;
          }
          const dy = (bh * (10 - bstep)) / 10;
          by = up ? y - dy : y - bh + dy;
          setBallPosition({ x, y: by });
          bstep++;
          setTimeout(go, 30);
        };
        go();
      };
      bounce();
    });

  const animateBall = (bp: XY[], srcId: any, isShot = false) =>
    new Promise<void>((resolve) => {
      if (!bp || bp.length < 2) {
        resolve();
        return;
      }
      let step = 0;
      const steps = Math.max(10, Math.floor(100 - speed));
      const dx = (bp[1].x - bp[0].x) / steps;
      const dy = (bp[1].y - bp[0].y) / steps;
      const move = () => {
        if (step >= steps) {
          if (isShot) {
            animateBallBounce(bp[1].x, bp[1].y).then(() => {
              setIsAnimatingBall(false);
              setPlayers((pr) =>
                pr.map((p) =>
                  p.id === srcId
                    ? { ...p, hasBall: false, ballAction: null, ballPath: [] }
                    : p
                )
              );
              resolve();
            });
          } else {
            setIsAnimatingBall(false);
            setPlayers((pr) =>
              pr.map((p) => {
                if (p.id === srcId)
                  return {
                    ...p,
                    hasBall: false,
                    ballAction: null,
                    ballPath: [],
                  };
                if (p.x === bp[1].x && p.y === bp[1].y)
                  return { ...p, hasBall: true };
                return p;
              })
            );
            resolve();
          }
          return;
        }
        setBallPosition({ x: bp[0].x + dx * step, y: bp[0].y + dy * step });
        step++;
        setTimeout(move, (100 - speed) * 2);
      };
      setIsAnimatingBall(true);
      setBallPosition({ x: bp[0].x, y: bp[0].y });
      move();
    });

  const animatePaths = (phasePlayers: any[]) =>
    new Promise<void>((resolve) => {
      const maxLen = phasePlayers.reduce(
        (m, p) => (p.path?.length > m ? p.path.length : m),
        0
      );
      let st = 0;
      const go = () => {
        if (st >= maxLen) {
          resolve();
          return;
        }
        setPlayers((pr) =>
          pr.map((p) => {
            if (p.path?.length > st)
              return { ...p, x: p.path[st].x, y: p.path[st].y };
            return p;
          })
        );
        st++;
        setTimeout(go, (100 - speed) * 2);
      };
      go();
    });

  const animateBallActions = (phasePlayers: any[]) =>
    new Promise<void>(async (res) => {
      await animatePassPaths(phasePlayers);
      for (const p of phasePlayers) {
        if (
          (p.ballAction === "pass" ||
            p.ballAction === "shot" ||
            p.ballAction === "handoff") &&
          p.ballPath?.length
        ) {
          await animateBall(p.ballPath, p.id, p.ballAction === "shot");
        }
      }
      res();
    });

  const animatePhase = (phasePlayers: any[]) =>
    new Promise<void>(async (res) => {
      setIsAnimatingPaths(false);
      setAnimatedPaths([]);
      setAnimatedPassPaths([]);
      setIsAnimatingBall(false);
      setBallPosition({ x: 0, y: 0 });

      const clone = cloneDeep(phasePlayers);
      setPlayers(clone);

      await animateBallActions(clone);
      setIsAnimatingPaths(true);
      await animatePaths(clone);
      setIsAnimatingPaths(false);
      setAnimatedPaths([]);
      setAnimatedPassPaths([]);
      await new Promise((r) => setTimeout(r, 400));
      res();
    });

  const animateSequence = async () => {
    if (!phases.length) {
      toast.error("No phases to animate");
      return;
    }
    const aps = buildAllPaths(phases);
    //@ts-ignore
    setAllPaths(aps);
    setShowAllPaths(true);
    await new Promise((r) => setTimeout(r, 1200));
    setShowAllPaths(false);
    setAnimating(true);
    for (let i = 0; i < phases.length; i++) {
      await animatePhase(phases[i]);
      setPlayers((pr) =>
        pr.map((p) => ({
          ...p,
          path: [],
          action: null,
          ballAction: null,
          ballPath: [],
        }))
      );
    }
    setAnimating(false);
  };

  const handleUndo = () => {
    if (!pastPhases.length) {
      toast.info("Nothing to undo");
      return;
    }
    const prev = pastPhases[pastPhases.length - 1];
    setFuturePhases((f) => [cloneDeep(phases), ...f]);
    setPastPhases((p) => p.slice(0, p.length - 1));
    setPhases(prev);
    const idx = prev.length - 1;
    if (idx >= 0) {
      setPlayers(cloneDeep(prev[idx]));
      setCurrentPhaseIndex(idx);
    } else {
      setPlayers([]);
      setCurrentPhaseIndex(0);
    }
  };

  const handleRedo = () => {
    if (!futurePhases.length) {
      toast.info("Nothing to redo");
      return;
    }
    const next = futurePhases[0];
    setPastPhases((p) => [...p, cloneDeep(phases)]);
    setFuturePhases((f) => f.slice(1));
    setPhases(next);
    const idx = next.length - 1;
    if (idx >= 0) {
      setPlayers(cloneDeep(next[idx]));
      setCurrentPhaseIndex(idx);
    }
  };

  useEffect(() => {
    getComment(fileId);
  }, [fileId]);

  useEffect(() => {
    setannotations(comments?.length ? comments : []);
  }, [comments]);

  const assignBallToPlayer = (id: any) =>
    setPlayers((pr) => pr.map((p) => ({ ...p, hasBall: p.id === id })));

  const onChange = (ann: any) => {
    // keeps your existing behavior
    // @ts-ignore
    setannotation(ann);
    setIsDragging(!Object.keys(ann).length);
  };

  const onSubmit = async (ann: any) => {
    const { geometry, data } = ann;
    // @ts-ignore
    setannotation({});
    const payload = {
      workspaceId: workspace_file.workspaceId,
      fileId: workspace_file._id,
      annotation: {
        data: { ...data, id: Date.now(), type: "Image" },
        geometry: { ...geometry, height: 5, width: 5 },
      },
    };
    const res = await addComment(payload);
    if (res) {
      const ids = uniq([
        ...(workspace?.workspacesession?.participants || []).map(
          (el) => el?._id
        ),
        workspace?.host,
      ]).filter((id) => id !== user?._id);
      // Your existing notification logic can remain the same
      // ...
    }
  };

  const handleAnalyze = () => setShowAnalyzeModal(true);

  useEffect(() => {
    if (workspace_file.play?.meta) {
      setPhases(workspace_file.play.meta);
      // auto-jump preview state to last phase’s players for better continuity
      const last = workspace_file.play.meta.at(-1);
      if (last) setPlayers(cloneDeep(last));
      setCurrentPhaseIndex(
        Math.max(0, (workspace_file.play.meta.length || 1) - 1)
      );
    }
  }, [workspace_file.play]);

  const savePlay = async () => {
    setSaving(true);
    await saveSportsPlay({
      playId: workspace_file.play?._id,
      meta: phases,
      strategyName,
      strategyDescription,
    });
    setSaving(false);
    setShowSaveModal(false);
    toast.success("Play saved.");
  };

  // ---- Phases Preview (thumbnails) ----
  const PhaseThumb = ({
    phase,
    idx,
    active,
  }: {
    phase: any[];
    idx: number;
    active: boolean;
  }) => {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
      const c = ref.current;
      if (!c) return;
      const ctx = c.getContext("2d")!;
      ctx.clearRect(0, 0, c.width, c.height);

      // draw bg
      if (backgroundImageURL.complete) {
        ctx.drawImage(backgroundImageURL, 0, 0, c.width, c.height);
      } else {
        backgroundImageURL.onload = () =>
          ctx.drawImage(backgroundImageURL, 0, 0, c.width, c.height);
      }

      // draw tiny rim dot
      ctx.beginPath();
      ctx.arc(c.width * (325 / 643), c.height * (81 / 567), 3, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.fill();

      const drawArrow = (from: XY, to: XY) => {
        const headlen = 6;
        const angle = Math.atan2(to.y - from.y, to.x - from.x);
        ctx.beginPath();
        ctx.moveTo(to.x, to.y);
        ctx.lineTo(
          to.x - headlen * Math.cos(angle - Math.PI / 6),
          to.y - headlen * Math.sin(angle - Math.PI / 6)
        );
        ctx.lineTo(
          to.x - headlen * Math.cos(angle + Math.PI / 6),
          to.y - headlen * Math.sin(angle + Math.PI / 6)
        );
        ctx.lineTo(to.x, to.y);
        ctx.fill();
      };

      const scale = (p: XY): XY => ({
        x: (p.x / 643) * c.width,
        y: (p.y / 567) * c.height,
      });

      phase.forEach((pl) => {
        // player label
        ctx.fillStyle = "#111";
        ctx.font = "bold 12px system-ui, sans-serif";
        const sxy = scale({ x: pl.x, y: pl.y });
        ctx.fillText(pl.label, sxy.x, sxy.y);

        // path
        const drawLines = (pts: XY[], pattern: number[] = []) => {
          if (!pts || pts.length < 2) return;
          ctx.save();
          ctx.setLineDash(pattern);
          ctx.lineWidth = 1.2;
          ctx.strokeStyle = "#111";
          ctx.beginPath();
          const p0 = scale(pts[0]);
          ctx.moveTo(p0.x, p0.y);
          for (let i = 1; i < pts.length; i++) {
            const pi = scale(pts[i]);
            ctx.lineTo(pi.x, pi.y);
          }
          ctx.stroke();
          drawArrow(scale(pts[pts.length - 2]), scale(pts[pts.length - 1]));
          ctx.restore();
        };

        if (pl.path?.length) {
          const pat =
            pl.action === "dribble"
              ? []
              : pl.action === "screen"
              ? [8, 3]
              : pl.action === "shot"
              ? [2, 4]
              : pl.action === "handoff"
              ? [10, 3, 2, 3]
              : pl.action === "pass"
              ? [5, 4]
              : [];
          drawLines(pl.path, pat);
        }
        if (pl.ballPath?.length) {
          const pat =
            pl.ballAction === "shot"
              ? [2, 4]
              : pl.ballAction === "handoff"
              ? [10, 3, 2, 3]
              : [5, 4];
          drawLines(pl.ballPath, pat);
        }
      });
    }, [phase, backgroundImageURL]);

    return (
      <button
        className={`phase-thumb ${active ? "active" : ""}`}
        onClick={() => {
          setPlayers(cloneDeep(phase));
          setCurrentPhaseIndex(idx);
        }}
        title={`Phase ${idx + 1}`}
      >
        <canvas ref={ref} width={128} height={113} />
        <span className="phase-pill">P{idx + 1}</span>
      </button>
    );
  };

  if (workspace_file.type === "PLAY") {
    return (
      <>
        <section className="annotation-wrapper border-1">
          <div className="main-canvas">
            <div className="dflexCenter justify-content-start max-div mt-2 canvas-topbar">
              <Button
                variant="transparent"
                label="Back to Previous"
                icon={<IoArrowBack />}
                onClick={() => navigate(-1)}
                iconLocation="before"
              />
              <div className="ms-auto me-3 c-white f14">
                Phase {phases.length ? currentPhaseIndex + 1 : 0}/
                {phases.length}
              </div>
            </div>

            {/* Phases Preview Strip */}
            <div className="main-can mt-4">
              <div className="main-tool">
                <div className="canvas_workspace_file_footer pretty-toolbar">
                  <div className="">
                    {/* Draw Actions Toolbar */}
                    <div className="expanded-toolbar-content">
                      <div className="toolbar-section draw-actions">
                        <div className="toolbar-group align-items-center">
                          <label className="toolbar-label">Draw:</label>
                          <div className="toolbar-btn d-flex align-items-center">
                            <button
                              className={`action-btn ${
                                selectedAction === "dribble" ? "active" : ""
                              }`}
                              onClick={() => setSelectedAction("dribble")}
                              title="Dribble"
                            >
                              <span>Dribble</span>
                              <TbArrowCurveRight
                                style={{ transform: "rotate(60deg)" }}
                              />
                            </button>
                            <button
                              className={`action-btn ${
                                selectedAction === "cut" ? "active" : ""
                              }`}
                              onClick={() => setSelectedAction("cut")}
                              title="Cut"
                            >
                              <span>Cut</span>
                              <CgArrowLongRight />
                            </button>
                            <button
                              className={`action-btn ${
                                selectedAction === "screen" ? "active" : ""
                              }`}
                              onClick={() => setSelectedAction("screen")}
                              title="Screen"
                            >
                              <span>Screen</span>
                              <span className="t-icon" />
                            </button>
                          </div>
                        </div>

                        <div className="toolbar-group align-items-center mt-3">
                          <label className="toolbar-label">Ball:</label>
                          <div className="toolbar-btn d-flex align-items-center">
                            <button
                              className={`action-btn ${
                                selectedAction === "pass" ? "active" : ""
                              }`}
                              onClick={() => setSelectedAction("pass")}
                              title="Pass"
                            >
                              <span>Pass</span>
                              <HiOutlineDotsHorizontal />
                              <CgChevronRight style={{ marginLeft: -6 }} />
                            </button>
                            <button
                              className={`action-btn ${
                                selectedAction === "handoff" ? "active" : ""
                              }`}
                              onClick={() => setSelectedAction("handoff")}
                              title="Hand-off"
                            >
                              <span>Hand-off</span>
                              <span className="handoff-icon" />
                            </button>
                            <button
                              className={`action-btn ${
                                selectedAction === "shot" ? "active" : ""
                              }`}
                              onClick={() => setSelectedAction("shot")}
                              title="Shot"
                            >
                              <span>Shot</span>
                              <HiOutlineDotsHorizontal />
                              <BiTargetLock style={{ marginLeft: -8 }} />
                            </button>
                            <button
                              className={`action-btn ${
                                selectedAction === "assignBall" ? "active" : ""
                              }`}
                              onClick={() => setSelectedAction("assignBall")}
                              title="Assign Ball"
                            >
                              <span>Assign Ball</span>
                              <CiBasketball />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="toolbar-section player-selection">
                        <h6 className="toolbar-label mt-2 text-start ">
                          Players:
                        </h6>
                        <div className="player-buttons">
                          {availablePlayers.map((p) => (
                            <button
                              key={p.id}
                              onClick={() => selectPlayer(p)}
                              disabled={players.some((pl) => pl.id === p.id)}
                              className={`player-btn ${
                                players.some((pl) => pl.id === p.id)
                                  ? "selected"
                                  : ""
                              }`}
                              title={`Add ${p.label}`}
                            >
                              {p.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* <div className="toolbar-section controls">
                        <button
                          className="control-btn toggle-btn"
                          onClick={toggleCourtLabels}
                          title={showCourtLabels ? "Hide Court Labels" : "Show Court Labels"}
                        >
                          <FaEye />
                        </button>
                      </div> */}
                    </div>

                    <div className="">
                      <button
                        className="dflexCenter c-black cursor-pointer gap-2 workspace_file_zoom"
                        onClick={animateSequence}
                        disabled={animating || !phases.length}
                      >
                        <FaPlay className="f14 c-black" />
                        <p className="f14 c-black">Animate</p>
                      </button>

                      <button
                        className="dflexCenter cursor-pointer gap-2 workspace_file_zoom"
                        onClick={() => resetCanvas()}
                      >
                        <FaEraser className="f14" />
                        <p className="f14">Erase</p>
                      </button>

                      {/* <button
                  className="dflexCenter cursor-pointer gap-2 workspace_file_zoom"
                  onClick={() =>
                    currentPhaseIndex &&
                    setCurrentPhaseIndex((i) => {
                      setPlayers(cloneDeep(phases[i - 1]));
                      return i - 1;
                    })
                  }
                  disabled={currentPhaseIndex === 0}
                >
                  <FaArrowLeft className="f14" />
                </button>

                <button
                  className="dflexCenter cursor-pointer gap-2 workspace_file_zoom"
                  onClick={() =>
                    currentPhaseIndex < phases.length - 1 &&
                    setCurrentPhaseIndex((i) => {
                      setPlayers(cloneDeep(phases[i + 1]));
                      return i + 1;
                    })
                  }
                  disabled={currentPhaseIndex >= phases.length - 1}
                >
                  <FaArrowRight className="f14" />
                </button> */}
                      <div className="d-flex">
                        <span
                          onClick={pastPhases.length ? handleUndo : undefined}
                          className={`icon-btn ${
                            pastPhases.length ? "" : "disabled"
                          }`}
                          title="Undo"
                        >
                          <GrUndo />
                        </span>

                        <span
                          onClick={futurePhases.length ? handleRedo : undefined}
                          className={`icon-btn ${
                            futurePhases.length ? "" : "disabled"
                          }`}
                          title="Redo"
                        >
                          <GrRedo />
                        </span>
                      </div>

                      <div
                        className="dflexCenter cursor-pointer gap-2 workspace_file_zoom mx-2"
                        onClick={handleSavePhase}
                        title="Save Phase"
                      >
                        <FaSave className="f14" />
                        <p className="f14">Save Phase</p>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between">
                      <button
                        className="workspace_file_zoom m-0 gap-1 d-flex align-items-center mx-2"
                        onClick={() => setShowSaveModal(true)}
                      >
                        <FaRegSave className="f14" />
                        <p className="f14">Save Play</p>
                      </button>
                    </div>

                    <div className="d-flex cursor-pointer mx-3 gap-2 workspace_file_zoom speed c-white">
                      <label className="c-black f14">Speed: {speed}%</label>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        step="5"
                        value={speed}
                        onChange={(e) => setSpeed(Number(e.target.value))}
                        style={{ width: "120px" }}
                      />
                    </div>
                    <div className="d-flex px-2">
                      <Button
                        label="Analyze"
                        className="px-2"
                        size="sm"
                        onClick={() => setShowAnalyzeModal(true)}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="can">
                <PlayerCanvas
                  showCourtLabels={showCourtLabels}
                  canvasRef={canvasRef}
                  backgroundImage={backgroundImageURL}
                  players={players}
                  path={path}
                  selectedPlayer={selectedPlayer}
                  selectedAction={selectedAction}
                  startInteraction={startInteraction}
                  handleInteraction={handleInteraction}
                  endInteraction={endInteraction}
                  isAnimatingBall={isAnimatingBall}
                  ballPosition={ballPosition}
                  animating={animating}
                  isAnimatingPaths={isAnimatingPaths}
                  animatedPaths={animatedPaths}
                  animatedPassPaths={animatedPassPaths}
                  showAllPaths={showAllPaths}
                  allPaths={allPaths}
                />
                <div className="play-description-editor mt-3">
                  <div className="desc">
                    <div className="mb-2">
                      <strong>Play Description & Notes:</strong>
                    </div>
                    <TextEditor
                      sportsType="basketball-strategy"
                      strategyName={
                        workspace_file.play?.strategyName ||
                        strategyName ||
                        "Untitled Strategy"
                      }
                      strategyDescription={
                        workspace_file.play?.strategyDescription ||
                        strategyDescription
                      }
                      fallbackName="Pick and Roll Strategy"
                    />
                  </div>
                </div>
              </div>

              <div className="phases-strip">
                {phases.length ? (
                  phases.map((ph, i) => (
                    <PhaseThumb
                      key={i}
                      phase={ph}
                      idx={i}
                      active={i === currentPhaseIndex}
                    />
                  ))
                ) : (
                  <div className="phases-empty">
                    No phases yet. Add players & “Save Phase”.
                  </div>
                )}
              </div>
            </div>
            {/* Text Editor for Play Description */}

            {/* Toolbar */}
          </div>
        </section>

        {/* Save Play Modal */}
        <div
          className={`modal fade ${showSaveModal ? "show d-block" : ""}`}
          tabIndex={-1}
          role="dialog"
        >
          <div className="modal-dialog" role="document">
            <div className="modal-content p-3">
              <Heading
                label="Play Strategy"
                variant="heading3"
                className="mb-3 text-center"
              />
              <Form.Label>Strategy Name</Form.Label>
              <Form.Control
                value={strategyName}
                onChange={(e) => setStrategyName(e.target.value)}
              />
              <Form.Label className="mt-2">Strategy Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={strategyDescription}
                onChange={(e) => setStrategyDescription(e.target.value)}
              />
              <div className="mt-3 d-flex justify-content-end gap-2">
                <Button
                  label="Cancel"
                  onClick={() => setShowSaveModal(false)}
                />
                <Button label="Save" isLoading={saving} onClick={savePlay} />
              </div>
            </div>
          </div>
        </div>

        {/* Analyze Modal */}
        <div
          className={`modal fade ${showAnalyzeModal ? "show d-block" : ""}`}
          tabIndex={-1}
          role="dialog"
        >
          <div className="modal-dialog" role="document">
            <div className="modal-content p-3">
              <Heading
                label={"Play Analysis"}
                variant="heading3"
                className="mb-3 text-center"
              />
              <Heading
                label={workspace_file.play?.strategyName || "Untitled Strategy"}
                variant="heading4"
              />
              <p className={`${Styles.strategyDescription} text-muted mt-2`}>
                {workspace_file.play?.strategyDescription ||
                  "No description available for this strategy."}
              </p>
              <div className="mt-3 d-flex justify-content-end">
                <Button
                  label="Close"
                  onClick={() => setShowAnalyzeModal(false)}
                />
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ---- non-PLAY paths (unchanged behavior) ----
  if (imageExtenions.includes(workspace_file.extension)) {
    return (
      <>
        {isDragging && (
          <div
            style={{
              position: "absolute",
              backgroundColor: "#bdbdbd90",
              color: "#fff",
              padding: 5,
              borderRadius: 5,
              userSelect: "none",
              left: position.x - (IsSidebarOpen ? 440 : 170),
              top: position.y - 100,
              zIndex: 10,
            }}
          >
            Click and Drag to annotate
          </div>
        )}
        <section className="border annotation-wrapper border-1">
          <Annotation
            className="annotaton_container"
            ref={annotationRef}
            src={workspace_file.url}
            annotations={annotations}
            type={PointSelector.type}
            value={annotations}
            onChange={(ann: any) => {
              // @ts-ignore
              setannotation(ann);
              setIsDragging(!Object.keys(ann).length);
            }}
            onSubmit={onSubmit}
            renderHighlight={(e: any) =>
              renderHighlight(e, highlightFileComment, hideAnnotations)
            }
            renderContent={(e: any) => renderContent(e)}
            onCancel={() => {}}
          />
        </section>
      </>
    );
  }

  if (audioExtenions.includes(workspace_file.extension)) {
    return (
      <AudioPlayerMLB
        annotations={annotations}
        audioFile="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/newGrayCourt.png"
      />
    );
  }

  if (videoExtenions.includes(workspace_file.extension)) {
    return (
      <div
        onMouseMove={(e) => {
          const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
          setPosition({
            x: ((e.clientX - rect.x) / rect.width) * 100,
            y: ((e.clientY - rect.y) / rect.height) * 100,
          });
          setIsDragging(true);
        }}
        onMouseLeave={() => setIsDragging(false)}
        className="workspaces_preview_main mt-2"
        style={{ position: "relative", cursor: "pointer" }}
      >
        <video
          ref={videoRef}
          onClick={() => {
            setIsDragging(true);
            videoRef.current?.play();
          }}
          src={workspace_file.url}
          controls
        />
        {annotations.map(
          (a, i) =>
            videoRef.current?.currentTime! >= +a.geometry.duration &&
            videoRef.current?.currentTime! < +a.geometry.duration + 1 && (
              <div
                key={i}
                onClick={() => highlightFileComment(a._id)}
                style={{
                  backgroundColor: "red",
                  height: 20,
                  width: 20,
                  borderRadius: 100,
                  position: "absolute",
                  left: `${a.geometry.x}%`,
                  top: `${a.geometry.y}%`,
                  zIndex: 1,
                }}
              />
            )
        )}
      </div>
    );
  }

  return (
    <DocumentViewer
      url={workspace_file.url}
      extension={workspace_file.extension}
    />
  );
};

export default PreviewFileNBA;

const Box = ({ geometry, style }: any) => (
  <div
    style={{
      ...style,
      position: "absolute",
      left: `${geometry.x}%`,
      top: `${geometry.y}%`,
      height: 20,
      width: 20,
      borderRadius: 100,
      backgroundColor: "var(--primary)",
      borderColor:'var(--primary)',
      zIndex: 1,
    }}
  />
);

function renderHighlight(
  { annotation, active }: any,
  highlightFileComment: any,
  hideAnnotations: boolean
) {
  const { geometry } = annotation;
  if (!geometry || hideAnnotations) return null;
  return (
    <div onClick={() => highlightFileComment(annotation._id)}>
      <Box
        geometry={geometry}
        style={{
          border: "solid 3px red",
          boxShadow: active && "0 0 20px 20px rgba(255,255,255,0.3) inset",
        }}
      />
    </div>
  );
}

function renderContent({ annotation }: any) {
  const { geometry } = annotation;
  return (
    <div
      style={{
        background: "#fff",
        color: "#000",
        padding: 10,
        position: "absolute",
        fontSize: 16,
        left: `${geometry.x + 1}%`,
        top: `${geometry.y + 3}%`,
        borderRadius: 10,
        zIndex: 1,
      }}
    >
      {annotation.data.text}
    </div>
  );
}
