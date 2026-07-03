import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "./style.css";
import { useMemo } from "react";
interface IQuillEditorComponent {
  value: string;
  setValue: (param: string | any) => void;
  placeholder?: string;
  readOnly?: boolean;
  defaultValue?: string;
  customClass?: string; 
  enableChecklist?: boolean; 
}
const QuillEditorComponent = ({
  defaultValue,
  value,
  setValue,
  placeholder,
  readOnly = false,
  customClass,
  enableChecklist = false
}: IQuillEditorComponent) => {
  
   const modules = useMemo(
    () =>
      enableChecklist
        ? {
             toolbar: [
              [{ 'header': [1, 2, 3, false] }],
              ['bold', 'italic', 'underline', 'strike'],
              [{ 'list': 'ordered'}, { 'list': 'bullet' }, { 'list': 'check' }],
              ['link'],
              ['clean']
            ],
          }
        : undefined,
    [enableChecklist]
  );

  return (
    <div>
      <ReactQuill
        theme="snow"
        defaultValue={defaultValue}
        value={value}
        onChange={setValue}
        placeholder={placeholder}
        className={`quillEditor-qambar ${customClass}`}
        readOnly={readOnly}
        modules={modules}
      />
    </div>
  );
};

export default QuillEditorComponent;
