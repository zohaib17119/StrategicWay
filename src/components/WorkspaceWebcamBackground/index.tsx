import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { Dropdown } from "react-bootstrap";
import { HMSVBPlugin, HMSVirtualBackgroundTypes } from "@100mslive/hms-virtual-background";
import { useHMSActions } from "@100mslive/react-sdk";
import { toast } from "react-toastify";
import { IoChevronDown } from "react-icons/io5";
import TooltipCustom from "src/components/common/TooltipCustom";
import Styles from "./styles.module.scss";

const PLUGIN_FRAME_RATE = 15;
type BackgroundMode = "none" | "blur" | "image";

interface IWorkspaceVirtualBackgroundProviderProps {
  children: ReactNode;
  isLocalVideoEnabled: boolean;
}

interface IWorkspaceVirtualBackgroundContext {
  supported: boolean | null;
  busy: boolean;
  mode: BackgroundMode;
  title: string;
  handleMenuSelect: (eventKey: string | null) => void;
  fileInputRef: RefObject<HTMLInputElement | null>;
  handleBackgroundImageFile: (e: ChangeEvent<HTMLInputElement>) => void;
}

const WorkspaceVirtualBackgroundContext = createContext<IWorkspaceVirtualBackgroundContext | null>(null);

export function WorkspaceVirtualBackgroundProvider({ children, isLocalVideoEnabled }: IWorkspaceVirtualBackgroundProviderProps) {
  const hmsActions = useHMSActions();
  const pluginRef = useRef<HMSVBPlugin | null>(null);
  const pluginOnTrackRef = useRef(false);
  const [mode, setMode] = useState<BackgroundMode>("none");
  const [supported, setSupported] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    pluginRef.current = new HMSVBPlugin(HMSVirtualBackgroundTypes.NONE, HMSVirtualBackgroundTypes.NONE);
    const { isSupported: pluginSupported } = pluginRef.current.checkSupport();
    setSupported(pluginSupported);
    return () => { pluginRef.current = null; };
  }, []);

  const handleDetachPlugin = useCallback(async () => {
    const plugin = pluginRef.current;
    if (!plugin || !pluginOnTrackRef.current) return;
    try {
      await hmsActions.removePluginFromVideoTrack(plugin);
    } catch (error) {
      console.log("error", error);
    }
    pluginOnTrackRef.current = false;
    setMode("none");
  }, [hmsActions]);

  const handleAttachIfNeeded = useCallback(async () => {
    const plugin = pluginRef.current;
    if (!plugin || pluginOnTrackRef.current) return;
    await hmsActions.addPluginToVideoTrack(plugin, PLUGIN_FRAME_RATE);
    pluginOnTrackRef.current = true;
  }, [hmsActions]);

  useEffect(() => {
    if (!isLocalVideoEnabled && mode !== "none") {
      void handleDetachPlugin();
    }
  }, [isLocalVideoEnabled, mode, handleDetachPlugin]);

  const handleApplyBlur = useCallback(async () => {
    const plugin = pluginRef.current;
    if (!plugin || supported === false) return;
    if (!isLocalVideoEnabled) {
      toast.info("Turn on your camera to use a background.");
      return;
    }
    setBusy(true);
    try {
      await plugin.setBackground(HMSVirtualBackgroundTypes.BLUR, HMSVirtualBackgroundTypes.BLUR);
      await handleAttachIfNeeded();
      setMode("blur");
    } catch (error) {
      console.log("error", error);
      toast.error("Could not apply background blur.");
    } finally {
      setBusy(false);
    }
  }, [handleAttachIfNeeded, isLocalVideoEnabled, supported]);

  const handleApplyImage = useCallback(
    async (file: File) => {
      const plugin = pluginRef.current;
      if (!plugin || supported === false) return;
      if (!isLocalVideoEnabled) {
        toast.info("Turn on your camera to use a background.");
        return;
      }
      setBusy(true);
      try {
        const url = URL.createObjectURL(file);
        const img = document.createElement("img");
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error("Image load failed"));
          img.src = url;
        });
        await plugin.setBackground(img, HMSVirtualBackgroundTypes.IMAGE);
        await handleAttachIfNeeded();
        setMode("image");
        URL.revokeObjectURL(url);
      } catch (error) {
        console.log("error", error);
        toast.error("Could not apply background image.");
      } finally {
        setBusy(false);
      }
    },
    [handleAttachIfNeeded, isLocalVideoEnabled, supported]
  );

  const handleClearBackground = useCallback(async () => {
    setBusy(true);
    try {
      await handleDetachPlugin();
    } finally {
      setBusy(false);
    }
  }, [handleDetachPlugin]);

  const handleMenuSelect = useCallback(
    (eventKey: string | null) => {
      if (supported === false || busy) return;
      if (eventKey === "none") void handleClearBackground();
      else if (eventKey === "blur") void handleApplyBlur();
      else if (eventKey === "image") fileInputRef.current?.click();
    },
    [busy, handleApplyBlur, handleClearBackground, supported]
  );

  const handleBackgroundImageFile = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (file) void handleApplyImage(file);
    },
    [handleApplyImage]
  );

  const title = mode === "blur" ? "Background: Blur" : mode === "image" ? "Background: Image" : "Background";

  const contextValue = useMemo<IWorkspaceVirtualBackgroundContext>(
    () => ({
      supported,
      busy,
      mode,
      title,
      handleMenuSelect,
      fileInputRef,
      handleBackgroundImageFile,
    }),
    [supported, busy, mode, title, handleMenuSelect, handleBackgroundImageFile]
  );

  return (
    <WorkspaceVirtualBackgroundContext.Provider value={contextValue}>
      {supported !== false && (
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg,image/webp"
          className="d-none"
          onChange={handleBackgroundImageFile}
        />
      )}
      {children}
    </WorkspaceVirtualBackgroundContext.Provider>
  );
}

