import Styles from "./styles.module.scss";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { jsPDF } from "jspdf";
import { useNavigate } from "react-router-dom";
import Button from 'src/components/common/Button'
let initialScript = false

const VideoStreamingComponent = ({
  mediaStream,
  stream,
  initialized,
  stop,
  startPresentation,
  presentationData,
  sessionLoading,
  loading,
  transcript,
  setTranscript,
  workspaceId,
  workspaceFolderId,
}) => {
  const { uploadWorkspaceFile } = useWorkspace();
  const navigate = useNavigate();


  // Generate transcript PDF
  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(12);
    let yPosition = 10;

    transcript.forEach((entry) => {
      const text = `${entry.speaker}: ${entry.text}`;
      const splitText = doc.splitTextToSize(text, 170);
      doc.text(splitText, 10, yPosition);
      yPosition += splitText.length * 5.5 + 7;
      if (yPosition > 280) {
        doc.addPage();
        yPosition = 10;
      }
    });

    const fileName = `RobiSalesTranscript_${new Date().toISOString().split('T')[0]}.pdf`;
    return new File([doc.output('blob')], fileName, { type: "application/pdf" });
  };

  // Upload transcript to workspace
  const uploadFileToWorkspace = async () => {
    const file = generatePDF();
    await uploadWorkspaceFile({
      workspace_id: workspaceId,
      file,
      folderId: workspaceFolderId,
      type: null,
      isNavigate: false,
    });

    setTranscript([]);
  };

  // Trigger upload when interview ends
  const handleEndInterview = async () => {
    stop(false);
    initialScript = false
    if (transcript.length > 0) {
      await uploadFileToWorkspace();
    }
    navigate('/meeting-thank-you')
  };


  return (
    <>
      <div className={Styles.Video}>
            <video
              poster={presentationData?.videoPoster}
              ref={mediaStream}
              autoPlay
              playsInline
              style={{
                width: "100%",
                objectFit: "cover",
                left: '0',
                top: '0',
              }}
            >
              <track kind="captions" />
            </video>
           
      </div>
      <div className={Styles.BtnWrap}>
              {stream && mediaStream?.current && initialized ? (
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <Button
                    label="End Meeting"
                    onClick={handleEndInterview}
                    isLoading={sessionLoading}
                    color="createGoal-darkRedBtn"
                  />
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <Button
                    label="Start Meeting"
                    isLoading={loading}
                    onClick={() => {
                      startPresentation()
                    }}
                  />
                </div>
              )}
            </div>
    </>
  );
};

export default VideoStreamingComponent;
