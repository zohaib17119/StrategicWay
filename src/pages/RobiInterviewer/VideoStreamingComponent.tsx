import Styles from "./styles.module.scss";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { jsPDF } from "jspdf";
import { useNavigate } from "react-router-dom";
import Button from 'src/components/common/Button'
let initialScript = false

const VideoStreamingComponent = ({
  mediaStream,
  stream,
  stop,
  startPresentation,
  presentationData,
  loading,
  transcript,
  setTranscript,
}) => {
  const { uploadWorkspaceFile } = useWorkspace();
  const navigate = useNavigate();

  // Predefined workspace and folder details
  const workspaceId = "67f4b999e88d58f3eb8fd3cf";
  const workspaceName = "AI Meetings"; 
  const folderId = "67f51b68eb4de15eb86e06a4";
  const folderName = "Interview Transcripts";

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

    const fileName = `RobiInterviewTranscript_${new Date().toISOString().split('T')[0]}.pdf`;
    return new File([doc.output('blob')], fileName, { type: "application/pdf" });
  };

  // Upload transcript to workspace
  const uploadFileToWorkspace = async () => {
    const file = generatePDF();
    await uploadWorkspaceFile({
      workspace_name: workspaceName,
      workspace_id: workspaceId,
      folder_name: folderName,
      file,
      folderId,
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
              {stream && mediaStream?.current ? (
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <Button
                    label="End Interview"
                    onClick={handleEndInterview}
                    color="createGoal-darkRedBtn"
                  />
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <Button
                    label="Start Interview"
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
