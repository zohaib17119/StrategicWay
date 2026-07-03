import { useEffect, useState } from 'react'
import { BiEdit } from "react-icons/bi";
import Styles from "./styles.module.scss";
import { useLearningAI } from 'src/hooks/form/useLearningAI';
import Button from 'src/components/common/Button'
import QuillEditorComponent from "src/components/QuillEditorComponent";
import { useCourse } from "src/hooks/form/useCourse";
import { RxFileText } from 'react-icons/rx';
import { HiOutlinePresentationChartBar } from "react-icons/hi2";
import { useLocation } from 'react-router-dom';


const TabsComponent = ({ isVapiStart = false, lessonTitle, runningScript, changeSlide , presentationData, setSelectedTime }) => {
  const {
    store: {  assigneeData },
    updateAssigneeNoteHook
  } = useLearningAI(null);
  // @ts-ignore Ignoring Warning
  const { getCourse, deleteCourse, updateCourse, store: { course } } = useCourse(null);
  const location = useLocation();


  const [questionText, setQuestionText] = useState("");
  const [notesValue, setNotesValue] = useState("");
  const submitNotes = async () => {
    let notesAssigneeObj = {
      notes: notesValue,
      assigneeId: assigneeData[0]?._id
    }
    await updateAssigneeNoteHook(notesAssigneeObj)
  };

  useEffect(() => {
    if (assigneeData?.length > 0) {
      if ("notes" in assigneeData[0] && typeof assigneeData[0].notes === "string") {
        try {
          let NoteData = JSON.parse(assigneeData[0].notes);
          if (NoteData && typeof NoteData === "object" && 'content' in NoteData) {
            setNotesValue(NoteData.content);
          } else {
            console.error("Invalid JSON structure in notes.");
          }
        } catch (error) {
          console.error("Error parsing notes JSON:", error);
        }
      }
    }
  }, [assigneeData]);


  return (
    <>
      <div style={{ position: 'relative' }}>
        <div className="tabsMainUser avatar">
          <ul className="nav menu nav-pills mb-3" id="pills-tab" role="tablist" >
            <li className="nav-item" role="presentation">
              <button
                className="nav-link active"
                id="pills-slides-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-slides"
                type="button"
                role="tab"
                aria-controls="pills-slides"
                aria-selected="false"
                >
                <HiOutlinePresentationChartBar /> Slides
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button
                className={` nav-link `}
                id="pills-myNotes-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-myNotes"
                type="button"
                role="tab"
                aria-controls="pills-myNotes"
                aria-selected="false"
              >
                <BiEdit /> My Notes
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button
                className="nav-link"
                id="pills-questionsAnswers-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-questionsAnswers"
                type="button"
                role="tab"
                aria-controls="pills-questionsAnswers"
                aria-selected="false"
              >
                <RxFileText /> Transcript
              </button>
            </li>

          </ul>


          <div className="tab-content" id="pills-tabContent">
            <div className="tab-pane fade show active mb-4" id="pills-slides" role="tabpanel" aria-labelledby="pills-slides-tab" >
              <div className={Styles.Slides}>
                {presentationData?.slidesImages.map((slide: string, index: number) => {
                  
                  return (
                    <>
                      <div key={index} className={Styles.Slide} onClick={() => {
                        let time = presentationData?.slidesTime[index + 1]
                        setSelectedTime(time)
                        changeSlide(index + 1)
                      }}>
                        <img fetchPriority="high" decoding="async"src={slide} alt="slide image" />
                        <p>{index + 1}</p>
                      </div>
                    </>
                  );
                })}
              </div>
            </div>
            <div className={`tab-pane fade mb-3 `} id="pills-myNotes" role="tabpanel" aria-labelledby="pills-myNotes-tab" >
              <QuillEditorComponent
                value={notesValue}
                setValue={setNotesValue}
                placeholder="Notes Value"
              />
              <div className="text-right mt-2">
                <Button label="Save Notes" onClick={submitNotes} />
              </div>
            </div>
            <div className="tab-pane fade mb-4" id="pills-questionsAnswers" role="tabpanel" aria-labelledby="pills-questionsAnswers-tab" >
              <div className={Styles.askMian}>
                <textarea
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Transcript"
                  value={lessonTitle.length > 0 && !isVapiStart ? runningScript : ""}
                ></textarea>
              </div>
              <div className={Styles.answerBox}>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TabsComponent