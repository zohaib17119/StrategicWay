import { useEffect, useState } from "react";
import global from "src/global.module.scss";
import Styles from "./styles.module.scss";
import IconButton from "src/components/common/IconButton";
import { useDispatch } from "react-redux"
import { AppDispatch } from "src/store";
import { capitalizeUppercaseSentence } from "src/utils/text";
import InfiniteScroll from 'react-infinite-scroll-component';
import { lifeExperiencesFetchAction, saveLifeExperiences } from "src/store/apps/global";
import { BiPlus } from "react-icons/bi";
import { handleCultureStrategy } from "src/store/apps/categories";
import { FaSearch } from "react-icons/fa";
import Heading from 'src/components/common/Heading';
import { catalogAnswersToCheckedRows } from "src/utils/userCatalogAnswers";

function LifeExperienceWidget(question: any) {
  const dispatch = useDispatch<AppDispatch>()
  const [goalsList, setGoalsList] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [noLifeExperiencesError, setNoLifeExperiencesError] = useState(false)
  const { icon, title } = question.subcategory
  const baseHeightPerItem = 40;
  const maxHeight = 180;
  const dynamicHeight = Math.min(goalsList.length * baseHeightPerItem, maxHeight);

  const removeGoals = (item: any) => {
    const ara1_cp = JSON.parse(JSON.stringify(goalsList));
    const index = ara1_cp.findIndex((ele) => ele._id === item._id);
    ara1_cp[index].checked = !ara1_cp[index].checked;
    setGoalsList(ara1_cp);
  }

  const answersExist = (paginatedList, fetchNew = false, updatedVals = null) => {
    let selectedVals =
      updatedVals != null ? updatedVals : catalogAnswersToCheckedRows(question?.answers?.answer);
    if (fetchNew) {
      const filteredPaginatedList = paginatedList.filter(item => !selectedVals.some(val => val._id === item._id));
      setGoalsList([...selectedVals, ...filteredPaginatedList]);
    } else {
      setGoalsList([...goalsList, ...paginatedList]);
    }
  };

  const fetchLifeExperiences = async (fetchNew = false, updatedVals = null) => {
    if (fetchNew) {
      setIsLoading(true)
      const { payload } = await dispatch(lifeExperiencesFetchAction({ page: 1, limit: 10, query: `title=${searchValue}` }));
      setIsLoading(false)

      if (!payload.length) {
        setNoLifeExperiencesError(true)
      } else {
        setNoLifeExperiencesError(false)
      }

      if (!payload.length) return setHasMore(false)
      answersExist(payload, true, updatedVals)
      if (currentPage === 1) setCurrentPage(prevState => prevState + 1)

    } else {
      const { payload } = await dispatch(lifeExperiencesFetchAction({ page: currentPage, limit: 10, query: `title=${searchValue}` }));
      if (!payload.length) return setHasMore(false)
      answersExist(payload, false, updatedVals)
      setCurrentPage(prevState => prevState + 1)
    }
  };

  const handleLifeExperienceAdd = (searchValue: string) => {
    dispatch(saveLifeExperiences({ title: searchValue }))
    setSearchValue("")
  }

  //search functionality
  useEffect(() => {
    const delay = setTimeout(() => {
      setGoalsList([])
      fetchLifeExperiences(true);
      setHasMore(true)
    }, 1200);

    return () => clearTimeout(delay);
  }, [searchValue]);

  useEffect(() => {
    dispatch(handleCultureStrategy({
      question: question?._id,
      answer: goalsList.filter(goal => goal.checked).map(goal => goal._id),
      facing: null,
      type: question.type
    }))
  }, [goalsList])

  return (
    <>
      <div className={`${Styles.LifeBoxMainWrapper} ${Styles[question.variant]}`} >
        {question?.variant !== "mentorship_page" ?
          <div className={Styles.LifeIcon}>
            <img fetchPriority="high" decoding="async"loading="lazy" src={icon} alt="Question" />
          </div>
          : ''
        }
        <div className={`${question?.variant !== "mentorship_page" ? Styles.LifeBoxMain : ''}`}>
          <div className={`${question?.variant !== "mentorship_page" ? Styles.LifeHeadingMain : ''} `}>
            <Heading label={title} color="dullBlack" variant={question.variant === "mentorship_page" ? 'heading4' : 'heading3'} />
          </div>
        </div>
      </div>

      <div className={`${question?.variant !== "mentorship_page" ? Styles.LifeBoxMainer : ''}`}>
        <div className={`${Styles.MultiSelectBoxWrapper} `}>
          <div className={`${Styles.selectDropdown} ${question?.variant === "mentorship_page" ? 'p-0' : ''}`}>
            <div className={Styles.selectboxDisplay}>
              <span className={Styles.selectedItem}>
                <input type='search' placeholder={`Search ${title}`} value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
              </span>
              <span className={`${question?.variant == "mentorship_page" ? Styles.iconPrimary : ''}  ${Styles.searchIcon}`}>
                <IconButton icon={<FaSearch />} />
              </span>
            </div>
            <ul
              className={`${Styles.dropdownMenu} ${Styles.show}`} >
              {isLoading ?
                (
                  <div>
                    <p >Loading...</p>
                  </div>
                )
                : (
                  noLifeExperiencesError ?
                    <p>No results found</p>
                    :
                    <InfiniteScroll
                      dataLength={currentPage * 8}
                      next={fetchLifeExperiences}
                      hasMore={hasMore}
                      height={dynamicHeight}
                      className="scrollbar-none"
                      loader={<p>Loading...</p>}>
                      {
                        goalsList?.map((goal: any) => {
                          return (
                            <li className={`${question?.variant == "mentorship_page" ? Styles.mentorship_page_skills : ''}  ${Styles.selectList}`} key={goal._id}>
                              <label htmlFor={goal._id} >
                                <input
                                  type="checkbox"
                                  id={goal._id}
                                  checked={goal.checked}
                                  onChange={() => {
                                    removeGoals(goal);
                                  }}
                                  value={goal.title}
                                />
                                <span className={question.variant === "mentorship_page" ? 'f16' : ''}> {capitalizeUppercaseSentence(goal.title)} </span>
                              </label>
                            </li>
                          );
                        })
                      }
                    </InfiniteScroll>
                )
              }
              <hr />
              {
                question.variant !== "mentorship_page" ?
                  <>
                    <div className={Styles.AddNewSkillHeading}>Create New Life Experience :</div>
                    <li className="" onClick={() => handleLifeExperienceAdd(searchValue)} ><div className={Styles.AddNewSkillValue}>
                      <BiPlus size={20} />
                      {searchValue}
                    </div>
                    </li>
                  </>
                  : ''
              }
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default LifeExperienceWidget;