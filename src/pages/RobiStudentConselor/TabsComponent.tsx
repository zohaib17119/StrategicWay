import { useEffect, useState, useRef } from "react";
import Styles from "./styles.module.scss";
import Button from 'src/components/common/Button'
import { RxFileText } from "react-icons/rx";
import { jsPDF } from "jspdf";
import { BiSolidSave } from "react-icons/bi";
import Heading from "src/components/common/Heading";
import CommonModal from "src/components/Modals/CommonModal";
import SelectOne from "src/components/common/Form/SelectOne";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useInboxChat } from "src/hooks/form/useInboxChat";
import { toast } from "react-toastify";
import { cleanTranscript } from "src/utils/text"
import { RootState, useAppSelector } from "src/store";

const RobiIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/robi-black-icon.png";
const UserIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/user.png";

interface ITabsComponent {
  transcript: { speaker: string; text: string }[];
  setTranscript?: (transcript: { speaker: string; text: string }[]) => void;
}

const TabsComponent = ({transcript, setTranscript}: ITabsComponent) => {

  const [showSelectWorkspaceModal, setShowSelectWorkspaceModal] = useState(false)
  const [selectedWrokspace, setSelectedWorkspace] = useState(null);
  const [workspaceFolderList, setWorkspaceFolderList] = useState([]);
  const [selectedWrokspaceFolder, setSelectedWrokspaceFolder] = useState(null);
  const [isLoading, setisLoading] = useState('idle');
  const { getWorkspaces, uploadWorkspaceFile} = useWorkspace()
  const workspaces = useAppSelector((state: RootState) => state.Workspace.workspaces);
  const { getWorkspaceFolderInfoById } = useInboxChat();
  const transcriptRef = useRef(null);

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(12);
    let yPosition = 10;
    let lastSpeaker = "";
    transcript.forEach((entry) => {
      const speakerIcon = entry.speaker === "Robbie" ? RobiIcon : UserIcon;
      if (lastSpeaker !== entry.speaker) { yPosition += 6; }
      doc.addImage(speakerIcon, 'PNG', 10, yPosition, 10, 10);
      const text = `${entry.speaker}: ${entry.text}`;
      const splitText = doc.splitTextToSize(text, 170);
      doc.text(splitText, 30, yPosition + 7);
      yPosition += splitText.length * 5.5 + 7;
      if (yPosition > 280) {
        doc.addPage();
        yPosition = 10;
      }
      lastSpeaker = entry.speaker;
    });
    const pdfBlob = doc.output('blob');
    const today = new Date();
    const fileName = `RobiCounselorTranscript_${today.toISOString().split('T')[0]}.pdf`;
    return new File([pdfBlob], fileName, { type: 'application/pdf' });
  };
  
  const fetchFoldersByWorkspaceId = async (id) => {
    const workspaceFolders = await getWorkspaceFolderInfoById(id);
    setWorkspaceFolderList(workspaceFolders)
};

useEffect(() => {
  if (!selectedWrokspace?._id) return
  fetchFoldersByWorkspaceId(selectedWrokspace?._id)
}, [selectedWrokspace?._id])

  const uploadFileToWorkspace = async () => {
    setisLoading('pending')
    const file = generatePDF();
    await uploadWorkspaceFile({
        workspace_name: selectedWrokspace?.title,
        workspace_id: selectedWrokspace?._id,
        folder_name: selectedWrokspaceFolder?.name,
        file: file,
        folderId: selectedWrokspaceFolder?._id,
        type: null,
        isNavigate: false
    });
    setisLoading('success')
    setShowSelectWorkspaceModal(false)
    setSelectedWorkspace(null)
    setSelectedWrokspaceFolder(null)
    setTranscript([]);
    toast.success("File uploaded to workspace");
}

useEffect(() => {
  if(transcript?.length > 0){
    getWorkspaces("")
  }
  }, [])

  return (
    <>
      <div className="mt-4">
        {transcript?.length > 0 && (
          <>
            <div className="d-flex justify-content-between">
              <div className="d-flex align-items-center gap-1">
                <RxFileText className="f22 graphik-reg" />{" "}
                <Heading className="f24 graphik-reg" label="Transcript" />
              </div>
              <div className="d-flex align-items-center">
                <BiSolidSave className="f24" />
                <Button
                  variant="transparent"
                  className="c-black f16"
                  label="Save"
                  onClick={() => setShowSelectWorkspaceModal(true)}
                />
              </div>
            </div>
            <div className={Styles.transcript} ref={transcriptRef}>
              {transcript.map((entry, index) => (
                <div key={index}>
                  <div className="d-flex robiTranscriptText gap-3 f16 graphik-reg mb-4 align-items-start">
                    {entry?.speaker === "Robbie" ? (
                      <img fetchPriority="high" decoding="async"src={RobiIcon} alt="Robbie" />
                    ) : (
                      <img fetchPriority="high" decoding="async"src={UserIcon} alt="User" />
                    )}
                   {cleanTranscript(entry?.text)}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <CommonModal
          show={showSelectWorkspaceModal}
          setShow={(e) => setShowSelectWorkspaceModal(e)}
          backdrop="static"
          size="w-600"
          header=" "
          Component={
            <>
              <div className="mb-4">
                <SelectOne
                  value={selectedWrokspace}
                  options={workspaces}
                  onChange={(e) => setSelectedWorkspace(e)}
                  placeholder="Choose a Workspace"
                  noOptionMessage="Workspace does not exists"
                />
              </div>
              <div className="mt-4">
                <SelectOne
                  value={selectedWrokspaceFolder}
                  options={workspaceFolderList}
                  onChange={(e) => setSelectedWrokspaceFolder(e)}
                  placeholder="Choose a Folder"
                  noOptionMessage="Folder does not exists"
                />
              </div>
              <div className=" d-flex justify-content-end pt-4">
                <Button
                  label="Save"
                  color="primary"
                  isLoading={isLoading === "pending"}
                  disable={ !selectedWrokspaceFolder?._id || isLoading === "pending" || transcript?.length == 0 }
                  onClick={uploadFileToWorkspace}
                />
              </div>
            </>
          }
        />
    </>
  );
};

export default TabsComponent;
