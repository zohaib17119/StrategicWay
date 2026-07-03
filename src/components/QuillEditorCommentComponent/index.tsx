import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "./style.css";
interface IQuillEditorComponent {
  value: string;
  setValue: (param: string | any) => void;
  placeholder?: string;
  readOnly?: boolean;
  defaultValue?: string;
  customClass?: string; 
}
const QuillEditorCommentComponent = ({
  defaultValue,
  value,
  setValue,
  placeholder,
  readOnly = false,
  customClass,
}: IQuillEditorComponent) => {
  return (
    <div>
      <ReactQuill
        theme="snow"
        defaultValue={defaultValue}
        value={value}
        onChange={setValue}
        placeholder={placeholder}
        className={`${customClass}`}
        readOnly={readOnly}
      />
    </div>
  );
};

export default QuillEditorCommentComponent;
