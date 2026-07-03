import { useEffect, useRef, useState, useCallback } from "react";
import Hls from "hls.js";
import styles from "./styles.module.scss";
type MinimalVideoPlayerProps = {
  url: string;
  posterUrl?: string;
  viewcountReached?: boolean;
  setViewcountReached?: (value: boolean) => void;
  progressReached?: boolean;
  setProgressReached?: (value: boolean) => void;
};

export default function MinimalVideoPlayer({
  url,
  posterUrl,
  // optional external milestone controls
  viewcountReached,
  setViewcountReached,
  progressReached,
  setProgressReached,
}: MinimalVideoPlayerProps) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const hlsRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [seeking, setSeeking] = useState(false);

  // --- internal fallbacks for optional props ---
  const [internalViewcount, setInternalViewcount] = useState(false);
  const [internalProgress, setInternalProgress] = useState(false);

  const hasViewcount = typeof viewcountReached === "boolean" && typeof setViewcountReached === "function";
  const hasProgress = typeof progressReached === "boolean" && typeof setProgressReached === "function";

  // effective state/setters (external if provided, internal fallback otherwise)
  const viewcount = hasViewcount ? viewcountReached : internalViewcount;
  const setViewcount = hasViewcount ? setViewcountReached : setInternalViewcount;

  const progress = hasProgress ? progressReached : internalProgress;
  const setProgress = hasProgress ? setProgressReached : setInternalProgress;

  // --- initialize video source ---
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !url) return;

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
    video.removeAttribute("src");

    if (url.endsWith(".m3u8")) {
      if (Hls.isSupported()) {
        const hls = new Hls();
        hlsRef.current = hls;
        hls.loadSource(url);
        hls.attachMedia(video);
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = url; // Safari
      }
    } else {
      video.src = url; // MP4 fallback
    }

    // reset milestone state when source changes
    setViewcount(false);
    setProgress(false);
  }, [url]);

  // --- progress monitoring ---
  const checkThresholds = useCallback(() => {
    const v = videoRef.current;
    if (!v || !v.duration || !Number.isFinite(v.duration)) return;

    const pct = v.currentTime / v.duration;

    if (pct >= 0.2 && !viewcount) {
      setViewcount(true);
    }
    if (pct >= 0.9 && !progress) {
      setProgress(true);
    }
  }, [viewcount, progress, setViewcount, setProgress]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onLoaded = () => {
      setDuration(v.duration || 0);
      setCurrent(v.currentTime || 0);
      checkThresholds();
    };
    const onTime = () => {
      if (!seeking) {
        setCurrent(v.currentTime || 0);
        checkThresholds();
      }
    };
    const onSeeked = () => checkThresholds();
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    v.addEventListener("loadedmetadata", onLoaded);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("seeked", onSeeked);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);

    return () => {
      v.removeEventListener("loadedmetadata", onLoaded);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("seeked", onSeeked);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, [seeking, checkThresholds]);

  // --- UI logic ---
  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  }, []);

  const goFullscreen = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen?.();
    else el.requestFullscreen?.();
  }, []);

  const fmt = (t = 0) => {
    t = Math.max(0, Math.floor(t));
    const h = Math.floor(t / 3600);
    const m = Math.floor((t % 3600) / 60);
    const s = t % 60;
    const mm = m.toString().padStart(2, "0");
    const ss = s.toString().padStart(2, "0");
    return h > 0 ? `${h}:${mm}:${ss}` : `${m}:${ss.padStart(2, "0")}`;
  };

  const progressPct = duration ? (current / duration) * 100 : 0;

  const onSeekStart = () => setSeeking(true);
  const onSeek = (e) => {
    if (!duration) return;
    const percent = Number(e.target.value);
    const t = (percent / 100) * duration;
    setCurrent(t);
  };
  const onSeekEnd = (e) => {
    const v = videoRef.current;
    if (!duration || !v) return setSeeking(false);
    const percent = Number(e.target.value);
    const t = (percent / 100) * duration;
    v.currentTime = t;
    setCurrent(t);
    setSeeking(false);
    checkThresholds();
  };

  return (
    <div
      ref={containerRef}
      className={`${styles.playerWrapper} ${!playing ? styles.showControls : ""}`}
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        className={styles.video}
        poster={posterUrl}
        controls={false}
        playsInline
        preload="metadata"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
      />

      <div className={styles.controls} onClick={(e) => e.stopPropagation()}>
        <div className={styles.progressBar}>
          <div className={styles.progressTrack} />
          <div className={styles.progressPlayed} style={{ width: `${progressPct}%` }} />
          <input
            className={styles.progressInput}
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={progressPct}
            onMouseDown={onSeekStart}
            onTouchStart={onSeekStart}
            onChange={onSeek}
            onMouseUp={onSeekEnd}
            onTouchEnd={onSeekEnd}
            aria-label="Seek"
          />
        </div>

        <div className={styles.left}>
          <button onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
            {playing ? "Pause" : "Play"}
          </button>
        </div>

        <div className={styles.right}>
          <span className={styles.timer}>
            {fmt(current)} / {fmt(duration)}
          </span>
          <button onClick={goFullscreen} aria-label="Fullscreen">
            Fullscreen
          </button>
        </div>
      </div>
    </div>
  );
}
