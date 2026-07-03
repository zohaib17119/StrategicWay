import { useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import { TbEdit } from "react-icons/tb";
import IconButton from "src/components/common/IconButton";
import { camelCaseString } from "src/utils/camelCase";
import Button from 'src/components/common/Button'
import { domainConfig } from "src/hooks/useDomainConfig";

function EditableAnswer(props: { submitAnswer?: (setDisabled: (param: boolean) => void) => void, answer: string, questionTitle: string, isUpperCase : boolean, setAns: (param: string) => void }) {
  const [disabled, setDisabled] = useState(true);
  const [originalAnswer, setOriginalAnswer] = useState(props.answer);
  const [editedAnswer, setEditedAnswer] = useState(props.answer);
  const textareaRef = useRef(null);

  const showPlaceHolders = (title: string) => {
    if (!title) return "";

    if (title.includes("Target")) {
      return `This is where ${domainConfig.brandName} will put their ${title}`;
    }

    if (title.includes("Mission")) {
      return `This is where ${domainConfig.brandName} would put their company mission`;
    }

    if (title.includes("Purpose") || title.includes("Core")) {
      return `${domainConfig.brandName}'s ${title} would go here.`;
    }

    if (title.includes("Belief")) {
      return `This is where ${domainConfig.brandName} would list or explain the beliefs they plan to uphold.`;
    }

    if (title.includes("Brand")) {
      return `${title} would be stated here.`;
    }
  };

  useEffect(() => {
    if (!props.answer) return
    setOriginalAnswer(props.answer);
    setEditedAnswer(props.answer);
  }, [props.answer]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [editedAnswer]);

  return (
    <>
      <div className={`${disabled ? Styles.TextEditorMainWrapper : Styles.TextEditorMainWrapperWhite}`}>
        <textarea
          className={`${disabled ? Styles.TextEditor : Styles.TextEditorWhite}`}
          ref={textareaRef}
          value={editedAnswer}
          disabled={disabled}
          onChange={(e) => setEditedAnswer(props.isUpperCase ? camelCaseString(e.target.value) : e.target.value)}
          placeholder={showPlaceHolders(props?.questionTitle) || "Enter your value here"}
        />
        <div className={Styles.ActionButtons}>
          <span className={`${Styles.EditIcon}`}
            onClick={() => {
              setDisabled(!disabled);
              setOriginalAnswer(editedAnswer);
              props.setAns(editedAnswer);
            }}>
            <IconButton
              icon={<TbEdit className={Styles.editIconStyle} />}
              content="Edit"
              customClass="adjustThePadding cultureditbtn"
              tooltipPlacement="auto"
            />
          </span>
          <span className={Styles.cancelBtnStyle}>
            {!disabled ? (
              <Button
                label="Cancel"
                variant="transparent"
                color="secondary"
                size="sizeAuto"
                onClick={() => {
                  setDisabled(true);
                  setEditedAnswer(originalAnswer);
                }}
                type="button"
              />
            ) : null}
          </span>
        </div>
      </div>
    </>
  );
}

export default EditableAnswer;
