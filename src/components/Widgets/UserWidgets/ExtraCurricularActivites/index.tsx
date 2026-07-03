import { useEffect, useState } from "react";
import global from "src/global.module.scss";
import Styles from "./styles.module.scss";
import IconButton from "src/components/common/IconButton";
import { useDispatch } from "react-redux"
import { AppDispatch } from "src/store";
import { capitalizeUppercaseSentence } from "src/utils/text";
import { updateConfigurationMetaById } from "src/store/apps/global";
import { handleCultureStrategy } from "src/store/apps/categories";
import { useConfiguration } from "src/hooks/useConfiguration";
import { BiPlus } from "react-icons/bi";
import { FaSearch } from "react-icons/fa";
import Heading from 'src/components/common/Heading';

function ExtraCurricularActivites(question: any) {
  const dispatch = useDispatch<AppDispatch>()
  const { icon, title } = question.subcategory
  const { meta: extracurricular_activities, _id } = useConfiguration('extracurricular_activities')
  const [CurricularActivitesList, setCurricularActivitesList] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [isLoading, setIsLoading] = useState(false)

  const removeGoals = (item: any) => {
    const ara1_cp = JSON.parse(JSON.stringify(CurricularActivitesList));
    const index = ara1_cp.findIndex((ele) => ele._id === item._id);
    ara1_cp[index].checked = !ara1_cp[index].checked;
    setCurricularActivitesList(ara1_cp);
  }

  const answersExist = (Answers: any[]) => {
    if (!Array.isArray(Answers)) return;
    const selectedTitles = Answers?.map((ans) => ans?.toLowerCase?.())?.filter(Boolean);
    const updatedList = extracurricular_activities?.map((item) => ({ ...item, checked: selectedTitles?.includes(item.title.toLowerCase()), }));
    setCurricularActivitesList(updatedList);
  };

  const handleLifeExperienceAdd = async (searchValue: string) => {
    const bodyData = {
      meta: [
        ...(extracurricular_activities || []),
        {
          title: searchValue,
          _id: searchValue,
        }
      ]
    }
    dispatch(updateConfigurationMetaById({ id: _id, data: bodyData }))
    setSearchValue("")
  };

  useEffect(() => {
    if (!extracurricular_activities?.length) return
    setCurricularActivitesList(extracurricular_activities)
  }, [extracurricular_activities])

  useEffect(() => {
    if (!question?.answers?.answer?.length && !extracurricular_activities?.length) return
    answersExist(question?.answers?.answer)
  }, [question?.answers?.answer, extracurricular_activities])

  useEffect(() => {
    dispatch(handleCultureStrategy({
      question: question?._id,
      answer: CurricularActivitesList?.filter(el => el?.checked)?.map(el => el.title),
      facing: null,
      type: question.type
    }))
  }, [CurricularActivitesList])
  useEffect(() => {

    const delay = setTimeout(() => {
      if (searchValue === "") {
        setCurricularActivitesList(extracurricular_activities)
      } else {
        const results = extracurricular_activities?.filter((el) =>
          el?.title?.toLowerCase().includes(searchValue.toLowerCase())
        );
        setCurricularActivitesList(results);
      }
    }, 1200);
    return () => clearTimeout(delay);
  }, [searchValue]);

  return (
    <>
      <div className={`${Styles.LifeBoxMainWrapper} }`} >
        <div className={Styles.LifeIcon}>
          <img fetchPriority="high" decoding="async"loading="lazy" src={icon} alt="Question" />
        </div>

        <div className={`${Styles.LifeBoxMain}`}>
          <div className={`${Styles.LifeHeadingMain} `}>
            <Heading label={title} color="dullBlack" variant={'heading3'} />
          </div>
        </div>
      </div>

      <div className={`${Styles.SkillsSelectBoxWrapper} `}>
        <div className={`${Styles.MultiSelectBoxWrapper} `}>
          <div className={`${Styles.selectDropdown} p-0`}>
            <div className={Styles.selectboxDisplay}>
              <span className={Styles.selectedItem}>
                <input type='search' placeholder={`Search`} value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
              </span>
              <span className={`${Styles.iconPrimary}  ${Styles.searchIcon}`}>
                <IconButton icon={<FaSearch />} />
              </span>
            </div>
            <ul
              className={`${Styles.dropdownMenu} ${Styles.show}`} >
              {isLoading && searchValue.trim() !== "" ? (
                <p>Loading...</p>
              ) : (
                <div>
                  {CurricularActivitesList?.map((goal: any) => (
                    <li className={`  ${Styles.selectList}`} key={goal._id}>
                      <label htmlFor={goal._id}>
                        <input
                          type="checkbox"
                          id={goal._id}
                          checked={goal.checked}
                          onChange={() => removeGoals(goal)}
                          value={goal.title}
                        />
                        <span className={"f16"}>
                          {capitalizeUppercaseSentence(goal.title)}
                        </span>
                      </label>
                    </li>
                  ))}
                </div>
              )}

              <hr />
              <div className={Styles.AddNewSkillHeading}>Create New Extracurricular Activities :</div>
              <li className="" onClick={() => handleLifeExperienceAdd(searchValue)} ><div className={Styles.AddNewSkillValue}>
                <BiPlus size={20} />
                {searchValue}
              </div>
              </li>

            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default ExtraCurricularActivites;