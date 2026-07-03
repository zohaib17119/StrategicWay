import { useEffect, useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import Styles from './style.module.scss';
import { BsPencil } from 'react-icons/bs';
import { FiEdit } from 'react-icons/fi';
import QuillEditorComponent from 'src/components/QuillEditorComponent';
import Button from 'src/components/common/Button';
import { LuSave } from 'react-icons/lu';

interface TextEditorProps {
  sportsType: string;
  strategyName?: string;
  strategyDescription?: string;
  fallbackName?: string;
  fallbackDescription?: string;
}
const preWrittenStrategyDescription = `
  <div>
    <h4>Pick and Roll Strategy</h4>
    <p><strong>Objective:</strong> Create scoring opportunities through coordinated screen action between the point guard and center.</p>
    
    <h5>Key Components:</h5>
    <ul>
      <li><strong>Screen Setting:</strong> Center (5) sets a solid screen for the point guard (1) at the top of the key</li>
      <li><strong>Roll Action:</strong> After screening, center rolls toward the basket for a potential pass</li>
      <li><strong>Ball Handler Options:</strong> Point guard can drive, shoot, or pass to the rolling center</li>
      <li><strong>Spacing:</strong> Other players maintain proper spacing on the wings and corners</li>
    </ul>

    <h5>Execution Tips:</h5>
    <ul>
      <li>Screen must be set at the proper angle to force the defense to react</li>
      <li>Timing between screener and ball handler is crucial</li>
      <li>Read the defense - if they switch, look for mismatches</li>
      <li>If the defense goes under the screen, be ready for the pull-up jump shot</li>
    </ul>

    <h5>Counters:</h5>
    <ul>
      <li>If defense hedges hard, slip the screen early</li>
      <li>Use pump fakes to sell the drive before making the pass</li>
      <li>Have shooters ready on the perimeter for kick-out opportunities</li>
    </ul>
  </div>
`;

const TextEditor = ({ sportsType, strategyName, strategyDescription, fallbackName = "Pick and Roll Strategy", fallbackDescription }: TextEditorProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState("");

  // Create formatted content with strategy name and description
  const createStrategyContent = (name, description) => {
    const displayName = name || fallbackName;
    const displayDescription = description || fallbackDescription || `
      <p><strong>Objective:</strong> Create scoring opportunities through coordinated screen action between the point guard and center.</p>
      
      <h5>Key Components:</h5>
      <ul>
        <li><strong>Screen Setting:</strong> Center (5) sets a solid screen for the point guard (1) at the top of the key</li>
        <li><strong>Roll Action:</strong> After screening, center rolls toward the basket for a potential pass</li>
        <li><strong>Ball Handler Options:</strong> Point guard can drive, shoot, or pass to the rolling center</li>
        <li><strong>Spacing:</strong> Other players maintain proper spacing on the wings and corners</li>
      </ul>

      <h5>Execution Tips:</h5>
      <ul>
        <li>Screen must be set at the proper angle to force the defense to react</li>
        <li>Timing between screener and ball handler is crucial</li>
        <li>Read the defense - if they switch, look for mismatches</li>
        <li>If the defense goes under the screen, be ready for the pull-up jump shot</li>
      </ul>

      <h5>Counters:</h5>
      <ul>
        <li>If defense hedges hard, slip the screen early</li>
        <li>Use pump fakes to sell the drive before making the pass</li>
        <li>Have shooters ready on the perimeter for kick-out opportunities</li>
      </ul>
    `;

    return `
      <div>
        <h4>${displayName}</h4>
        ${displayDescription}
      </div>
    `;
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    setIsEditing(false);
  };

  useEffect(() => {
    // Initialize with strategy name and description
    const formattedContent = createStrategyContent(strategyName, strategyDescription);
    setText(formattedContent);
  }, [sportsType, strategyName, strategyDescription])

  return (
    <div className={Styles.TextEditorContainer}>
      {!isEditing ? (
        <div className={Styles.TextDisplay}>
          <div dangerouslySetInnerHTML={{ __html: text }} />
          <FiEdit  className={Styles.editIcon} onClick={handleEditClick} />
        </div>
      ) : (
        <div className={Styles.editorWrapper}>
          <QuillEditorComponent 
            value={text} 
            defaultValue={createStrategyContent(strategyName, strategyDescription)} 
            setValue={setText} 
            customClass='strategyDescriptionEditor'
          />
          <Button
           label='Save'
           variant='transparent'
           onClick={handleSaveClick}
           icon={<LuSave/>}
           customClasses='strategyEditorSaveBtn'
          />
        </div>
      )}
    </div>
  );
};

export default TextEditor;