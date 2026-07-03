import { useEffect, useState } from 'react';
import 'react-quill/dist/quill.snow.css';
import Styles from './style.module.scss';
import { FiEdit } from 'react-icons/fi';
import QuillEditorComponent from 'src/components/QuillEditorComponent';
import Button from 'src/components/common/Button';
import { LuSave } from 'react-icons/lu';
const preWrittenPointsNBA = `
  <ul>
    <li>Versatile forward with potential </li>
    <li>Solid shooting ability, especially from beyond the arc.</li>
    <li>Modest points and rebounds per game </li>
    <li>Shows promise defensively but struggles with physicality and speed at times</li>
    <li>Needs development and experience to fully capitalize on skills</li>
  </ul>
`;
const preWrittenPointsNFL = `
  <dl>
    <dt>1 - Pocket Presence:</dt>
    <dd style="margin-left: 20px;">- Generally comfortable staying in the pocket.</dd>
    <dt>2 - Accuracy:</dt>
    <dd style="margin-left: 20px;">- Known for his accuracy in short to intermediate throws.</dd>
    <dt>3 - Decision Making: </dt>
    <dd style="margin-left: 20px;">- Often makes quick decisions and gets the ball out fast.</dd>
    <dt>4 - Reading Defenses: </dt>
    <dd style="margin-left: 20px;">- Effective at reading defenses pre-snap and making adjustments</dd>
    <dt>5 - Mobility:</dt>
    <dd style="margin-left: 20px;">- Not particularly mobile; prefers to stay in the pocket.</dd>
    
  </dl>
`;
const preWrittenPointsMLB = `
    <dl>
    <dt>1 - Aggressive Power Hitter:</dt>
    <dd style="margin-left: 20px;">- Ozuna consistently looks to drive the ball with power, particularly to the pull side, making him a significant home run threat.</dd>
    <dt>2 - Struggles with Off-speed Pitches:</dt>
    <dd style="margin-left: 20px;">- He can be prone to chasing off-speed pitches, particularly sliders and changeups, outside the strike zone.</dd>
    <dt>3 - Solid Outfield Arm:</dt>
    <dd style="margin-left: 20px;">- Ozuna has a strong and accurate throwing arm, making him a valuable asset defensively, particularly in left field. </dd>
    <dt>4 - High Strikeout Rate:  </dt>
    <dd style="margin-left: 20px;">- While he has the power to change games, Ozuna also has a high strikeout rate, especially against elite pitching.</dd>
    <dt>5 - Hot and Cold Streaks: </dt>
    <dd style="margin-left: 20px;">- Ozuna is known for his streaky hitting, where he can go on extended hot streaks but also experience significant slumps.</dd>
  </dl>
`;

const TextEditor = ({sportsType}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(sportsType ==="washington-wizards" || sportsType === 'minnesota-timberwolves' || sportsType === 'la-clippers'
    ? preWrittenPointsNBA : sportsType === 'atlanta-falcons'
        ? preWrittenPointsNFL : sportsType === 'atlanta-braves' || sportsType === 'philadelphia-phillies'
            ? preWrittenPointsMLB : null);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    setIsEditing(false);
  };
  useEffect(() => {
    if(sportsType){
      setText(sportsType ==="washington-wizards" || sportsType === 'minnesota-timberwolves' || sportsType === 'la-clippers'
        ? preWrittenPointsNBA : sportsType === 'atlanta-falcons'
            ? preWrittenPointsNFL : sportsType === 'atlanta-braves'
                ? preWrittenPointsMLB : null)
    }
  }, [sportsType])

  return (
    <div className={Styles.TextEditorContainer}>
      {!isEditing ? (
        <div className={Styles.TextDisplay}>
          <div dangerouslySetInnerHTML={{ __html: text }} />
          <FiEdit  className={Styles.editIcon} onClick={handleEditClick} />
        </div>
      ) : (
        <div className={Styles.editorWrapper}>
          <QuillEditorComponent value={text} defaultValue={sportsType ==="washington-wizards" || sportsType === 'minnesota-timberwolves' || sportsType === 'la-clippers'
          ? (preWrittenPointsNBA) :  sportsType === 'atlanta-falcons'
            ? (preWrittenPointsNFL) : sportsType === 'atlanta-braves'
                ? (preWrittenPointsMLB) : null} setValue={setText} customClass='playersTendenciesEditor'/>
          <Button
           label='Save'
           variant='transparent'
           onClick={handleSaveClick}
           icon={<LuSave/>}
           customClasses='playersEditorSaveBtn'
          />
        </div>
      )}
    </div>
  );
};

export default TextEditor;