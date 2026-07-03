import Styles from './styles.module.scss'
import global from 'src/global.module.scss'
import Heading from 'src/components/common/Heading'
import { capitalizeUppercaseSentence } from 'src/utils/text';

const PerformanceCard = ({
  title,
  tasksCount,
  percentage,
  customClasses = "customClassesForCard",
}) => {
  return (
    <div
      className={`${global.cardboxshadowqa} ${customClasses} ${Styles[customClasses]} ${Styles.performanceCardMain}`}
    >
      <Heading label={capitalizeUppercaseSentence(title)} variant="heading5" customClasses="p-0 f16" className='oneline-text' />
      <div className={`dflexCenter justify-content-between ${Styles.percentageOfTask}`}>
        <Heading
          label={`${percentage}%`}
          variant="heading3"
          customClasses="p-0 f30"
        />
        <div className={Styles.ProgressBar}>
          <div className={Styles.ProgressBarDone} style={
            Number(percentage) <= 25 ? { backgroundColor: "#BF161F", width: `${percentage}%` } :
              Number(percentage) <= 50 ? { backgroundColor: "#F5A41D", width: `${percentage}%` } :
                Number(percentage) <= 75 ? { backgroundColor: "#1E70A0", width: `${percentage}%` } :
                  Number(percentage) <= 100 ? { backgroundColor: "#2394AE", width: `${percentage}%` } :
                    { backgroundColor: "#DBDBDB", width: "0%" }
          }></div>
        </div>
      </div>
      <Heading
        label={`${tasksCount} Tasks`}
        variant="heading6"
        customClasses="p-0 f12"
      />
    </div>
  );
};

export default PerformanceCard;
