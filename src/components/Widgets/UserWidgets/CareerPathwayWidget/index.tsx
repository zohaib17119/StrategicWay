import { useEffect, useState } from "react";
import global from "src/global.module.scss";
import Styles from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
import { FaArrowRightLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { handleCultureStrategy, handleCareerPathModalToggle } from "src/store/apps/categories";
import { FiEdit } from 'react-icons/fi'
import SelectOne from "src/components/common/Form/SelectOne";

const yearOptions = [
  {
    _id: "freshman",
    value: "freshman",
    label: "Freshman",
    title: "Freshman"
  },
  {
    _id: "sophomore",
    value: "sophomore",
    label: "Sophomore",
    title: "Sophomore"
  },
  {
    _id: "junior",
    value: "junior",
    label: "Junior",
    title: "Junior"
  },
  {
    _id: "senior",
    value: "senior",
    label: "Senior",
    title: "Senior"
  }
];

function CareerPathwayWidget(question: any) {
  const { icon, title } = question.subcategory
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const [isEditingGpa, setIsEditingGpa] = useState(false);
  const [isEditingYear, setIsEditingYear] = useState(false);
  const [studentInfo, setStudentInfo] = useState({
    gpa: '3.2',
    tempGpa: '3.2',
    year: yearOptions[0],
    tempYear: yearOptions[0]
  });

  const handleSaveGpa = () => {
    setIsEditingGpa(false);
    setStudentInfo((prev) => ({
      ...prev,
      gpa: prev.tempGpa
    }));
  };

  const handleSaveYear = () => {
    setIsEditingYear(false);
    setStudentInfo((prev) => ({
      ...prev,
      year: prev.tempYear
    }));
  };

  const handleGpaChange = (value: string) => {
    setStudentInfo((prev) => ({ ...prev, tempGpa: value }));
  };

  const career = question?.answers?.answer || {
    currentRole: null,
    careerGoal: null,
    performanceGoalId: null,
  }
  
  useEffect(() => {
    dispatch(handleCultureStrategy({
      question: question?._id,
      answer: {
        currentRole: career?.currentRole,
        careerGoal: career?.careerGoal,
        performanceGoalId: career?.performanceGoalId,
        gpa: studentInfo?.gpa,
        currentYear: studentInfo?.year
      },
      facing: null,
      type: question?.type
    }));
  }, [studentInfo]);

  useEffect(() => {
    if (!question?.answers?.answer) return
    setStudentInfo({
      gpa: question?.answers?.answer?.gpa,
      tempGpa: question?.answers?.answer?.gpa,
      year: question?.answers?.answer?.currentYear,
      tempYear: question?.answers?.answer?.currentYear,
    })
  }, [question?.answers?.answer])

  return (
    <>
      <div className={`${Styles.CareerPathwayBoxMainWrapper} `}>
        <div className={Styles.CareerPathwayIcon}>
          <img fetchPriority="high" decoding="async"loading="lazy" src={icon} alt="Question" />
        </div>
        <div className={Styles.CareerPathwayHeaderBoxMain}>
          <div className={`${Styles.CareerPathwayHeadingMain}`}>
            <Heading label={`${title === "Career Pathway" ? "Career Visualization" : title}`}
              color="dullBlack" />
          </div>
        </div>
      </div>
      <div className={`${Styles.CareerPathwayBoxMainer}`} >
        {/* Current Year */}
        <div className={Styles.MainWrapperCurentYear}>
          <div className={Styles.InnerCurentYear}>
            <div className={Styles.CurrentRoleHeading}>Current Year</div>
            <div
              className='c-primary cursor-pointer'
              onClick={() => {
                if (isEditingYear) {
                  handleSaveYear();
                } else {
                  setIsEditingYear(true);
                }
              }}
            >
              {isEditingYear ? "Save" : <FiEdit />}
            </div>
          </div>

          <div className={Styles.CurrentRoleName1}>
            {isEditingYear ? (
              <SelectOne
                options={yearOptions}
                onChange={(val) =>
                  setStudentInfo((prev) => ({ ...prev, tempYear: val }))
                }
                value={studentInfo.tempYear}
                variant="squared"
              />
            ) : (
              studentInfo.year.label
            )}
          </div>
        </div>

        {/* GPA */}
        <div className={Styles.MainWrapperCurentGPA}>
          <div className={Styles.InnerCurentYear}>
            <div className={Styles.CurrentRoleHeading}>GPA</div>
            <div
              className='c-primary cursor-pointer'
              onClick={() => {
                if (isEditingGpa) {
                  handleSaveGpa();
                } else {
                  setIsEditingGpa(true);
                }
              }}
            >
              {isEditingGpa ? "Save" : <FiEdit />}
            </div>
          </div>

          <div className={Styles.CurrentRoleName1}>
            {isEditingGpa ? (
              <input
                type="number"
                value={studentInfo.tempGpa}
                onChange={(e) => handleGpaChange(e.target.value)}
                className={Styles.gpaInput}
              />
            ) : (
              studentInfo.gpa
            )}
          </div>
        </div>

        <div className={Styles.CareerPathwayBoxMain}>
          <div className={Styles.CurrentRoleMainWrapper}>
            <div className={Styles.CurrentRoleHeading}>Current Role</div>
            <div className={Styles.CurrentRoleName}>{career?.currentRole ? career?.currentRole : "undecided"}</div>
          </div>
          <div className={Styles.LineImageMain}>
            <FaArrowRightLong />

          </div>
          <div className={Styles.CareerGoalMainWrapper}>
            <div className={Styles.CareerGoalHeading}>Career Goal</div>
            <div className={Styles.CareerGoalName}>{career?.careerGoal ? career?.careerGoal : "undecided"}</div>
          </div>
          <div className={Styles.ActionButtonMain}>
            {career?.careerGoal ?
              <Button
                label="Career Path"
                variant="filled"
                color="primary"
                onClick={() => navigate(`/careerpath?id=${career?.performanceGoalId}`)}
              />
              :
              <Button
                label="Identify Career Path"
                variant="filled"
                color="primary"
                onClick={() => dispatch(handleCareerPathModalToggle())}
              />
            }
          </div>
        </div>
      </div>
    </>
  );
}

export default CareerPathwayWidget;