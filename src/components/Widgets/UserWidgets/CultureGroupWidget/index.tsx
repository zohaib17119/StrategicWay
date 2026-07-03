import { useEffect, useState } from "react";
import global from "src/global.module.scss";
import Styles from "./styles.module.scss";
import IconButton from "src/components/common/IconButton";
import { useDispatch } from "react-redux"
import { AppDispatch } from "src/store";
import { capitalizeUppercaseSentence } from "src/utils/text";
import InfiniteScroll from 'react-infinite-scroll-component';
import { cultureGroupsFetchAction } from "src/store/apps/global";
import { handleCultureStrategy } from "src/store/apps/categories";
import { FaSearch } from "react-icons/fa";
import Heading from 'src/components/common/Heading';
import { catalogAnswerContainsId } from "src/utils/userCatalogAnswers";

function CultureGroupWidget(question: any) {
  const dispatch = useDispatch<AppDispatch>()
  const [goalsList, setGoalsList] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [noLifeGroupsError, setNoLifeGroupsError] = useState(false)
  const { icon, title } = question.subcategory

  const removeGoals = (item: any) => {
    const ara1_cp = JSON.parse(JSON.stringify(goalsList));
    const index = ara1_cp.findIndex((ele) => ele._id === item._id);
    ara1_cp[index].checked = !ara1_cp[index].checked;
    setGoalsList(ara1_cp);
  }

  const answersExist = (paginatedList, fetchNew = false) => {
    const selectedVals = question?.answers?.answer || [];

    const updatedPaginatedList = paginatedList.map((item) => {
      const isChecked = catalogAnswerContainsId(selectedVals, item._id);
      return { ...item, checked: isChecked };
    });

    setGoalsList(fetchNew ? updatedPaginatedList : [...goalsList, ...updatedPaginatedList]);
  }

  const fetchLifeGroups = async (fetchNew = false) => {
    if (fetchNew) {
      setIsLoading(true)
      const { payload } = await dispatch(cultureGroupsFetchAction({ page: 1, limit: 8, query: `title=${searchValue}` }));
      setIsLoading(false)

      if (!payload.length) {
        setNoLifeGroupsError(true)
      } else {
        setNoLifeGroupsError(false)
      }

      if (!payload.length) return setHasMore(false)
      answersExist(payload, true)
      if (currentPage === 1) setCurrentPage(prevState => prevState + 1)

    } else {
      const { payload } = await dispatch(cultureGroupsFetchAction({ page: currentPage, limit: 8, query: `title=${searchValue}` }));
      if (!payload.length) return setHasMore(false)
      answersExist(payload, false)
      setCurrentPage(prevState => prevState + 1)
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      setGoalsList([])
      fetchLifeGroups(true);
      setCurrentPage(1)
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
      <div className={`${Styles.CultureBoxMainWrapper} ${Styles[question.variant]}`} >
        {question?.variant !== "mentorship_page" ?
          <div className={Styles.CultureIcon}>
            <img fetchPriority="high" decoding="async"loading="lazy" src={icon} alt="Question" className={global.fullImg} />
          </div>
          : ''
        }
        <div className={`${question?.variant !== "mentorship_page" ? Styles.CultureBoxMain : ''}`}>
          <div className={`${question?.variant !== "mentorship_page" ? Styles.CultureHeadingMain : ''} `}>
            <Heading label={title} color="dullBlack" variant={question.variant === "mentorship_page" ? 'heading4' : 'heading3'} />
          </div>
        </div>
      </div>
      <div className={`${question?.variant !== "mentorship_page" ? Styles.CultureBoxMainer : ''}`}>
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
                  noLifeGroupsError ?
                    <p>No results found</p>
                    :
                    <InfiniteScroll
                      dataLength={currentPage * 8}
                      next={fetchLifeGroups}
                      hasMore={hasMore}
                      height={200}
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
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default CultureGroupWidget;