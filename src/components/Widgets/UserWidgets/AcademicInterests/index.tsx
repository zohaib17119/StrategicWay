import { useEffect, useRef, useState } from "react";
import global from "src/global.module.scss";
import Styles from "./styles.module.scss";
import IconButton from "src/components/common/IconButton";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { capitalizeUppercaseSentence } from "src/utils/text";
import { updateConfigurationMetaById } from "src/store/apps/global";
import { BiPlus } from "react-icons/bi";
import { handleCultureStrategy } from "src/store/apps/categories";
import { useConfiguration } from "src/hooks/useConfiguration";
import { FaSearch, FaTimes } from "react-icons/fa";
import Heading from 'src/components/common/Heading';

function AcademicInterests(question: any) {
  const { icon, title } = question.subcategory
  const { meta: academic_interests, _id } = useConfiguration('academic_interests')
  const menuRef = useRef(null);
  const selectedMenuRef = useRef(null);
  const searchRef = useRef(null);
  const dispatch = useDispatch<AppDispatch>()
  const [showSkills, setshowSkills] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [AcademicInterestsList, setAcademicInterestsList] = useState([]);
  const [SelectedList, setSelectedList] = useState([])

  const answersExist = (Answers: any[]) => {
    if (!Array.isArray(Answers)) return;
    const selectedTitles = Answers?.map((ans) => {
      return {
        title: ans,
        _id: ans
      }
    });
    setSelectedList(selectedTitles);
  };

  const selectSkill = (item: any) => {
    const index = SelectedList.findIndex((ele) => ele._id === item._id)
    if (index !== -1) return;
    setSelectedList([...SelectedList, item])
  }

  const deSelectSkill = (item: any) => {
    const skills_filter = SelectedList.filter((skill: any) => skill !== item)
    setSelectedList(skills_filter)
  }

  const handleOutsideClicks = (event: Event) => {
    if (selectedMenuRef.current.contains(event.target)) return;
    if (searchRef.current.contains(event.target)) {
      setshowSkills(!showSkills);
      return;
    }
    if (!menuRef.current.contains(event.target)) {
      setshowSkills(false);
    }
  };

  const handleNewAcademicInterestAdd = async (searchValue: string) => {
    const bodyData = {
      meta: [
        ...(academic_interests || []),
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
    if (!academic_interests?.length) return
    setAcademicInterestsList(academic_interests)
  }, [academic_interests])

  useEffect(() => {
    if (!question?.answers?.answer?.length) return
    answersExist(question?.answers?.answer)
  }, [question?.answers?.answer,])

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClicks);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClicks);
    };

  }, [showSkills]);

  useEffect(() => {

    const delay = setTimeout(() => {
      if (searchValue === "") {
        setAcademicInterestsList(academic_interests)
      } else {
        const results = academic_interests?.filter((el) =>
          el?.title?.toLowerCase().includes(searchValue.toLowerCase())
        );
        setAcademicInterestsList(results);
      }
    }, 1200);
    return () => clearTimeout(delay);
  }, [searchValue]);

  useEffect(() => {
    dispatch(handleCultureStrategy({
      question: question?._id,
      answer: SelectedList?.map(el => el?.title),
      facing: null,
      type: question.type
    }))
  }, [SelectedList])

  return (
    <>
      <div className={Styles.SkillsBoxMainWrapper} ref={menuRef}>
        <div className={Styles.SkillsIcon}>
          <img fetchPriority="high" decoding="async"loading="lazy" src={icon} alt="Question" />
        </div>

        <div className={Styles.SkillsBoxMain}>
          <div className={`${Styles.SkillsHeadingMain}`}>
            <Heading label={title} />
          </div>
        </div>
      </div>
      <div className={`${Styles.SkillsSelectBoxWrapper} `}>
        <div className={`${Styles.MultiSelectBoxWrapper} `}>
          <div className={`${Styles.selectDropdown}`}>
            <div className={Styles.selectboxDisplay}>
              <span className={Styles.selectedItem}  >
                <input type='search' placeholder="Search Academic Interests"
                  value={searchValue}
                  onChange={(e) => {
                    setSearchValue(e.target.value);
                  }}
                  ref={searchRef}
                />
              </span>
              <span className={Styles.searchIcon}>
                <IconButton icon={<FaSearch />} />
              </span>
            </div>
            <ul className={`${Styles.skillsList} ${showSkills ? Styles.show_skillsList : ''}`} ref={selectedMenuRef}>
              {AcademicInterestsList?.map((skill: any) => {
                return (
                  <li key={skill._id} className="" onClick={() => selectSkill(skill)} > {capitalizeUppercaseSentence(skill?.title)} </li>
                )
              })
              }
              <hr />
              <div className={Styles.AddNewSkillHeading}>Create New Academic Interest :</div>
              <li className="" onClick={() => handleNewAcademicInterestAdd(searchValue)} ><div className={Styles.AddNewSkillValue}>
                <BiPlus size={20} />
                {searchValue}
              </div>
              </li>
            </ul>
          </div>
        </div>
        <ul className={`${Styles.skills_list}`}  >
          <span className={`dflexCenter mb-3 gap-2`}>
            {SelectedList?.length > 0 &&
              SelectedList?.map((skill: any) => {
                return (
                  <li className={`dflexCenter gap-2`} key={skill._id}>
                    <span>
                      <span className={Styles.skillTitle}> {capitalizeUppercaseSentence(skill?.title)} </span>
                    </span>
                    <FaTimes className={Styles.deSelectSkillIcon} onClick={() => deSelectSkill(skill)} />
                  </li>
                )
              })
            }
          </span>
        </ul>
      </div>
    </>
  );
}

export default AcademicInterests;
