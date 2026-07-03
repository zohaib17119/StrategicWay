import { useEffect, useRef, useState } from "react";
import global from "src/global.module.scss";
import Styles from "./styles.module.scss";
import IconButton from "src/components/common/IconButton";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { capitalizeUppercaseSentence } from "src/utils/text";
import InfiniteScroll from 'react-infinite-scroll-component';
import { saveSkills, skillsFetchAction } from "src/store/apps/global";
import { BiPlus } from "react-icons/bi";
import { handleCultureStrategy } from "src/store/apps/categories";
import { FaBars, FaSearch, FaTimes } from "react-icons/fa";
import { useGetCategoriesQuery } from "src/Services/RTK/CategoriesService";
import Heading from 'src/components/common/Heading';
import { normalizeSkillsAnswerSelections } from "src/utils/userCatalogAnswers";

function SkillsWidget(question: any) {
  const menuRef = useRef(null);
  const selectedMenuRef = useRef(null);
  const searchRef = useRef(null);
  const dispatch = useDispatch<AppDispatch>()
  const { data: categories = [] } = useGetCategoriesQuery({ isAdmin: false }, { refetchOnMountOrArgChange: false });
  const [skills, setSkills] = useState([]);
  const [selectedskills, setSelectedSkills] = useState<{ _id: string; title?: string }[]>([]);
  const [showSkills, setshowSkills] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [noSkillsError, setNoSkillsError] = useState(false)
  const { icon, title } = question.subcategory
  const baseHeightPerItem = 30; // Example base height for each item
  const maxHeight = 180;
  const dynamicHeight = Math.min(skills.length * baseHeightPerItem, maxHeight);

  const selectSkill = (item: any) => {
    const index = selectedskills.findIndex((ele) => ele._id === item._id)
    if (index !== -1) return;
    setSelectedSkills([...selectedskills, item])
  }

  const deSelectSkill = (item: any) => {
    const skills_filter = selectedskills.filter((skill: any) => skill !== item)
    setSelectedSkills(skills_filter)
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

  const fetchSkills = async (fetchNew = false) => {
    if (fetchNew) {
      setIsLoading(true)
      const { payload } = await dispatch(skillsFetchAction({ page: 1, limit: 10, query: `title=${searchValue}` }));
      setIsLoading(false)
      if (!payload.length) {
        setNoSkillsError(true)
      } else {
        setNoSkillsError(false)
      }
      if (!payload.length) return setHasMore(false)
      setSkills([...payload])
    } else {
      const { payload } = await dispatch(skillsFetchAction({ page: currentPage, limit: 10, query: `title=${searchValue}` }));
      if (!payload.length) return setHasMore(false)
      setSkills([...skills, ...payload])
      setCurrentPage(prevState => prevState + 1)
    }
  };

  const handleNewSkillAdd = (searchValue: string) => {
    dispatch(saveSkills({ title: searchValue }))
    setSearchValue("")
  }

  useEffect(() => {
    const delay = setTimeout(() => {
      setSkills([])
      fetchSkills(true);
      setCurrentPage(1)
      setHasMore(true)
    }, 1200);

    return () => clearTimeout(delay);
  }, [searchValue]);

  useEffect(() => {
    fetchSkills(true)
  }, [])


  useEffect(() => {
    if (question?.answers?.answer?.length) {
      setSelectedSkills(normalizeSkillsAnswerSelections(question.answers.answer));
    }
  }, [categories, question?.answers?.answer])

  // HIDE DROPDOWN ON SELECT 
  useEffect(() => {
    setshowSkills(false)
  }, [selectedskills])


  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClicks);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClicks);
    };

  }, [showSkills]);

  useEffect(() => {
    dispatch(handleCultureStrategy({
      question: question?._id,
      answer: selectedskills.map((goal) => goal._id),
      facing: null,
      type: question.type
    }))
  }, [selectedskills])

  return (
    <>
      <div className={Styles.SkillsBoxMainWrapper} ref={menuRef}>
        {question?.variant !== "mentorship_page" ?
          <div className={Styles.SkillsIcon}>
            <img fetchPriority="high" decoding="async"loading="lazy" src={icon} alt="Question" />
          </div>
          : ""}
        {
          question?.variant !== "mentorship_page" ?
            <div className={Styles.SkillsBoxMain}>
              <div className={`${Styles.SkillsHeadingMain} ${question?.variant == "mentorship_page" ? 'p-0' : ""}`}>
                <Heading label={title} />
              </div>
            </div>
            : ''
        }
      </div>
      <div className={`${question?.variant !== "mentorship_page" ? Styles.SkillsBoxMainer : ""}`}>
        <div className={`${Styles.MultiSelectBoxWrapper} `}>
          <div className={`${Styles.selectDropdown} ${question?.variant == "mentorship_page" ? 'p-0' : ""}`}>
            <div className={Styles.selectboxDisplay}>
              <span className={Styles.selectedItem}  >
                <input type='search' placeholder="Search Skills"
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
              {isLoading ?
                <p>Loading...</p>
                : (
                  noSkillsError ?
                    <>
                      <p>No results found</p>
                    </>
                    :
                    <InfiniteScroll
                      dataLength={currentPage * 8}
                      next={fetchSkills}
                      hasMore={hasMore}
                      height={dynamicHeight}
                      className="scrollbar-none "
                      loader={<p>Loading...</p>}>
                      {
                        skills.map((skill: any) => {
                          return (
                            <li key={skill._id} className="" onClick={() => selectSkill(skill)} > {capitalizeUppercaseSentence(skill?.title)} </li>
                          )
                        })
                      }

                    </InfiniteScroll>
                )
              }
              <hr />
              <div className={Styles.AddNewSkillHeading}>Create New Skills :</div>
              <li className="" onClick={() => handleNewSkillAdd(searchValue)} ><div className={Styles.AddNewSkillValue}>
                <BiPlus size={20} />
                {searchValue}
              </div>
              </li>
            </ul>
          </div>
        </div>
        <ul className={`${question?.variant == "mentorship_page" ? Styles.mentorshipPageSkillsList : ""}  ${Styles.skills_list}`}  >
          <span className={`dflexCenter mb-3 gap-2 ${question?.variant == "mentorship_page" ? Styles.mentorshipSkillsWrapper : ""}`}>
            {
              selectedskills?.length > 0 &&
              selectedskills?.map((skill: any) => {
                return (
                  <li className={`dflexCenter gap-2`} key={skill._id}>
                    <span>
                      {question?.variant == "mentorship_page" ? <FaBars color="gray" /> : ""}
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

export default SkillsWidget;
