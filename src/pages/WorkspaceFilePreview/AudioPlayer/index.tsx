/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useMemo, useState } from "react";
import ReactWavesOriginal, { Regions as RegionsOriginal } from "@dschoon/react-waves";

// ✅ TYPE FIX for React 18:
const ReactWaves = ReactWavesOriginal as unknown as React.FC<any>;
const Regions = RegionsOriginal as unknown as React.FC<any>;

import { FaPause, FaPlay, FaFastBackward, FaFastForward } from "react-icons/fa";
import { BiVolumeFull, BiVolumeMute } from "react-icons/bi";
import moment from "moment";
import Button from 'src/components/common/Button'
import { AnnotationComment } from "src/types/workspace";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useDispatch } from "react-redux";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import { SendMessageToUsers } from "src/types/notification";
import { sendUserNotificationAction } from "src/store/apps/notification";
import uniq from "lodash/uniq";
import { useAuth } from "src/hooks/useAuth";
import { useSearchParams } from "react-router";

interface IAudioPlayerProps {
  audioFile?: string;
  customContainerClasses?: string;
  waveCustomClasses?: string;
  waveHeight?: number;
  showCommentButton?: boolean;
  annotations: AnnotationComment[];
}

const AudioPlayer = ({
  audioFile,
  customContainerClasses,
  waveCustomClasses,
  waveHeight = 440,
  showCommentButton = true,
  annotations = [],
}: IAudioPlayerProps) => {
  const { addComment, highlightFileComment } = useWorkspace();
    const { user } = useAuth();
  const workspace_file = useAppSelector((state: RootState) => state.Workspace.workspace_file);
  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);

  const dispatch = useDispatch<AppDispatch>();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [Volume, setVolume] = useState(0.5);
  const [mute, setMute] = useState(false);
  const [param] = useSearchParams();
  const fileId = param.get("file_id");

  //   ANNOTATION WORK START FROM HERE
  const [comment, setComment] = useState("");
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  // comments regions
  const [regions, setRegion] = useState([]);
  const [loading, setLoading] = useState(false);

  // show annotation form
  const [isShow, setIsShow] = useState(false);
  const [audioRef, setAudioRef] = useState(null);
  // on region click
  const handleRegionClick = (e) => {
    highlightFileComment(e?.originalArgs?.[0]?.id);
  };

  const handleSeek = (time: number) => {
    setCurrentTime(time);
  };

  const handleVolumeChange = (event: any) => {
    setVolume(event.target.value);
  };

  useEffect(() => {
    setRegion(annotations);
    if (annotations.length < regions.length) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }
  }, [annotations]);

  useEffect(() => {
    if (Volume == 0) return setMute(true);
    setMute(false);
  }, [Volume]);

  useEffect(() => {
    if (mute) return setVolume(0);
    setVolume(1);
  }, [mute]);

  const onSubmit = async () => {
    if (!comment) {
      alert("Please enter a comment");
    } else {
      const data: AnnotationComment = {
        data: {
          id: new Date().valueOf(),
          text: comment,
          type: "Audio",
        },
        geometry: {
          height: 5,
          width: 5,
          duration: currentTime?.toString(),
          type: "RECTANGLE",
          x: 0,
          y: 0,
        },
      };

      const payload = {
        workspaceId: workspace_file.workspaceId,
        fileId: workspace_file._id,
        annotation: data,
      };
      const response = await addComment(payload)

      if (response) {
        const CoHostAndParticipants = workspace?.workspacesession?.participants?.map((el) => {
          return el?._id
        })
        const FilterWorkspacePeoples = uniq([...CoHostAndParticipants, workspace?.host]).filter((el) => el !== user?._id)
        const notification: SendMessageToUsers = {
          userIds: FilterWorkspacePeoples,
          type: "notification",
          title: `Workspace Audio Comment Added`,
          notificationMessage: `added a new annotation in ${workspace_file?.name}`,
          body: `added a new annotation in ${workspace_file?.name}`,
          isInApp: true,
          isPush: true,
          isSilent: false,
          button_action: {
                    url: `/workspacesfile/preview?file_id=${fileId}&workspace_id=${response?.payload?.data?.workspaceId}`,
                    buttonText: "View File",
                },
          inAppRedirect: `/workspacesfile/preview?file_id=${fileId}&workspace_id=${response?.payload?.data?.workspaceId}`,
          icon: "",
          sound: "sound",
          click_action: ""
        };
        dispatch(sendUserNotificationAction(notification));
        setComment("");
      }
      setIsShow(false);
      setComment("");
      setIsPlaying(true);
    }
  };

  const memoizedRegions = useMemo(() => {
    return annotations.map((val) => {
      const duration = parseInt(val.geometry.duration) || 0;
      return {
        id: val._id,
        start: duration > 0 ? duration - 1 : duration,
        end: duration,
        data: { comment: val.data.text },
        color: 'rgb(35 148 174 / 55%)',
        drag: false,
        resize: false,
      };
    });
  }, [annotations]);

  return (
    <div className={`${customContainerClasses}`}>
      {/* Annotation Form */}
      {isShow && (
        <div
          style={{
            backgroundColor: "#fff",
            minHeight: "100px",
            minWidth: "200px",
            borderRadius: 10,
            position: "absolute",
            userSelect: "none",
            left: "40" + "%",
            top: "30" + "%",
            zIndex: 10,
            boxShadow:
              "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)",
          }}
        >
          <textarea
            placeholder="Enter Comment"
            onChange={(e) => setComment(e.target.value)}
            style={{
              margin: 5,
              minWidth: "200px",
              fontSize: 15,
              padding: 10,
              border: "none",
              outline: "none",
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              border: "1px",
            }}
          >
            <button onClick={onSubmit}>save</button>
            <button
              onClick={() => {
                setComment("");
                setIsPlaying(true);
                setIsShow(false);
              }}
            >
              cancel
            </button>
          </div>
        </div>
      )}
      {audioFile ? (
        <div>
          {!loading ? (
            <>
              <ReactWaves
                audioFile={audioFile}
                className={`waves w-100 cursor-pointer ${waveCustomClasses}`}
                options={{
                  barWidth: 2,
                  cursorWidth: 1,
                  height: waveHeight,
                  hideScrollbar: true,
                  progressColor: "#333",
                  responsive: true,
                  waveColor: "#999",
                  mediaControls: true,
                }}
                playing={isPlaying}
                onPosChange={handleSeek}
                volume={Volume}
                onReady={(wavesurfer: any) => setAudioRef(wavesurfer)}
              >
                <Regions
                  onSingleRegionIn={(e) => { }}
                  onRegionClick={handleRegionClick}
                  onRegionLeave={() => { }}
                  regions={memoizedRegions}
                />
              </ReactWaves>
            </>
          ) : (
            <div>Loading...</div>
          )}
        </div>
      ) : (
        ""
      )}
      <div className="dflexCenter justify-content-between mt-2">
        <div className="dflexCenter gap-2">
          <button
            className="play_pause_Btn f20"
            type="button"
            onClick={() => audioRef?.wavesurfer?.skipBackward(5)}
          >
            {<FaFastBackward />}
          </button>

          <button
            className="play_pause_Btn f20"
            type="button"
            onClick={handlePlayPause}
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>

          <button
            className="play_pause_Btn f20"
            type="button"
            onClick={() => {
              if (audioRef.wavesurfer) {
                audioRef.wavesurfer.skipForward(5);
              }
            }}
          >
            {<FaFastForward />}
          </button>

          <div>{moment.utc(currentTime * 1000).format("HH:mm:ss")}</div>
          <button className="f24" onClick={() => setMute(!mute)}>
            {mute ? <BiVolumeMute /> : <BiVolumeFull />}
          </button>
          <input
            className="cursor-pointer"
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={Volume}
            onChange={handleVolumeChange}
          />
        </div>
        <div>
          {showCommentButton && (
            <Button
              label={"Add Comment"}
              onClick={() => {
                setIsShow(true);
                setIsPlaying(false);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;

