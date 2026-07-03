import { useEffect, useState, useRef, type Dispatch, type SetStateAction } from "react";
import Styles from "./styles.module.scss";
import Button from 'src/components/common/Button'
import { RxFileText, RxCross2 } from "react-icons/rx";
import { jsPDF } from "jspdf";
import { BiSolidSave } from "react-icons/bi";
import Heading from "src/components/common/Heading";
import CommonModal from "src/components/Modals/CommonModal";
import SelectOne from "src/components/common/Form/SelectOne";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useInboxChat } from "src/hooks/form/useInboxChat";
import { toast } from "react-toastify";
import { useLearningAI } from "src/hooks/form/useLearningAI";
import { cleanTranscript } from "src/utils/text"
import { AiOutlineUpload } from "react-icons/ai";
import UploadFileModal from "src/components/Modals/UploadFileModal";
import { useTutorAI } from "src/hooks/form/useTutorAI";
import { RootState, useAppSelector } from "src/store";
import axios from "axios";
import { RiEyeLine } from "react-icons/ri";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import type { TranscriptEntry, VisualStep } from "./types";
import { Col, Row } from "react-bootstrap";
import TranscriptViewer from "src/components/FormatTranscript";
import CroppedImageComponent from "src/components/CroppedImageComponent";
import TutorDraggableModal from "src/components/Modals/TutorDraggableModal";

const RobiIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/RobiAiLogo.png";

const UserIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/user.png";
const RobiI = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/ROBIColorIconSvg.svg";

interface ITabsComponent {
  transcript: TranscriptEntry[];
  setTranscript?: (transcript: TranscriptEntry[]) => void;
  generateKnowledgebaseHandler: any,
  sessionLoading: any
  mediaStream: any,
  stream: any,
  initialized: any,
  handleLLM: any,
  stop: any,
  loading: any,
  setLoading: any,
  paramQuestion: any,
  setExtractUploadedFile: Dispatch<SetStateAction<string>>,
  askHeygenQuestion?: (questionText: string) => Promise<void> | void,
}

