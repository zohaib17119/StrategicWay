/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, useRef } from "react";
import global from "src/global.module.scss";
import Styles from "../../styles.module.scss";
import Styles_module from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { handleCultureStrategy } from "src/store/apps/categories";
import SelectOne from "src/components/common/Form/SelectOne";
import { useConfiguration } from "src/hooks/useConfiguration";

function MyersBriggsPersonalityType(question: any) {
  const { icon, title } = question.subcategory
  const dispatch = useDispatch<AppDispatch>()
  const dropdownRef = useRef(null);
  const { meta: myers_briggs } = useConfiguration('myers_briggs')
//  checkingabcsdc
  console.log("myers_briggs",myers_briggs)
  const [SelectedItem, setSelectedItem] = useState({
    _id: null,
    value: null,
    label: null,
    title: null,
    description: null
  });

  const answersExist = (Answers: any) => {
    const find = myers_briggs?.find((el) => el?.title === Answers?.title)
    if (find) setSelectedItem({
      ...find,
      value: find._id,
      label: find.title
    })
  };

  useEffect(() => {
    if (!question?.answers?.answer) return
    answersExist(question?.answers?.answer)
  }, [question?.answers?.answer])

  useEffect(() => {
    dispatch(handleCultureStrategy({
      question: question?._id,
      answer: SelectedItem,
      facing: null,
      type: question.type
    }))
  }, [SelectedItem])

  return (
    <>
      <div className={`${Styles.strategyBox}`}>
        <div className={Styles.strategyImg}>
          <div className={global.roundImg40}>
            <img fetchPriority="high" decoding="async"loading="lazy" src={icon} alt="Question" className={global.fullImg} />
          </div>
        </div>
        <div className={Styles.strategyText}>
          <div className={`${Styles.headingBoxFlex}`}>
            <Heading label={title} color="dullBlack" />

            <div className={`${Styles.questionBox} ${'mb-0'}`}>
              <p onClick={() => window.open('https://www.16personalities.com/free-personality-test', '_blank', 'noopener,noreferrer')} className="c-primary cursor-pointer">Find my personality type</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '15px', marginTop: '-60px', maxWidth: '900px' }} className={`${Styles_module.selectBoxWrapper}`}>
        <div className={`${Styles_module.MultiSelectBoxWrapper}`}>
          <div className={Styles_module.selectDropdown} ref={dropdownRef}>
            <SelectOne
              options={myers_briggs}
              onChange={(val) => setSelectedItem(val)}
              value={SelectedItem}
              variant="squared"
              customClasses="goalDepartment"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default MyersBriggsPersonalityType;