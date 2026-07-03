import { useState, useEffect } from "react";
import AudioPlayer, { RHAP_UI } from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";
import { IoPlay } from "react-icons/io5";
import { MdFastForward, MdFastRewind } from "react-icons/md";
import Heading from "src/components/common/Heading";
import { Spinner } from "react-bootstrap";

const EssityAudioPlayer = ({ recordingurl }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (recordingurl) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [recordingurl]);

  const handleCanPlay = () => {
    setLoading(false);
  };

  return (
    <>
      {recordingurl ? (
        <div className="MyaudioPlayer mt-3">
          {loading && (
            <div className="d-flex justify-content-center mt-2">
              <Spinner animation="border" />
            </div>
          )}
          <AudioPlayer
            src={recordingurl}
            onPlay={() => {}}
            onCanPlay={handleCanPlay}
            customProgressBarSection={[
              RHAP_UI.PROGRESS_BAR,
              RHAP_UI.CURRENT_TIME,
              RHAP_UI.DURATION,
            ]}
            customVolumeControls={[]}
            customAdditionalControls={[]}
            customIcons={{
              play: <IoPlay className="c-black" />,
              forward: <MdFastForward className="c-black" />,
              rewind: <MdFastRewind className="c-black" />,
            }}
            layout={"stacked"}
          />
        </div>
      ) : (
        <Heading
          className="graphik-light c-gray d-flex justify-content-center mt-2"
          label={"No Audio Found"}
          variant="heading4"
        />
      )}
    </>
  );
};

export default EssityAudioPlayer;
