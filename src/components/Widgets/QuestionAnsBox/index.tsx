import { memo, useDeferredValue, useEffect, useMemo, useState } from "react";
import global from "src/global.module.scss";
import Styles from "./styles.module.scss";
import EditableAnswer from "src/components/common/EditableAnswer";
import { handleCultureStrategy } from "src/store/apps/categories";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { useSearchParams } from "react-router-dom";
import { camelCaseString } from "src/utils/camelCase";
import Heading from 'src/components/common/Heading';

type QuestionProps = {
  _id: string;
  type: string;
  subcategory?: { icon?: string; title?: string };
  question?: string;
  answers?: { answer?: string };
};

function QuestionAnsBoxBase(props: QuestionProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [searchParams] = useSearchParams();
  const facing = searchParams.get("facing") || "EMPLOYEE";
  const iconSrc = props?.subcategory?.icon || "";
  const title = props?.subcategory?.title || "";
  const questionText = props?.question || "";
  const initialAnswer = props?.answers?.answer ?? "";

  const [answerValue, setAnswerValue] = useState<string>("");
  const deferredAnswer = useDeferredValue(answerValue);

  useEffect(() => {
    if (typeof initialAnswer === "string" && initialAnswer !== answerValue) {
      setAnswerValue(initialAnswer);
    }
  }, [initialAnswer]);

  const isUpperCase = useMemo(() => title === "Taglines and Slogans", [title]);
  const displayAnswer = useMemo(() => (isUpperCase ? camelCaseString(deferredAnswer) : deferredAnswer), [isUpperCase, deferredAnswer]);

  useEffect(() => {
    if (!props?._id) return;
    dispatch(
      handleCultureStrategy({
        question: props._id,
        answer: deferredAnswer,
        facing,
        type: props.type,
      })
    );
  }, [dispatch, deferredAnswer, facing, props?._id, props.type]);

  return (
    <div className={Styles.QuestionBoxMainWrapper}>
      <div className={Styles.StrategyIcon}>
        <img fetchPriority="high" decoding="async"loading="lazy" src={iconSrc} alt="logo" />
      </div>

      <div className={Styles.QuestionBoxMain}>
        <div className={`${Styles.QuestionHeadingMain} ${global.grayBox}`}>
          <Heading label={title} />
        </div>

        {questionText ? (
          <div className={Styles.QuestionBoxText}>
            <p>{questionText}</p>
          </div>
        ) : null}

        <EditableAnswer
          isUpperCase={isUpperCase}
          answer={displayAnswer}
          setAns={setAnswerValue}
          questionTitle={title}
        />
      </div>
    </div>
  );
}

export default memo(QuestionAnsBoxBase);