import { useState } from "react";
import "react-quill/dist/quill.snow.css";
import Styles from "./style.module.scss";
import { FiEdit } from "react-icons/fi";
import QuillEditorComponent from "src/components/QuillEditorComponent";
import Button from "src/components/common/Button";
import { LuSave } from "react-icons/lu";
import Heading from "src/components/common/Heading";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";

const TextEditor = ({ playerData, sportsType, textEditorHeading, textEditorHeight }) => {

  const {
      addNotesAction
    } = useSportsRecruitment();

  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(
    playerData?.application?.notes
  );
  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = async () => {
    if (isEditing) {
      try {
        await addNotesAction(playerData?.application?._id, { notes: text });
        setIsEditing(false);
      } catch (error) {
        console.error('Error saving note:', error);
      }
    }
  };

  return (
    <div className={`${Styles.TextEditorContainer}`} style={{ height: textEditorHeight ? textEditorHeight : "400px" }}>
      {!isEditing ? (
        <div className={Styles.TextDisplay}>
          <div className={Styles.addBorderBottom}>
            <Heading
              label={textEditorHeading || "N/A"}
              className="f18 Grpahik Semibold"
            />
          </div>
          <div dangerouslySetInnerHTML={{ __html: text }} />
          <FiEdit className={Styles.editIcon} onClick={handleEditClick} />
        </div>
      ) : (
        <div className={Styles.editorWrapper}>
          <QuillEditorComponent
            value={text}
            defaultValue={text ?? "write Your Thoughts Here"}
            setValue={setText}
            customClass="playersTendenciesEditor"
          />
          <Button
            label="Save"
            variant="transparent"
            onClick={handleSaveClick}
            icon={<LuSave />}
            customClasses="playersEditorSaveBtn"
          />
        </div>
      )}
    </div>
  );
};

export default TextEditor;