const TabsComponent = ({
  transcript,
  setTranscript,
  generateKnowledgebaseHandler,
  mediaStream,
  stream,
  sessionLoading,
  initialized,
  stop,
  paramQuestion,
  loading,
  setLoading,
  setExtractUploadedFile,
  handleLLM,
  askHeygenQuestion
}: ITabsComponent) => {
  const [showSelectWorkspaceModal, setShowSelectWorkspaceModal] = useState(false)
  const [selectedWrokspace, setSelectedWorkspace] = useState(null);
  const [workspaceFolderList, setWorkspaceFolderList] = useState([]);
  const [selectedWrokspaceFolder, setSelectedWrokspaceFolder] = useState(null);
  const [showUploadFileModal, setShowUploadFileModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setisLoading] = useState('idle');
  const { getWorkspaces, uploadWorkspaceFile } = useWorkspace()
  const { getWorkspaceFolderInfoById } = useInboxChat();
  const transcriptRef = useRef<HTMLDivElement | null>(null);
  const [question, setQuestion] = useState('')
  const questionInputRef = useRef<HTMLTextAreaElement | null>(null)
  const [stepViewer, setStepViewer] = useState<{ transcriptIndex: number; currentStep: number } | null>(null)
  const [showStepModal, setShowStepModal] = useState(false)
  const lastAutoOpenedRef = useRef<number | null>(null)


  const workspaces = useAppSelector((state: RootState) => state.Workspace.workspaces);

  const { store } = useTutorAI(null)

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;

    if (!file) {
      setSelectedFile(null);
      return;
    }

    const allowedMimeTypes = new Set([
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ]);
    const allowedExtensions = ['.pdf', '.doc', '.docx', '.txt'];
    const lowerCaseName = file.name.toLowerCase();
    const hasAllowedExtension = allowedExtensions.some((ext) => lowerCaseName.endsWith(ext));

    if (!allowedMimeTypes.has(file.type) && !hasAllowedExtension) {
      event.target.value = '';
      setSelectedFile(null);
      toast.error('Only PDF, DOC, DOCX, or TXT files are supported.');
      return;
    }

    setSelectedFile(file);
  };

  const handleClearFile = () => {
    setSelectedFile(null);
  };

  const adjustQuestionHeight = () => {
    if (!questionInputRef.current) return;
    const element = questionInputRef.current;
    element.style.height = 'auto';
    element.style.height = `${element.scrollHeight}px`;
  };

  const handleSend = async () => {
    if (!selectedFile) {
      toast.error("Please select a file to upload.");
      return;
    }
    setIsUploading(true);
    try {
      let data = new FormData();
      data.append('file', selectedFile); // selectedFile wo hi File object hai jo screenshot me dikh raha hai
      let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: 'https://robifaststretegic.azurewebsites.net/api/v1/utilities/pdf-text-extractor',
        headers: {
          'accept': 'application/json',
          // ⚠️ Browser me getHeaders() nahi hota, axios khud headers set karega
        },
        data: data
      };
      let response = await axios.request(config)
      const extractedText = response?.data?.data?.text || ""
      setQuestion(extractedText)
      setExtractUploadedFile(extractedText)
      requestAnimationFrame(adjustQuestionHeight)
      // upload file code here
      setShowUploadFileModal(false)
      setSelectedFile(null);
    } catch (err) {
      console.error("Error sending file:", err);
      setShowUploadFileModal(false)
      toast.error("Failed to upload file.");
    } finally {
      setIsUploading(false);
    }
  };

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
    const fileName = `RobiTutorTranscript_${today.toISOString().split('T')[0]}.pdf`;
    return new File([pdfBlob], fileName, { type: 'application/pdf' });
  };

  const activeEntry: TranscriptEntry | undefined = stepViewer ? transcript[stepViewer.transcriptIndex] : undefined;
  const activeSteps: VisualStep[] | null | undefined = activeEntry?.steps ?? null;
  const currentStep: VisualStep | undefined = activeSteps && activeSteps.length > 0 && stepViewer
    ? activeSteps[Math.min(stepViewer.currentStep, activeSteps.length - 1)]
    : undefined;
  const currentStepIndex = stepViewer?.currentStep ?? 0;
  const totalSteps = activeSteps?.length ?? 0;

  useEffect(() => {
    if (!stepViewer) return;
    const entry = transcript[stepViewer.transcriptIndex];
    if (!entry || !entry.steps || entry.steps.length === 0) {
      setStepViewer(null);
      setShowStepModal(false);
      return;
    }

    if (stepViewer.currentStep >= entry.steps.length) {
      setStepViewer({ transcriptIndex: stepViewer.transcriptIndex, currentStep: entry.steps.length - 1 });
    }
  }, [stepViewer, transcript]);

  useEffect(() => {
    if (transcript.length === 0) {
      lastAutoOpenedRef.current = null;
    }
  }, [transcript.length]);

  const openStepViewer = (transcriptIndex: number) => {
    setStepViewer({ transcriptIndex, currentStep: 0 });
    setShowStepModal(true);
  };

  const closeStepViewer = () => {
    setShowStepModal(false);
    setStepViewer(null);
  };

  const goToPreviousStep = () => {
    if (!stepViewer) return;
    setStepViewer((prev) =>
      prev && prev.currentStep > 0
        ? { transcriptIndex: prev.transcriptIndex, currentStep: prev.currentStep - 1 }
        : prev
    );
  };

  const goToNextStep = () => {
    if (!stepViewer) return;
    const entry = transcript[stepViewer.transcriptIndex];
    if (!entry?.steps) return;

    setStepViewer((prev) =>
      prev && prev.currentStep < entry.steps!.length - 1
        ? { transcriptIndex: prev.transcriptIndex, currentStep: prev.currentStep + 1 }
        : prev
    );
  };

  useEffect(() => {
    if (!transcript.length) return;
    const lastIndex = transcript.length - 1;
    const entry = transcript[lastIndex];

    if (
      entry?.speaker === "Robbie" &&
      Array.isArray(entry.steps) &&
      entry.steps.length > 0 &&
      !entry.stepsFetching &&
      lastAutoOpenedRef.current !== lastIndex
    ) {
      lastAutoOpenedRef.current = lastIndex;
      setStepViewer({ transcriptIndex: lastIndex, currentStep: 0 });
      setShowStepModal(true);
    }
  }, [transcript]);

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
    if (transcript?.length > 0) {
      getWorkspaces("")
    }
    return () => {
      setQuestion('')
      setExtractUploadedFile('')
      stop()
    }
  }, [])
  useEffect(() => {
    if (paramQuestion?.length > 0) {
      console.log('param question...', paramQuestion)
      setQuestion(paramQuestion)
      generateKnowledgebaseHandler(paramQuestion)
      requestAnimationFrame(adjustQuestionHeight)
    }
  }, [paramQuestion])

  useEffect(() => {
    adjustQuestionHeight()
  }, [question])

  useEffect(() => {
    adjustQuestionHeight()
  }, [])



  return (
    <>
      <div className="mt-4">
        <div className="d-flex justify-content-between mt-1">
          <div>
            <Button
              variant="filled"
              label="Upload a File"
              size="medium"
              prefixicon={<AiOutlineUpload />}
              color="outlined"
              customClasses="bg-white"
              onClick={() => setShowUploadFileModal(true)}
            />
          </div>
          <div>
            {stream && mediaStream?.current && initialized ? (
              <div>
                <Button
                  label="Solve"
                  isLoading={store.status == 'pending' ? true : false}
                  disable={store.status == 'pending' ? true : false}
                  color="primary"
                  onClick={async () => {
                    const trimmedQuestion = question.trim()
                    if (!trimmedQuestion) {
                      toast.error("You must enter a problem before asking Heygen.")
                      return
                    }
                    handleLLM(trimmedQuestion)
                  }}
                />
                <Button
                  label="Stop / Ask New"
                  isLoading={store.status == 'pending' ? true : false}
                  disable={store.status == 'pending' ? true : false}
                  color="primary"
                  onClick={() => {
                    stop()
                  }}
                />
              </div>
            ) : (
              <Button
                label="Solve"
                isLoading={loading ? true : false}
                color="primary"
                onClick={() => {
                  setLoading(true)
                  if (question.length > 0) {
                    generateKnowledgebaseHandler(question)
                  } else {
                    setLoading(false)
                    toast.success("You must enter a problem to start the conversation. ");
                  }
                }}
              />
            )}
          </div>
        </div>
        <div className="mt-2">
          <div className={Styles.TutorProblemInputBox}>
            <img fetchPriority="high" decoding="async" src={RobiI} alt="Logo" />
            <textarea
              ref={questionInputRef}
              name="question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Enter Problem Here"
              onInput={adjustQuestionHeight}
            />
          </div>
        </div>

        {!transcript?.length ? null : <>
          <div className="d-flex justify-content-between mt-2">
            <div className="d-flex align-items-center gap-1">
              <RxFileText className="f22 graphik-reg" />
              <Heading className="f24 graphik-reg" label="Show Work" />
            </div>
            <div className="d-flex align-items-center">
              <Button
                color="primary"
                prefixicon={<BiSolidSave className="f24" />}
                className=" f16"
                label="Save"
                onClick={() => setShowSelectWorkspaceModal(true)}
              />
            </div>
          </div>
          <div className={Styles.transcript} ref={transcriptRef}>
            <div className={Styles.transcriptChild} >
              {transcript?.map((entry, index) => {
                const hasSteps = Array.isArray(entry.steps) && entry.steps.length > 0;
                const isLoadingSteps = entry.stepsFetching && !hasSteps;
                const isActive = stepViewer?.transcriptIndex === index;

                return (
                  <div key={index} className={Styles.transcriptRow}>
                    <div className="d-flex robiTranscriptText gap-3 f16 graphik-reg mb-4 align-items-start">
                      {entry?.speaker === "Robbie" ? <img fetchPriority="high" decoding="async" src={RobiIcon} alt="Robbie" className={Styles.RobiLogoSmall} />
                        : <img fetchPriority="high" decoding="async" src={UserIcon} alt="User" />}
                      {/* {entry?.text} */}
                      <TranscriptViewer transcript={cleanTranscript(entry?.text)} />
                      {/* {} */}
                    </div>
                    {entry?.speaker === "Robbie" ? (
                      <div className={Styles.stepControls}>
                        {isLoadingSteps ? (
                          <span className={Styles.stepLoader} aria-label="Loading steps" />
                        ) : hasSteps ? (
                          <span
                            role="button"
                            aria-label="View steps"
                            className={`${Styles.stepIcon} ${isActive ? Styles.stepIconActive : ""}`}
                            onClick={() => openStepViewer(index)}
                          >
                            <RiEyeLine />
                          </span>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </>}
      </div>
      <CommonModal
        show={showSelectWorkspaceModal}
        setShow={(e) => setShowSelectWorkspaceModal(e)}
        backdrop="static"
        size="w-600"
        header=" "
        draggable
        Component={
          <>
            <div className="mb-4">
              <SelectOne
                value={selectedWrokspace}
                options={workspaces}
                onChange={(e) => setSelectedWorkspace(e)}
                placeholder="Choose a Workspace"
                noOptionMessage="Workspace does not exist"
              />
            </div>
            <div className="mt-4">
              <SelectOne
                value={selectedWrokspaceFolder}
                options={workspaceFolderList}
                onChange={(e) => setSelectedWrokspaceFolder(e)}
                placeholder="Choose a Folder"
                noOptionMessage="Folder does not exist"
              />
            </div>
            <div className=" d-flex justify-content-end pt-4">
              <Button
                label="Save"
                color="primary"
                isLoading={isLoading === "pending"}
                disable={!selectedWrokspaceFolder?._id || isLoading === "pending" || transcript?.length == 0}
                onClick={uploadFileToWorkspace}
              />
            </div>
          </>
        }
        
      />
      <UploadFileModal
        show={showUploadFileModal}
        onHide={() => setShowUploadFileModal(false)}
        handleFileChange={handleFileChange}
        selectedFile={selectedFile}
        handleSend={handleSend}
        isUploading={isUploading}
        handleClearFile={handleClearFile}
      />
      <TutorDraggableModal
        show={showStepModal && !!currentStep}
        setShow={(visible) => {
          if (!visible) {
            closeStepViewer();
          } else {
            setShowStepModal(true);
          }
        }}
        backdrop="static"
        allowBodyScroll={true}
        size="w-600"
        header=" "
        customClasses="tutor-booker-modal"
        Component={currentStep ? (
          <div className={Styles.stepModalContent}>
            <div className={Styles.stepViewerHeader}>
              <span>Step {currentStepIndex + 1} of {totalSteps}</span>
              <span
                role="button"
                aria-label="Close step viewer"
                className={Styles.closeStepViewer}
                onClick={closeStepViewer}
              >
                {/* <RxCross2 /> */}
              </span>
            </div>
            <div className={Styles.stepViewerBody}>
              <div className={Styles.stepExplanation}>{currentStep?.explanation}</div>
              {currentStep?.wolfram_query ? (
                <div className={Styles.stepQuery}>
                  Query: <span>{currentStep.wolfram_query}</span>
                </div>
              ) : null}
              {currentStep?.wolfram_query ? (
                <div className={Styles.stepImageWrap} >
                  <CroppedImageComponent query={currentStep.wolfram_query} />
                </div>
              ) : null}
            </div>
            {totalSteps > 1 ? (
              <div className={Styles.stepViewerNav}>
                <span
                  role="button"
                  aria-label="Previous step"
                  className={`${Styles.navArrow} ${currentStepIndex === 0 ? Styles.navArrowDisabled : ""}`}
                  onClick={goToPreviousStep}
                >
                  <IoIosArrowBack />
                </span>
                <span
                  role="button"
                  aria-label="Next step"
                  className={`${Styles.navArrow} ${currentStepIndex >= (totalSteps - 1) ? Styles.navArrowDisabled : ""}`}
                  onClick={goToNextStep}
                >
                  <IoIosArrowForward />
                </span>
              </div>
            ) : null}
          </div>
        ) : null}
      />
    </>
  );
};

export default TabsComponent;
