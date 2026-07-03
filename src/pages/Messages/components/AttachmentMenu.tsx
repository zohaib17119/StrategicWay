import Styles from "../styles.module.scss";
import { HiOutlineVideoCamera } from "react-icons/hi";
import { AiOutlineAudio } from "react-icons/ai";
import { useState, useRef } from "react";
import { toast } from "react-toastify";
import AudioWave from "./AudioWave";

const AttachmentMenu = ({ menuToggle }: { menuToggle: Function }) => {
  const [recordingDuration, setRecordingDuration] = useState(0);
  const mediaStream = useRef(null);
  const mediaRecorder = useRef(null);
  const chunks = useRef([]);
  const startTime = useRef(null);
  const pauseTime = useRef(null); // Add a useRef for pause time
  const [isRecording, setIsRecording] = useState(false);

  let timer;

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStream.current = stream;
      mediaRecorder.current = new MediaRecorder(stream);

      updateRecordingDuration('start');

      mediaRecorder.current.onstop = () => {
        const recordedBlob = new Blob(chunks.current, { type: 'audio/mp3' });
        const file = new File([recordedBlob], 'recorded_audio.mp3', {
          type: 'audio/mp3',
        });
        menuToggle('audio', file);
        resetRecording();
        updateRecordingDuration('stop');
      };

      if (pauseTime.current !== null) {
        startTime.current += Date.now() - pauseTime.current; // Adjust start time if resumed from pause
        pauseTime.current = null;
      } else {
        startTime.current = Date.now();
      }

      mediaRecorder.current.start();

      mediaRecorder.current.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.current.push(e.data);
        }
      };
    } catch (error) {
      toast.error('Error accessing microphone');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current) {
      if (mediaRecorder.current.state === 'recording') {
        mediaRecorder.current.stop();
      } else if (mediaRecorder.current.state === 'paused') {
        mediaRecorder.current.resume(); // Resume recording first
        mediaRecorder.current.onresume = () => { // Add a handler for when recording is resumed
          mediaRecorder.current.stop(); // Stop recording after resuming
        };
      }
    }
  
    if (mediaStream.current) {
      mediaStream.current.getTracks().forEach((track) => track.stop());
    }
  };

  const updateRecordingDuration = (durationStatus) => {
    if(durationStatus == 'start') {
      timer = setInterval(() => {
        setRecordingDuration(recordingDuration => recordingDuration + 1);
      }, 1000);
    } else if(durationStatus == 'stop') {
      clearInterval(timer);
    }
  };

  const resetRecording = () => {
    setRecordingDuration(0);
    startTime.current = null;
    pauseTime.current = null;
    chunks.current = [];
  };
  let minutes = Math.floor(recordingDuration / 60);
  let seconds = recordingDuration % 60;


  return (
    <>
      <span className="cursor-pointer" style={{ display: "flex", position:"relative"}}>
      {isRecording && ( <div className={Styles.RecoredWave}> 
        <AudioWave />
        <span>{`${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds}`}</span>
      </div>)}
      {!isRecording && (
        <div className="mx-2" onClick={() => { startRecording(); setIsRecording(true); }}>
          
          <AiOutlineAudio className={Styles.MainMegIconStyle} />
        </div>
      )}
      {isRecording && (
        <div className="mx-2" onClick={() => { stopRecording(); setIsRecording(false); }}>
          <AiOutlineAudio className={Styles.StopMegIconStyle} />
        </div>
      )}
        <div className="mx-2" onClick={() => menuToggle("video")}>
          <HiOutlineVideoCamera className={Styles.MainMegIconStyle} />
        </div>
      </span>
      {/* <span className="cursor-pointer">
        <Dropdown placement="top">
          <Dropdown.Toggle
            variant="Info"
            className="asset-uploading-dropdown px-0"
          >
            <ImAttachment className={Styles.MainMegIconStyle} />
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item onClick={() => menuToggle("image")}>
              Upload image
            </Dropdown.Item>
            <Dropdown.Item
              onClick={() =>
                menuToggle(
                  ".pdf,application/pdf,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                )
              }
            >
              Upload document
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </span> */}
    </>
  );
};

export default AttachmentMenu;
