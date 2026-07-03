import { memo, useCallback, useEffect, useMemo, useRef, useState, useDeferredValue } from "react";
import global from "src/global.module.scss";
import Styles from "../../styles.module.scss";
import StylesModule from "./styles.module.scss";
import IconButton from "src/components/common/IconButton";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "src/store";
import { FiPlus } from "react-icons/fi";
import { handleCultureStrategy, handleCustomGoalModalToggle } from "src/store/apps/categories";
import { useSearchParams } from "react-router-dom";
import { getBusinessGoalsFetchAction } from "src/store/apps/global";
import { FaSearch, FaAngleDown } from "react-icons/fa";
import Heading from 'src/components/common/Heading';

function AdminGoalsWidget(questionData: any) {
  const { icon: subcategoryIcon, title: subcategoryTitle } = questionData?.subcategory || {};
  const dispatch = useDispatch<AppDispatch>();
  const [searchParams] = useSearchParams();
  const facingType = searchParams.get("facing") || "EMPLOYEE";
  const selectionSignatureRef = useRef<string>("");
  const fetchedFacingRef = useRef<string>("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGoalIds, setSelectedGoalIds] = useState<Set<string>>(() => new Set());
  const businessGoals = useSelector((state: RootState) => state.global.business_goals || []);
  const deferredSearchTerm = useDeferredValue(searchTerm);

  useEffect(() => {
    if (fetchedFacingRef.current === facingType) return;
    fetchedFacingRef.current = facingType;
    dispatch(getBusinessGoalsFetchAction({ facing: facingType }));
  }, [dispatch, facingType]);

  useEffect(() => {
    const initialAnswers: any[] = questionData?.answers?.answer || [];
    if (!initialAnswers.length || !businessGoals.length) return;
    const answerIds = new Set(initialAnswers.map((ans) => ans?._id));
    const validIds = new Set<string>();
    for (const goal of businessGoals) {
      if (answerIds.has(goal._id)) validIds.add(goal._id);
    }
    setSelectedGoalIds(validIds);
  }, [businessGoals, questionData?.answers?.answer]);

  const filteredGoals = useMemo(() => {
    const query = deferredSearchTerm.trim().toLowerCase();
    return (query ? businessGoals.filter((goal) => (goal.title || "").toLowerCase().includes(query)) : businessGoals)
      .map((goal) => ({
        ...goal,
        checked: selectedGoalIds.has(goal._id)
      }));
  }, [businessGoals, deferredSearchTerm, selectedGoalIds]);

  const handleDropdownToggle = useCallback(() => setIsDropdownOpen((prev) => !prev), []);

  const handleDropdownCloseOnBlur = useCallback((event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node)) {
      setIsDropdownOpen(false);
    }
  }, []);

  const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  }, []);

  const handleGoalSelectionToggle = useCallback((goalId: string) => {
    setSearchTerm("");
    setSelectedGoalIds((prevSelected) => {
      const updatedSelection = new Set(prevSelected);
      updatedSelection.has(goalId) ? updatedSelection.delete(goalId) : updatedSelection.add(goalId);
      return updatedSelection;
    });
  }, []);

  const handleGoalRemove = useCallback((goalId: string) => {
    setSelectedGoalIds((prevSelected) => {
      if (!prevSelected.has(goalId)) return prevSelected;
      const updatedSelection = new Set(prevSelected);
      updatedSelection.delete(goalId);
      return updatedSelection;
    });
  }, []);

  const handleOpenCustomGoalModal = useCallback(() => {
    dispatch(handleCustomGoalModalToggle())
  }, [dispatch]);


  useEffect(() => {
    const currentSignature = Array.from(selectedGoalIds).sort((a, b) => (a > b ? 1 : -1)).join(",");
    if (currentSignature === selectionSignatureRef.current) return;
    selectionSignatureRef.current = currentSignature;
    if (!questionData?._id) return;

    dispatch(
      handleCultureStrategy({
        question: questionData._id,
        answer: currentSignature ? currentSignature.split(",") : [],
        facing: facingType,
        type: questionData.type
      })
    );
  }, [dispatch, selectedGoalIds, questionData?._id, questionData?.type, facingType]);

  return (
    <>
      <div className={Styles.strategyBox}>
        <div className={Styles.strategyImg}>
          <div className={global.roundImg40}>
            <img fetchPriority="high" decoding="async"loading="lazy" src={subcategoryIcon} alt="Question" className={global.fullImg} />
          </div>
        </div>
        <div className={Styles.strategyText}>
          <div className={`${Styles.headingBox} ${global.grayBox} ${StylesModule.headingBox}`}>
            <Heading label={subcategoryTitle} color="dullBlack" />
          </div>
          {questionData?.question && (
            <div className={`${Styles.questionBox} mb-0`}>
              <p>{questionData.question}</p>
            </div>
          )}
        </div>
      </div>

      <div style={{ marginBottom: 15 }} className={Styles.mainWrapper}>
        <div className={`${StylesModule.MultiSelectBoxWrapper} ${global.grayBox}`}>
          <div className={StylesModule.selectDropdown} tabIndex={0} onBlur={handleDropdownCloseOnBlur}>
            <div className={StylesModule.selectboxDisplay}>
              <span className={StylesModule.searchIcon}><IconButton icon={<FaSearch />} /></span>
              <span className={StylesModule.selectedItem}>
                <input type="search" value={searchTerm} onChange={handleSearchChange} onFocus={() => setIsDropdownOpen(true)} />
              </span>
              <span className={StylesModule.dropdownIcon} onClick={handleDropdownToggle}><FaAngleDown /></span>
              <span className={StylesModule.plusIcon} onClick={handleOpenCustomGoalModal} ><FiPlus /></span>
            </div>

            <ul className={`${StylesModule.dropdownMenu} ${isDropdownOpen ? StylesModule.show : ""}`} role="listbox">
              {filteredGoals.length ? (
                filteredGoals.map((goal: any) => (
                  <li key={goal._id} className={StylesModule.selectList}>
                    <button type="button" role="option" aria-selected={goal.checked} className={StylesModule.optionBtn} onClick={() => handleGoalSelectionToggle(goal._id)} >
                      <input type="checkbox" readOnly checked={goal.checked} />
                      <span>{goal.title}</span>
                    </button>
                  </li>
                ))
              ) : (
                <li className={StylesModule.selectList}>
                  <span className={StylesModule.empty}>No goals found</span>
                </li>
              )}
            </ul>
          </div>

          <ul className={StylesModule.selectedList}>
            {Array.from(selectedGoalIds).map((goalId) => {
              const goal = businessGoals.find((g: any) => g._id === goalId);
              if (!goal) return null;
              return (
                <li key={goalId} className={StylesModule.selectList}>
                  <label onClick={() => handleGoalRemove(goalId)}>
                    <input type="checkbox" checked readOnly />
                    <span>{goal.title}</span>
                  </label>
                </li>
              );
            })}
          </ul>

        </div>
      </div>
    </>
  );
}

export default memo(AdminGoalsWidget);