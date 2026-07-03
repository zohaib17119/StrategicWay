import { useEffect, useMemo, useState } from "react";
import { Modal, Form, Alert } from "react-bootstrap"; 
import Button from 'src/components/common/Button'
import Styles from "./style.module.scss";
import cameraPermissionManager from "src/utils/cameraPermissionManager";
import { use100Ms } from "src/hooks/use100Ms";

interface IWorkspaceJoinModal {
  show: boolean;
  setShow: (param: boolean) => void;
  handleClick: () => void;
}

const WorkspaceJoinModal = ({show,setShow,handleClick,}: IWorkspaceJoinModal) => {
  const [cameraSources, setCameraSources] = useState([]);
  const [microphoneSources, setMicrophoneSources] = useState([]);
  const [speakerSources, setSpeakerSources] = useState([]);
  const [selectedCamera, setCamera] = useState(null);
  const [selectedMic, setMic] = useState(null);
  const [selectedSpeaker, setSpeaker] = useState(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [micPermGranted, setMicPermGranted] = useState<boolean>(false);
  const saveEnabled = useMemo(() => !!selectedMic?.deviceId && !!selectedSpeaker?.deviceId && micPermGranted, [selectedMic, selectedSpeaker, micPermGranted]);
  const { isConnected, updateAudioDevice, updateVideoDevice, updateOutputDevice } = use100Ms();

  const persistWorkspaceMediaConfig = (updates: { mic?: any; camera?: any; speaker?: any }) => {
    const raw = localStorage.getItem("workspaceMediaConfig");
    const saved = raw ? JSON.parse(raw) : {};
    const next = { ...saved };
    if (Object.prototype.hasOwnProperty.call(updates, "mic")) {
      if (updates.mic) {
        next.mic = updates.mic;
      } else {
        delete next.mic;
      }
    }
    if (Object.prototype.hasOwnProperty.call(updates, "camera")) {
      if (updates.camera) {
        next.camera = updates.camera;
      } else {
        delete next.camera;
      }
    }
    if (Object.prototype.hasOwnProperty.call(updates, "speaker")) {
      if (updates.speaker) {
        next.speaker = updates.speaker;
      } else {
        delete next.speaker;
      }
    }
    localStorage.setItem("workspaceMediaConfig", JSON.stringify(next));
  };

  const handleClose = () => {
    stopCamera();
    setCamera(null);
    setMic(null);
    setSpeaker(null);
    setErrorMsg("");
    setShow(false);
  };

  const stopCamera = () => {
    if (stream) {
      const tracks = stream.getTracks();
      tracks.forEach((track) => track.stop());
      setStream(null);
    }
  };

  const startCameraPreview = async (deviceId: string | null) => {
    try {
      let hasPermission = await cameraPermissionManager.checkCameraPermission();
      if (!hasPermission) hasPermission = await cameraPermissionManager.requestCameraPermission();
      if (!hasPermission) {
        console.error("Camera permission denied");
        return;
      }

      if (deviceId) {
        const newStream = await navigator.mediaDevices.getUserMedia({
          video: { deviceId },
          audio: true,
        });
        stopCamera();
        setStream(newStream);
        const videoElement = document.getElementById(
          "cameraPreview"
        ) as HTMLVideoElement;
        if (videoElement) {
          videoElement.srcObject = newStream;
        }
      } else if (show) {
        const newStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        stopCamera();
        setStream(newStream);
        const videoElement = document.getElementById(
          "cameraPreview"
        ) as HTMLVideoElement;
        if (videoElement) {
          videoElement.srcObject = newStream;
        }
        fetchDeviceSources();
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
    }
  };

  const handleCameraChange = async (event: React.ChangeEvent<HTMLSelectElement>) => {
    const deviceId = event.target.value;
    if (!deviceId) {
      setCamera(null);
      persistWorkspaceMediaConfig({ camera: null });
      stopCamera();
      return;
    }
    const name = event.target.options[event.target.selectedIndex].text;
    setCamera({ name, deviceId });
    persistWorkspaceMediaConfig({ camera: { name, deviceId } });
    startCameraPreview(deviceId);
    if (isConnected) {
      await updateVideoDevice(deviceId);
    }
  };

  const fetchMicrophoneSources = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const microphones = devices.filter(
        (device) => device.kind === "audioinput"
      );
      setMicrophoneSources(microphones);
    } catch (error) {
      console.error("Error fetching microphone sources:", error);
    }
  };

  const fetchCameraSources = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const cameras = devices.filter((device) => device.kind === "videoinput");
      setCameraSources(cameras);
    } catch (error) {
      console.error("Error fetching camera sources:", error);
    }
  };

  const fetchSpeakerSources = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const speakers = devices.filter((device) => device.kind === "audiooutput");
      setSpeakerSources(speakers);
    } catch (error) {
      console.error("Error fetching speaker sources:", error);
    }
  };

  const fetchDeviceSources = () => {
    fetchCameraSources();
    fetchMicrophoneSources();
    fetchSpeakerSources();
  };

  const handleCameraDropdownClick = async () => {
    try {
      let hasPermission = await cameraPermissionManager.checkCameraPermission();
      if (!hasPermission) hasPermission = await cameraPermissionManager.requestCameraPermission();
      if (hasPermission) {
        const devices = await navigator.mediaDevices.enumerateDevices();
        setCameraSources(devices.filter((d) => d.kind === "videoinput"));
      } else {
        console.warn("Camera permission denied by user.");
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
    }
  };

  const handleMicDropdownClick = async () => {
    try {
      let hasPermission = await cameraPermissionManager.checkMicrophonePermission();
      if (!hasPermission) hasPermission = await cameraPermissionManager.requestMicrophonePermission();
      setMicPermGranted(hasPermission); 
      if (hasPermission) {
        const devices = await navigator.mediaDevices.enumerateDevices();
        setMicrophoneSources(devices.filter((d) => d.kind === "audioinput"));
      } else {
        console.error("Microphone permission denied");
      }
    } catch (error) {
      console.error("Error fetching microphone sources:", error);
    }
  };

  const handleSpeakerDropdownClick = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      setSpeakerSources(devices.filter((d) => d.kind === "audiooutput"));
    } catch (error) {
      console.error("Error fetching speaker sources:", error);
    }
  };

  const handleSpeakerChange = async (event: React.ChangeEvent<HTMLSelectElement>) => {
    const deviceId = event.target.value;
    if (!deviceId) {
      setSpeaker(null);
      persistWorkspaceMediaConfig({ speaker: null });
      return;
    }
    const name = event.target.options[event.target.selectedIndex].text;
    const choice = { name, deviceId };
    setSpeaker(choice);
    persistWorkspaceMediaConfig({ speaker: choice });
    if (isConnected) {
      await updateOutputDevice(deviceId);
    }
  };

  const handleMicChange = async (event: React.ChangeEvent<HTMLSelectElement>) => {
    const deviceId = event.target.value;
    if (!deviceId) {
      setMic(null);
      persistWorkspaceMediaConfig({ mic: null });
      return;
    }
    const name = event.target.options[event.target.selectedIndex].text;
    const choice = { name, deviceId };
    setMic(choice);
    persistWorkspaceMediaConfig({ mic: choice });
    if (isConnected) {
      await updateAudioDevice(deviceId);
    }
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!micPermGranted) {
      setErrorMsg("Please allow Microphone access to continue.");
      return;
    }
    if (!selectedMic?.deviceId) {
      setErrorMsg("Please select a Microphone to continue.");
      return;
    }
    if (!selectedSpeaker?.deviceId) {
      setErrorMsg("Please select a Speaker/Headphone to continue.");
      return;
    }

    persistWorkspaceMediaConfig({
      camera: selectedCamera || null,
      mic: selectedMic || null,
      speaker: selectedSpeaker || null
    });

    handleClick();
    handleClose();
  };

  const checkCameraConfig = async () => {
    try {
      const localStorageSettings = localStorage.getItem("workspaceMediaConfig");
      if (!localStorageSettings) return;

      const config = JSON.parse(localStorageSettings);
      const devices = await navigator.mediaDevices.enumerateDevices();
      const cameras = devices.filter((device) => device.kind === "videoinput");
      const microphones = devices.filter((device) => device.kind === "audioinput");
      const speakers = devices.filter((device) => device.kind === "audiooutput");

      if (config.camera) {
        const matchedCamera = cameras.find((device) => device.deviceId === config.camera?.deviceId);
        if (matchedCamera?.deviceId) {
          const cameraChoice = {
            name: matchedCamera.label || config.camera?.name || "Default Camera",
            deviceId: matchedCamera.deviceId
          };
          setCamera(cameraChoice);
          if (show) startCameraPreview(matchedCamera.deviceId);
        } else {
          setCamera(null);
          persistWorkspaceMediaConfig({ camera: null });
          stopCamera();
        }
      }

      if (config.mic) {
        const matchedMic = microphones.find((device) => device.deviceId === config.mic?.deviceId);
        if (matchedMic?.deviceId) {
          setMic({
            name: matchedMic.label || config.mic?.name || "Default Microphone",
            deviceId: matchedMic.deviceId
          });
        } else {
          setMic(null);
          persistWorkspaceMediaConfig({ mic: null });
        }
      }

      if (config.speaker) {
        const matchedSpeaker = speakers.find((device) => device.deviceId === config.speaker?.deviceId);
        if (matchedSpeaker?.deviceId) {
          setSpeaker({
            name: matchedSpeaker.label || config.speaker?.name || "Default Speaker",
            deviceId: matchedSpeaker.deviceId
          });
        } else {
          setSpeaker(null);
          persistWorkspaceMediaConfig({ speaker: null });
        }
      }
    } catch (error) {
      console.error("Failed to restore workspace media config", error);
    }
  };

  useEffect(() => {
    if (show) checkCameraConfig();
  }, [show]);

  useEffect(() => {
    if (!show) return;
    fetchDeviceSources();
  }, [show]);

  // Refresh device lists when user connects/disconnects devices (e.g. Bluetooth AirPods)
  useEffect(() => {
    if (!show) return;
    const mediaDevices = typeof navigator !== "undefined" ? navigator.mediaDevices : undefined;
    if (!mediaDevices || typeof mediaDevices.addEventListener !== "function") return;

    const handleDeviceChange = () => {
      fetchDeviceSources();
    };
    mediaDevices.addEventListener("devicechange", handleDeviceChange);
    return () => {
      mediaDevices.removeEventListener("devicechange", handleDeviceChange);
    };
  }, [show]);

  useEffect(() => {
    return () => stopCamera();
  }, []);

  useEffect(() => {
    const onGranted = async () => {
      setMicPermGranted(true); 
      const devices = await navigator.mediaDevices.enumerateDevices();
      setCameraSources(devices.filter((d) => d.kind === "videoinput"));
      setMicrophoneSources(devices.filter((d) => d.kind === "audioinput"));
    };
    window.addEventListener("workspace-media-permission-granted", onGranted);
    return () => window.removeEventListener("workspace-media-permission-granted", onGranted);
  }, []);

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      dialogClassName={`${Styles.width_550}`}
      contentClassName={`${Styles.modalBody}`}
    >
      <Modal.Header closeButton>
        <Modal.Title>Workspace Media Config</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {errorMsg && <Alert variant="warning" className="mb-3">{errorMsg}</Alert>}

        <div>
          <section>
            {selectedCamera ? <h3 className="my-2">Preview</h3> : ""}
            {selectedCamera ? (
              <video
                id="cameraPreview"
                autoPlay
                playsInline
                className="rounded"
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
              />
            ) : (
              <div
                style={{ height: "200px", width: "100%", background: "#efefef" }}
                className="rounded d-flex align-items-center justify-content-center"
              >
                <span className="p-2">Select Camera Device (optional)</span>
              </div>
            )}
          </section>

          <section className="my-3" style={{ width: "100%" }}>
            <h3>Settings</h3>

            {/* CAMERA (optional) */}
            <Form.Select
              onChange={handleCameraChange}
              onClick={handleCameraDropdownClick}
              onFocus={handleCameraDropdownClick}
              className="my-3"
              value={selectedCamera?.deviceId || ""}
              aria-label="Camera Source"
            >
              <option value="">Select Camera Source (optional)</option>
              {cameraSources?.map((source) =>
                source?.deviceId && (
                  <option
                    key={source.deviceId}
                    value={source.deviceId}
                    className="text-dark"
                  >
                    {source?.label || `Camera (${source.deviceId.slice(-6)})`}
                  </option>
                )
              )}
            </Form.Select>

            {/* MICROPHONE (required) */}
            <Form.Select
              onChange={handleMicChange}
              value={selectedMic?.deviceId || ""}
              className="my-3"
              aria-label="Microphone Source"
              onClick={handleMicDropdownClick}
              onFocus={handleMicDropdownClick}
            >
              <option value="">Select Microphone Source (required)</option>
              {microphoneSources.map((source) =>
                source?.deviceId && (
                  <option
                    key={source.deviceId}
                    value={source.deviceId}
                    className="text-dark"
                  >
                    {source.label || `Mic (${source.deviceId.slice(-6)})`}
                  </option>
                )
              )}
            </Form.Select>
            {/* ✅ Helper text */}
            {!micPermGranted && (
              <small className="text-muted">Microphone permission is required to continue.</small>
            )}

            {/* SPEAKER / AUDIO OUTPUT (optional) */}
            <Form.Select
              onChange={handleSpeakerChange}
              value={selectedSpeaker?.deviceId || ""}
              className="my-3"
              aria-label="Speaker Source"
              onClick={handleSpeakerDropdownClick}
              onFocus={handleSpeakerDropdownClick}
            >
              <option value="">Select Speaker / Headphones (required)</option>
              {speakerSources.map((source) =>
                source?.deviceId && (
                  <option
                    key={source.deviceId}
                    value={source.deviceId}
                    className="text-dark"
                  >
                    {source.label || `Output (${source.deviceId.slice(-6)})`}
                  </option>
                )
              )}
            </Form.Select>
            {!selectedSpeaker?.deviceId && (
              <small className="text-muted">Speaker or headphone selection is required.</small>
            )}
          </section>
        </div>

        {/* ✅ Submit must be on the form element to catch Enter key and prevent default */}
        <form onSubmit={onSubmit}>
          <div className={Styles.uploadPostBtn}>
            <Button
              label="Save"
              type="submit"
              customClasses={`${Styles.postBtn}`}
              disabled={!saveEnabled} // ✅ BLOCK save until mic ok
            />
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default WorkspaceJoinModal;
