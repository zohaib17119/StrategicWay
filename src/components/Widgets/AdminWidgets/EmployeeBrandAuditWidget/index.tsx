import { memo, useCallback, useEffect, useRef, useState, useDeferredValue } from "react";
import global from "src/global.module.scss";
import Styles from "./styles.module.scss";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { AppDispatch, RootState } from "src/store";
import { employerBrandAuditFetchAction } from "src/store/apps/global";
import { handleCultureStrategy } from "src/store/apps/categories";
import { useSearchParams } from "react-router-dom";
import Heading from 'src/components/common/Heading';

type SubOption = { _id: string; name: string; value: string; isChecked?: boolean };
type Option = { _id: string; subHeading: string; subOptions: SubOption[] };
type Card = { _id: string; heading: string; options: Option[] };
type AnswerPayload = Card[];

type Props = {
  _id: string;
  type: string;
  subcategory: { icon?: string; title?: string };
  answers?: { answer?: AnswerPayload };
};

function EmployeeBrandAuditWidgetBase(question: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const [searchParams] = useSearchParams();
  const facing = searchParams.get("facing") || "EMPLOYEE";

  const fetchedForFacingRef = useRef<string>("");
  const prevSigRef = useRef<string>("");

  const iconSrc = question.subcategory?.icon || "";
  const title = question.subcategory?.title || "";

  const [auditState, setAuditState] = useState<AnswerPayload>([]);

  const deferredAuditState = useDeferredValue(auditState);

  const brandAuditsMeta = useSelector((state: RootState) => (state as any).global.brandAuditsMeta as AnswerPayload, shallowEqual);

  useEffect(() => {
    if (fetchedForFacingRef.current === facing) return;
    fetchedForFacingRef.current = facing;
    dispatch(employerBrandAuditFetchAction(dispatch));
  }, [dispatch, facing]);

  useEffect(() => {
    const incoming = question?.answers?.answer;
    if (incoming && incoming?.length) {
      setAuditState(incoming);
    } else if (brandAuditsMeta && brandAuditsMeta?.length) {
      setAuditState(brandAuditsMeta);
    }
  }, [question?.answers?.answer, brandAuditsMeta]);

  const handleChange = useCallback((card: Card, option: Option, subOption: SubOption) => {
    setAuditState((prev) =>
      prev?.map((c) => {
        if (c?._id !== card?._id) return c;
        return {
          ...c,
          options: c?.options?.map((o) => {
            if (o?._id !== option?._id) return o;
            const nextSubs = o?.subOptions?.map((s) => s?._id === subOption?._id ? { ...s, isChecked: true } : { ...s, isChecked: false });
            return { ...o, subOptions: nextSubs };
          }),
        };
      })
    );
  }, []);

  useEffect(() => {
    const sig = JSON.stringify(
      deferredAuditState?.map((c) => ({
        id: c?._id,
        options: c?.options?.map((o) => ({
          id: o?._id,
          selected: o?.subOptions?.find((s) => s?.isChecked)?._id || null,
        })),
      }))
    );

    if (sig === prevSigRef.current) return;
    prevSigRef.current = sig;

    if (!question?._id) return;
    dispatch(
      handleCultureStrategy({
        question: question?._id,
        answer: deferredAuditState,
        facing,
        type: question?.type,
      })
    );
  }, [dispatch, deferredAuditState, question?._id, question?.type, facing]);

  const hasData = deferredAuditState && deferredAuditState?.length > 0;

  return (
    <>
      <div className={Styles.EmployeeAuditBoxMainWrapper}>
        <div className={Styles.EmployeeAuditIcon}>
          <img fetchPriority="high" decoding="async"loading="lazy" src={iconSrc} alt="Question" className={global.fullImg} />
        </div>

        <div className={Styles.EmployeeAuditBoxMain}>
          <div className={Styles.EmployeeAuditHeadingMain}>
            <Heading label={title} />
          </div>

          <div className={Styles.EmployeeAuditQuestionBoxText}>
            <p> You might not be fully aware of the reputation your company has among job seekers or even your own employees. Send out internal surveys, conduct social media searches, check out sites like Glassdoor to read reviews, or hire a firm that administers reputation monitoring.</p>
            <p>Ultimately, your research should uncover your employees’ favorite aspects of your company culture that you can focus on highlighting as well as any areas for improvement to ensure a strong employer brand.</p>
          </div>
        </div>
      </div>

      <div className={Styles.OuterContainerEmployeeAudit}>
        {hasData && (
          <div className={Styles.EmployeeAuditAnswerBoxMainWrapper}>
            {deferredAuditState.map((card) => (
              <div className={Styles.EmployeeAuditAnswerBoxMain} key={card._id}>
                <div className={Styles.AnswerHeading}>
                  <Heading label={card.heading} variant="heading4" />
                </div>

                {card.options?.map((opt) => {
                  const radioGroupName = `${card._id}:${opt._id}`;
                  return (
                    <div key={opt._id} className={Styles.RadioAnswerBox}>
                      <p className={Styles.SubHeading}>{opt.subHeading}</p>
                      <ul>
                        {opt.subOptions?.map((sub) => {
                          const inputId = `${radioGroupName}:${sub._id}`;
                          return (
                            <li key={sub._id}>
                              <input
                                id={inputId}
                                type="radio"
                                checked={!!sub.isChecked}
                                onChange={() => handleChange(card, opt, sub)}
                                value={sub.value}
                                name={radioGroupName}
                              />
                              <label htmlFor={inputId}>{sub.value}</label>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default memo(EmployeeBrandAuditWidgetBase);
