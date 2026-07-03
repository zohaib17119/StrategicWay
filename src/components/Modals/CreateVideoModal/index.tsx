/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useRef, useEffect } from "react";
import Button from 'src/components/common/Button'
import { Modal } from "react-bootstrap";
import cameraPermissionManager from "src/utils/cameraPermissionManager";
import "./styles.css";

const CreateVideoModal = (props: any) => {
  const { title, onHide, show, onStop } = props;
  const mimeType = 'video/webm; codecs="opus,vp8"';
  const [permission, setPermission] = useState(false);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const liveVideoFeed = useRef<HTMLVideoElement | null>(null);
  const [recordingStatus, setRecordingStatus] = useState("inactive");
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [videoChunks, setVideoChunks] = useState<Blob[]>([]);
  const [recordingDuration, setRecordingDuration] = useState(0);
  let timer;
  useEffect(() => {
    if (show) {
      getCameraPermission();
    } else {
      stopRecording();
    }
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
        setStream(null);
        setPermission(false);
      }
    };
  }, [show]);

  const getCameraPermission = async () => {
    if ("MediaRecorder" in window) {
      try {
        // First check permission without requesting
        let hasPermission = await cameraPermissionManager.checkCameraPermission();
        
        if (!hasPermission) {
          // Only request permission if not already granted
          hasPermission = await cameraPermissionManager.requestCameraPermission();
        }
        
        if (hasPermission) {
          const constraints = {
            audio: true,
            video: true,
          };

          const mediaStream = await navigator.mediaDevices.getUserMedia(
            constraints
          );

          setPermission(true);
          setStream(mediaStream);

          if (liveVideoFeed.current) {
            liveVideoFeed.current.srcObject = mediaStream;
            liveVideoFeed.current.play();
          }
        } else {
          console.error("Camera permission denied");
          alert("Camera permission is required to record video.");
        }
      } catch (err) {
        console.error("Error accessing media devices:", err);
        alert(err.message);
      }
    } else {
      alert("The MediaRecorder API is not supported in your browser.");
    }
  };

  const startRecording = () => {
    if (!stream) {
      console.error("Stream is not initialized");
      return;
    }

    try {
      const media = new MediaRecorder(stream, { mimeType });
      mediaRecorder.current = media;
      updateRecordingDuration('start');

      const localVideoChunks: Blob[] = [];
      mediaRecorder.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          localVideoChunks.push(event.data);
        }
      };

      mediaRecorder.current.onstop = () => {
        const videoBlob = new Blob(localVideoChunks, { type: mimeType });
        const file = new File([videoBlob], "recorded_video.webm", {
          type: "video/webm",
        });
        if (typeof onStop === "function") {
          onStop("video", file);
          onHide();
        }
        updateRecordingDuration('stop');
        setRecordingDuration(0);
        setVideoChunks([]);
      };

      mediaRecorder.current.start();
      setRecordingStatus("recording");
      setVideoChunks(localVideoChunks);
    } catch (err) {
      console.error("Error starting MediaRecorder:", err);
      alert("Failed to start recording. Please try again.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && recordingStatus === "recording") {
      mediaRecorder.current.stop();
      setRecordingStatus("inactive");
    }

    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
      setPermission(false);
    }
  };
  const updateRecordingDuration = (durationStatus) => {
    if (durationStatus === 'start') {
      timer = setInterval(() => {
        setRecordingDuration(recordingDuration => recordingDuration + 1);
      }, 1000);
    } else if (durationStatus === 'stop') {
      clearInterval(timer);
      setRecordingDuration(0);
    }
  };
  let minutes = Math.floor(recordingDuration / 60);
  let seconds = recordingDuration % 60;
  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      backdrop="static"
      className="VideoModal"
    >
      <Modal.Header closeButton>
        <Modal.Title className="VideoModalHeader" >{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="video-player">
          <video ref={liveVideoFeed} autoPlay ></video>
        </div>
        <div className="Recordingtimer">{`${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds}`}</div>
      </Modal.Body>
      <Modal.Footer className="justify-content-center w-100">
        <Button
          variant="filled"
          label={"Start"}
          color="secondary"
          size="medium"
          type="button"
          onClick={startRecording}
          disable={recordingStatus === "recording" || !permission}
        />
        <Button
          variant="filled"
          label={"Stop"}
          color="primary"
          size="medium"
          type="button"
          onClick={stopRecording}
          disable={recordingStatus !== "recording"}
        />
      </Modal.Footer>
    </Modal>
  );
};

export default CreateVideoModal;
