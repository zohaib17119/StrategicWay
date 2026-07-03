/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRef, useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import { PiPlayCircleBold } from "react-icons/pi";
interface IVideoBox {
  setWatched?: any,
  setProgrssWatched?: any,
  source: any,
  variant?: string,
  poster?: any,
  controls?: any
}
const VideoBox = ({ setWatched, setProgrssWatched, ...props }: IVideoBox) => {
  const [totalTimeWatched, setTotalTimeWatched] = useState(0);
  const videoRef = useRef(null);
  const lastTimeRef = useRef(null);
  const twenty_percent_of_video = 20 * (videoRef?.current?.duration / 100)
  const ninety_percent_of_video = 90 * (videoRef?.current?.duration / 100)
  const [isIconVisible, setIsIconVisible] = useState(true);
  const handleIconClick = () => {
    setIsIconVisible(false);
  };

  useEffect(() => {
    setTotalTimeWatched(0);
    const handleTimeUpdate = () => {
      if (lastTimeRef.current != null) {
        const elapsed = videoRef.current.currentTime - lastTimeRef.current
        setTotalTimeWatched((prev) => prev + elapsed)
      }
      lastTimeRef.current = videoRef.current.currentTime
    }
    videoRef.current.addEventListener("timeupdate", handleTimeUpdate)
    return () => {
      document.removeEventListener("timeupdate", handleTimeUpdate)
    }
  }, [props.source])

  const handlePlay = () => {
    lastTimeRef.current = videoRef.current.currentTime;
  }
  const handlePause = () => {
    lastTimeRef.current = null;
  }
  const handleSeeked = () => {
    lastTimeRef.current = videoRef.current.currentTime;
  }


  // NORMAL VIEW COUNT ON 20% WATCHED VIDEO 
  useEffect(() => {
    if (setWatched === undefined) return;
    if (Math.round(totalTimeWatched) === Math.round(twenty_percent_of_video)) {
      setWatched(true);
    } else {
      setWatched(false);
    }
  }, [totalTimeWatched, props.source])


  useEffect(() => {
    if (setProgrssWatched === undefined) return;
    if (Math.round(totalTimeWatched) === Math.round(ninety_percent_of_video)) {
      setProgrssWatched(true);
    } else {
      setProgrssWatched(false);
    }
  }, [totalTimeWatched, props.source])

  useEffect(() => {
    videoRef.current?.load();
  }, [props.source]);

  return (
    <div className={`${Styles.expvideo} ${Styles.uploadMain} ${Styles[props.variant]}`}>
       {isIconVisible && (
      <div className={Styles.videoIconContainer}>
          <PiPlayCircleBold className={Styles.videoIcon} onClick={handleIconClick}/>
        </div>
      )}
      <video ref={videoRef} poster={props.poster} controls={props.controls}
        onPlay={handlePlay} onPause={handlePause} onSeeked={handleSeeked}
      >
        <source src={typeof props.source == 'object' ? URL.createObjectURL(props.source) : props.source} />
        
      </video>
    </div>
  );
};

export default VideoBox;