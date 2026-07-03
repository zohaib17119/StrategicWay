
import { useEffect, useState, useCallback, memo } from 'react';
import { BiEdit } from "react-icons/bi";
import Styles from "./styles.module.scss";
import { useLearningAI } from 'src/hooks/form/useLearningAI';
import Button from 'src/components/common/Button'
import QuillEditorComponent from "src/components/QuillEditorComponent";

import { RxFileText } from 'react-icons/rx';
import { HiOutlinePresentationChartBar } from "react-icons/hi2";
import SlideComponent from './SlideComponent';
import { usePresentationDisruption } from 'src/hooks/form/usePresentationDisruption';

const TabsComponent = ({ changeSlide, slideIndex }) => {
  const {
    store: { videosList, presentationType },
    regenerateAudio
  } = usePresentationDisruption(null);


  const {
    store: { assigneeData = [] },
    updateAssigneeNoteHook
  } = useLearningAI(null);

  const [notesValue, setNotesValue] = useState('');

  /*  -------- Handlers -------- */
  const submitNotes = useCallback(async () => {
    if (!assigneeData[0]?._id) return;
    const notesAssigneeObj = {
      notes: notesValue,
      assigneeId: assigneeData[0]._id
    };
    await updateAssigneeNoteHook(notesAssigneeObj);
  }, [notesValue, assigneeData, updateAssigneeNoteHook]);

  /*  -------- Effects -------- */
  useEffect(() => {
    const current = assigneeData[0];
    if (!current?.notes || typeof current.notes !== 'string') return;

    try {
      const parsed = JSON.parse(current.notes);
      if (parsed?.content) setNotesValue(parsed.content);
    } catch (err) {
      console.error('Error parsing notes JSON:', err);
    }
  }, [assigneeData]);


  return (
    <div style={{ position: 'relative' }}>
      <div className="tabsMainUser avatar">
        {/* ---------- Tabs Header ---------- */}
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
              className="nav-link"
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

        {/* ---------- Tabs Body ---------- */}
        <div className="tab-content" id="pills-tabContent">
          
          <div className="tab-pane fade show active mb-4" id="pills-slides" role="tabpanel" aria-labelledby="pills-slides-tab" >
            <div className={Styles.Slides}>
              {videosList.map((slide, index) => (
                <SlideComponent
                  key={slide.id || index}
                  slide={slide}
                  index={index}
                  changeSlide={changeSlide}
                  selectedIndex={slideIndex}
                  presentationType={presentationType}
                  videosList={videosList}
                  regenerateAudio={regenerateAudio}
                />
              ))}
            </div>
          </div>

         
          <div className="tab-pane fade mb-3" id="pills-myNotes" role="tabpanel" aria-labelledby="pills-myNotes-tab" >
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
                style={{ width: '100%' }}
                readOnly
                placeholder="Transcript"
              />
            </div>
            <div className={Styles.answerBox} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(TabsComponent);
