import { useEffect, useLayoutEffect, useState, useRef } from "react";
import global from "src/global.module.scss";
import Styles from "../../styles.module.scss";
import Styles_module from "./styles.module.scss";
import IconButton from "src/components/common/IconButton";
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "src/store";
import { FiPlus } from "react-icons/fi";
import { handleCultureStrategy, handleCustomGoalModalToggle } from "src/store/apps/categories";
import { FaSearch, FaAngleDown } from "react-icons/fa";
import { useAuth } from "src/hooks/useAuth";
import { useGetCategoriesQuery } from "src/Services/RTK/CategoriesService";
import Heading from 'src/components/common/Heading';
import { catalogAnswerIds } from "src/utils/userCatalogAnswers";

function UserGoalsWidget(question: any) {
  const { permission } = useAuth();

  const dropdownRef = useRef(null);
  const selectionSigRef = useRef<string | null>(null);
  const dispatch = useDispatch<AppDispatch>()
  useGetCategoriesQuery({ isAdmin: !!permission?.BCSAdmin }, { refetchOnMountOrArgChange: false });
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedGoals, setSelectedGoals] = useState<any[]>([]);
  const [goalsList, setGoalsList] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const { business_goals } = useSelector((state: RootState) => state.global);
  const { icon, title } = question.subcategory

  useEffect(() => {
    const search_by_user: any = business_goals?.filter((value: any) => value.title.toLowerCase().includes(searchValue.toLowerCase()));
    const selectedGoalsMap = new Map(selectedGoals.map(goal => [goal._id, goal]));
    const mergedObjects = {};
    search_by_user.forEach(item => {
      const { _id, ...rest } = item;
      if (selectedGoalsMap.has(_id)) { mergedObjects[_id] = { ...rest, checked: true, _id } }
      else { mergedObjects[_id] = { ...rest, checked: false, _id } }
    });
    const finalMergedArray = Object.values(mergedObjects);
    setGoalsList(finalMergedArray)
  }, [searchValue, selectedGoals])

  const selectGoals = (e: any, item: any) => {
    const checked = e.target.checked
    if (!checked) {
      const unselectItem = selectedGoals?.filter((el) => el?._id !== item._id)
      setSelectedGoals(unselectItem)
    }
    if (checked) {
      const itemBody = {
        ...item,
        checked: checked
      }
      const itemExist = selectedGoals.findIndex(goal => goal._id === itemBody._id);
      if (itemExist === -1) return setSelectedGoals([...selectedGoals, itemBody])
    }
  }

  const removeGoals = (selectedItem: any) => {
    const goals = [...selectedGoals]
    const modified = goals.filter((goal: any) => goal?._id !== selectedItem?._id)
    setSelectedGoals(modified)
  }

  // Hydrate before passive effects so we never dispatch an empty WORK_GOALS payload over saved ids while business_goals is still loading.
  useLayoutEffect(() => {
    const raw = question?.answers?.answer;
    if (!Array.isArray(raw) || raw.length === 0) {
      setSelectedGoals([]);
      return;
    }
    const first = raw[0];
    if (typeof first === "object" && first !== null && "_id" in first) {
      setSelectedGoals(
        raw.map((item: any) => ({
          ...item,
          checked: true,
        })),
      );
      return;
    }
    if (!business_goals?.length) return;
    const idSet = new Set(catalogAnswerIds(raw));
    const answersWithChecked = business_goals
      .filter((goal: any) => idSet.has(String(goal?._id)))
      .map((ans: any) => Object.assign({}, ans, { checked: true }));
    setSelectedGoals(answersWithChecked);
  }, [question?.answers?.answer, business_goals, question?._id]);

  useEffect(() => {
    if (!business_goals?.length) return
    setGoalsList(business_goals)
  }, [business_goals])

  const closeMenu = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setShowDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener('click', closeMenu);
    return () => {
      document.removeEventListener('click', closeMenu);
    };
  }, []);


  useEffect(() => {
    const savedIds = catalogAnswerIds(question?.answers?.answer ?? []);
    if (
      savedIds.length > 0 &&
      selectedGoals.length === 0 &&
      (!business_goals || business_goals.length === 0)
    ) {
      return;
    }

    const answer = selectedGoals.map((goal) => goal._id);
    const signature = [...answer].sort().join(",");
    if (selectionSigRef.current !== null && signature === selectionSigRef.current) return;
    selectionSigRef.current = signature;

    if (!question?._id) return;
    dispatch(
      handleCultureStrategy({
        question: question._id,
        answer,
        facing: null,
        type: question.type,
      }),
    );
  }, [dispatch, selectedGoals, business_goals, question?._id, question?.answers?.answer, question?.type]);

  return (
    <>
      <div className={`${Styles.strategyBox}`}>
        <div className={Styles.strategyImg}>
          <div className={global.roundImg40}>
            <img fetchPriority="high" decoding="async"loading="lazy" src={icon} alt="Question" className={global.fullImg} />
          </div>
        </div>
        <div className={Styles.strategyText}>
          <div className={`${Styles.headingBox} ${global.grayBox} ${Styles_module.headingBox}`}>
            <Heading label={title} color="dullBlack" />
          </div>
          {question?.question ? (
            <div className={`${Styles.questionBox} ${'mb-0'}`}>
              <p> {question.question} </p>
            </div>
          ) : (
            ""
          )}
        </div>
      </div>
      <div style={{ marginBottom: '15px' }} className={`${Styles_module.UserGoalsBoxMainer}`}  >
        <div className={`${Styles_module.MultiSelectBoxWrapper} ${global.grayBox}`}>
          <div className={Styles_module.selectDropdown} ref={dropdownRef}>
            <div className={Styles_module.selectboxDisplay}>
              <div className={Styles_module.searchIcon}>
                <IconButton icon={<FaSearch />} />
              </div>

              <div className={Styles_module.selectedItem}>
                <input type='search'
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onClick={() => setShowDropdown(!showDropdown)} />
              </div>

              <div
                className={Styles_module.dropdownIcon}
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <FaAngleDown />
              </div>
              {permission["performanceGoalsAdmin"] ?
                <div className={Styles_module.plusIcon} onClick={() => dispatch(handleCustomGoalModalToggle())}>
                  <FiPlus />
                </div>
                : null}
            </div>
            <ul
              className={` ${Styles_module.dropdownMenu} ${showDropdown ? Styles_module.show : ""
                }`}
            >
              {
                goalsList.map((goal: any) => {
                  return (
                    <li className={Styles_module.selectList} key={goal._id}
                      onClick={() => {
                        setSearchValue(goal.title);
                        setSearchValue('');
                      }}
                    >
                      <label htmlFor={goal._id} >
                        <input type="checkbox" id={goal._id} checked={goal?.checked} onChange={(e) => selectGoals(e, goal)} value={goal.title}
                        />
                        <span> {goal.title} </span>
                      </label>
                    </li>
                  );
                })
              }
            </ul>
          </div>
          <ul className={Styles_module.selectedList}>
            {
              selectedGoals?.map((selected_goal: any) => {
                return (
                  <li className={Styles_module.selectList} key={selected_goal._id}>
                    <label>
                      <input type="checkbox" id={selected_goal._id} checked={selected_goal.checked} onChange={() => removeGoals(selected_goal)} /> <span>{selected_goal.title}</span>
                    </label>
                  </li>
                )
              })
            }
          </ul>
        </div>
      </div>
    </>
  );
}

export default UserGoalsWidget;