function useWorkspaceVirtualBackgroundContext() {
  return useContext(WorkspaceVirtualBackgroundContext);
}

function renderBackgroundMenuItems(mode: BackgroundMode) {
  return (
    <>
      <Dropdown.Item eventKey="none" active={mode === "none"}>
        None
      </Dropdown.Item>
      <Dropdown.Item eventKey="blur" active={mode === "blur"}>
        Blur
      </Dropdown.Item>
      <Dropdown.Item eventKey="image" active={mode === "image"}>
        Upload image…
      </Dropdown.Item>
    </>
  );
}

/** Meet-style: small chevron next to Camera — opens background menu only */
export function WorkspaceWebcamBackgroundChevronDesktop({
  isLocalVideoEnabled,
}: {
  isLocalVideoEnabled: boolean;
}) {
  const ctx = useWorkspaceVirtualBackgroundContext();
  if (!ctx || ctx.supported === false) return null;
  const { supported, busy, mode, title, handleMenuSelect } = ctx;

  const bg = isLocalVideoEnabled ? "var(--primary)" : "var(--white-ae)";
  const color = isLocalVideoEnabled ? "var(--white)" : "var(--black)";
  const borderLeft = isLocalVideoEnabled
    ? "1px solid color-mix(in srgb, var(--white) 40%, transparent)"
    : "1px solid var(--borderBottomLines)";

  return (
    <Dropdown onSelect={handleMenuSelect} align="end">
      <Dropdown.Toggle
        variant="outline-secondary"
        id="workspace-vb-chevron-desktop"
        disabled={busy || supported === null}
        className={Styles.cameraVbChevronDesktop}
        title={title}
        aria-label={title}
        style={{
          height: "37px",
          minWidth: "36px",
          color,
          backgroundColor: bg,
          border: "none",
          borderLeft,
        }}
      >
        <IoChevronDown size={18} />
      </Dropdown.Toggle>
      <Dropdown.Menu className={Styles.vbMenu}>{renderBackgroundMenuItems(mode)}</Dropdown.Menu>
    </Dropdown>
  );
}

interface IWorkspaceWebcamBackgroundChevronMobileProps {
  controlBtnClassName: string;
  activeClassName: string;
  inactiveClassName: string;
  isLocalVideoEnabled: boolean;
}

export function WorkspaceWebcamBackgroundChevronMobile({ controlBtnClassName, activeClassName, inactiveClassName, isLocalVideoEnabled }: IWorkspaceWebcamBackgroundChevronMobileProps) {
  const ctx = useWorkspaceVirtualBackgroundContext();
  if (!ctx || ctx.supported === false) return null;
  const { supported, busy, mode, title, handleMenuSelect } = ctx;
  const videoTone = isLocalVideoEnabled ? activeClassName : inactiveClassName;
  const vbTone = mode !== "none" ? activeClassName : videoTone;

  return (
    <TooltipCustom
      content={title}
      tooltipKey="workspace-vb-chevron-mobile"
      placement="top"
      icon={
        <span className="d-inline-flex">
          <Dropdown onSelect={handleMenuSelect} drop="up">
            <Dropdown.Toggle
              variant="light"
              id="workspace-vb-chevron-mobile"
              disabled={busy || supported === null}
              className={`${controlBtnClassName} ${vbTone} ${Styles.cameraVbChevronMobile}`}
              aria-label={title}
            >
              <IoChevronDown size={18} />
            </Dropdown.Toggle>
            <Dropdown.Menu className={Styles.vbMenu}>{renderBackgroundMenuItems(mode)}</Dropdown.Menu>
          </Dropdown>
        </span>
      }
    />
  );
}
