import { lazy, useEffect, useMemo, useCallback, useState, useRef } from "react";
import { useLocation, useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Search from "src/components/common/Search";
import Styles from "./styles.module.scss";
import FunctionDropDown from "./Components/FunctionDropDown";
import GoalsDropDown from "./Components/GoalsDropDown";
import IconButton from "src/components/common/IconButton";
import { useRobiAi } from "src/hooks/useRobiAi";
import { AppDispatch, RootState } from "src/store";
import { getBusinessGoalsFetchAction, getUserBusinessGoalsFetchAction, possesCardsFetchAction, } from "src/store/apps/global";
import { modifyCategoriesDataForMap } from "src/business/BrandCulture";
import { debounce } from "src/utils/debounce";
import InfiniteScroll from "react-infinite-scroll-component";
import Recommendation from "src/components/common/Recommendation";
import RecommendationLoader from "src/components/SkeltonLoaders/RecommendationLoader";
import { useBusiness } from "src/hooks/form/useBusiness";
import RobiService from "src/Services/robi.service";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { useAuth } from "src/hooks/useAuth";
import { useGetCategoriesQuery } from "src/Services/RTK/CategoriesService";
import { useGetRecommendationsInfiniteQuery } from "src/Services/RTK/RecommendationService";
import { addPresentationRecommendations } from "src/store/apps/recommendations";
import { getPresentationRecommendations } from "src/business/presentationDisruption";
import SocketService from "src/Services/socket.service";
import TaskFlowBreadcrumb, { type TaskFlowStep } from "./Components/TaskFlowBreadcrumb";
import TaskServices from "src/Services/task.service";
import { collectWorkGoalAnswerIdsFromCategoriesMap } from "src/utils/userCatalogAnswers";

// Assets
const ToggleButton = lazy(() => import("src/components/common/ToggleButton"));
const RobiBlueGif = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Gifs/RobiAiBlue.gif';
const robiIcon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/RobiIcon.svg';
const robiColorIcon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/ROBIColorIconSvg.svg';

type RecPage = {
  recommendations: any[];
  page: number;
  hasMore: boolean;
  total?: number;
};

const DEFAULT_PAGE: RecPage = { recommendations: [], page: 0, hasMore: true, total: 0 };

function getTaskFlowStepsForRecommendation(elem: any, presentationTasks: any[]): TaskFlowStep[] {
  const steps: TaskFlowStep[] = [];
  const okrTitle = elem?.businessGoalId?.title ?? elem?.action ?? elem?.heading ?? "Recommendation";
  steps.push({ status: "COMPLETE", text: `I have created the OKR: "${okrTitle}"` });
  const recId = String(elem?._id ?? "");
  const tasksForRec = (presentationTasks || []).filter((t: any) => {
    // Check top-level recommendationId (populated object or raw ObjectId string)
    const topLevel = t?.recommendationId?._id ?? t?.recommendationId;
    if (topLevel != null && String(topLevel) === recId) return true;
    // Fallback: tasks created via Robi voice store recommendationId inside robiMeta
    const metaLevel = t?.robiMeta?.recommendationId;
    if (metaLevel != null && String(metaLevel) === recId) return true;
    return false;
  });
  tasksForRec.sort((a: any, b: any) => new Date(a?.createdAt || 0).getTime() - new Date(b?.createdAt || 0).getTime());
  for (const task of tasksForRec) {
    const title = task?.title || "Task";
    const assigneeId = task?.assigneeId;
    const assigneeName =
      assigneeId?.firstName != null && assigneeId?.lastName != null
        ? `${assigneeId.firstName} ${assigneeId.lastName}`
        : assigneeId
          ? "a team member"
          : "a team member";
    const status = (task?.status ?? "").toUpperCase();
    if (status === "COMPLETED") {
      steps.push({ status: "COMPLETE", text: `Task completed: "${title}"` });
    } else if (status === "IN_PROGRESS") {
      steps.push({ status: "IN PROGRESS", text: `In progress: "${title}"` });
    } else {
      steps.push({ status: "PENDING", text: `Waiting on ${assigneeName} to implement: "${title}"` });
    }
  }
  return steps;
}

const RecommendationTab = () => {
  const { id } = useParams();
  const [param] = useSearchParams();
  const facing = param.get("facing") || "EMPLOYEE";
  const presentationId = param.get("presentation-id");
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  const { permission, user } = useAuth();
  const isAdmin = !!permission?.BCSAdmin
  const { setRobiConnection, RobiConnection, setRobiTextInputOpen, ConnectingToVapi } = useRobiAi();
  const { getBusinessDetails, store: { business } } = useBusiness(null);
  
  // Check if on presentation page
  const isOnPresentationPage = useMemo(() => 
    location?.pathname?.includes('/presentation-disruption/v2') && !!presentationId,
    [location?.pathname, presentationId]
  );
  
  // Get presentation recommendations from Redux
  const presentationRecommendations = useSelector((state: RootState) => state.recommendations.presentationRecommendations);
  const [presentationTasks, setPresentationTasks] = useState<any[]>([]);

  const Routes = useMemo(() => ({
    Brand_Strategy: [
      "brand-culture-strategy",
      "/campaign/tasks/dashboard",
      "/notification",
      "/surveys-tabs",
      "/create-a-survey",
      `/create-template/${id}`,
      "/surveys",
      "/goaldetails",
      `/admin/survey-report/${id}`
    ],
  }), [id]);

  const AllPossessCards = useSelector((state: RootState) => state.global.posses_cards);
  const businessGoals = useSelector((state: RootState) => state.global.business_goals);
  const onBCSPage = useMemo(() => location?.pathname?.includes("/brand-culture-strategy"), [location?.pathname]);
  const robiPermission = useMemo(() => checkpermissionFunction(permission, 'robiAi', user?.role_code), [permission, user]);
  const { data: categories = [] } = useGetCategoriesQuery(
    { isAdmin, facing },
    { 
      refetchOnMountOrArgChange: false,
      skip: isOnPresentationPage // Skip on presentation page
    }
  );
  const categoriesMap = useMemo(() => modifyCategoriesDataForMap(categories), [categories]);

  const [ValidPossessCards, setValidPossessCards] = useState([]);
  const [ValidGoals, setValidGoals] = useState([]);
  const [SelectedGoal, setSelectedGoal] = useState({
    _id: null
  });
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [AiRecommendations, setAiRecommendations] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageRecomendations, setPageRecomendations] = useState([]);
  /** Tracks which page we last merged into `pageRecomendations` for infinite scroll (page > 1). */
  const lastAppendedPageRef = useRef(0);
  const debouncedSearch = useMemo(() => debounce(async value => setSearchText(value), 500), [permission]);
  const handleChange = useCallback(e => debouncedSearch(e?.target?.value), [debouncedSearch]);
  const makeBold = useCallback((str, target) => target ? str.replace(new RegExp(target, "gi"), match => `<b class="${Styles.bold}">${match}</b>`) : str, []);

  useEffect(() => {
    if (!facing || isOnPresentationPage) return // Skip on presentation page
    if (!onBCSPage && !businessGoals?.length) {
      if (!isAdmin) {
        dispatch(getUserBusinessGoalsFetchAction(dispatch));
      } else {
        dispatch(getBusinessGoalsFetchAction({ facing }))
      }
    }
  }, [dispatch, businessGoals?.length, isAdmin, onBCSPage, facing, isOnPresentationPage]);

  useEffect(() => {
    if (!facing || isOnPresentationPage) return // Skip on presentation page
    if ((!onBCSPage || (!isAdmin && onBCSPage)) && !AllPossessCards?.length) {
      dispatch(possesCardsFetchAction({
        facing: permission['cultureCheckCustomerFacing'] || permission['cultureCheckEmployerFacing'] ? facing : null
      }));
    }
  }, [AllPossessCards?.length, dispatch, onBCSPage, facing, permission, isAdmin, isOnPresentationPage]);

  const fetchPresentationTasks = useCallback(async () => {
    if (!presentationId) return;
    try {
      const res = await TaskServices.getTasksByPresentationId(presentationId);
      const list = res?.data?.data ?? res?.data;
      setPresentationTasks(Array.isArray(list) ? list : []);
    } catch (e) {
      console.error("[RecommendationTab] Error fetching presentation tasks:", e);
      setPresentationTasks([]);
    }
  }, [presentationId]);

  useEffect(() => {
    if (isOnPresentationPage && presentationId) {
      fetchPresentationTasks();
    }
  }, [isOnPresentationPage, presentationId, fetchPresentationTasks]);

  // Refetch recommendations and tasks when tasks are created from a recommendation
  useEffect(() => {
    if (!isOnPresentationPage || !presentationId) return;
    SocketService.connect();
    const handleTasksCreated = async () => {
      try {
        const [recRes] = await Promise.all([
          getPresentationRecommendations(presentationId),
          fetchPresentationTasks(),
        ]);
        if (recRes?.data) {
          dispatch(addPresentationRecommendations(recRes.data));
        }
      } catch (error) {
        console.error("[RecommendationTab] Error refetching after task creation:", error);
      }
    };
    SocketService.on("presentation-tasks-created", handleTasksCreated);
    return () => {
      SocketService.off("presentation-tasks-created", handleTasksCreated);
    };
  }, [isOnPresentationPage, presentationId, dispatch, fetchPresentationTasks]);
  useEffect(() => {
    if (!categoriesMap.length || !businessGoals?.length || isOnPresentationPage) return;
    let filteredGoals: any[] = [];
    if (!isAdmin) {
      const selectedIds = collectWorkGoalAnswerIdsFromCategoriesMap(categoriesMap);
      filteredGoals = businessGoals.filter((goal: any) => selectedIds.has(String(goal?._id)));
    } else {
      filteredGoals = businessGoals.filter((goal: any) =>
        categoriesMap[1]?.subCategories[0]?.questions?.answers?.answer?.some((answer: any) => answer?._id === goal?._id)
      );
    }
    setValidGoals(filteredGoals);
  }, [categoriesMap, businessGoals, isAdmin, isOnPresentationPage]);
  // 5. Set valid possess cards on location/path change
  useEffect(() => {
    if (!AllPossessCards?.length || !categoriesMap.length || isOnPresentationPage) return; // Skip on presentation page
    const PossessCards = AllPossessCards?.filter((item: any) => permission[item?.permissionModifier]);
    const filterObj = Object?.entries(Routes)?.find(([_, value]) => value.some(sub => sub === location?.pathname));
    const filteredObj = filterObj ? filterObj[0] : "";
    if (onBCSPage) {
      if (isAdmin) {
        setValidPossessCards(PossessCards?.map((PossessCard: any) => ({
          ...PossessCard,
          checked: categoriesMap[2]?.subCategories[0]?.questions?.answers?.answer?.some(answer => answer?._id === PossessCard?._id) || PossessCard?.checked || false
        })))
      } else {
        // Personal culture strategy (same /brand-culture-strategy route, non-admin): no module filter by default — omit `module` from recommendation API until user checks functions.
        setValidPossessCards(PossessCards?.map((PossessCard: any) => ({ ...PossessCard, checked: false })));
      }
    } else {
      const matchedObject = PossessCards.find((obj: any) => obj?.function === filteredObj?.split('_')?.join(' '));
      setValidPossessCards(PossessCards.map((obj: any) => obj === matchedObject ? { ...obj, checked: true } : obj));
    }
  }, [location?.pathname, AllPossessCards?.length, categoriesMap, permission, Routes, isOnPresentationPage]);

  const checkedModules = useMemo(() => ValidPossessCards.filter((el: any) => el?.checked).map((e: any) => e.function), [ValidPossessCards]);
  const modulesToken = useMemo(() => checkedModules.join("|"), [checkedModules]);

  const queryArgs = useMemo(
    () => ({
      isAdmin,
      facing,
      page: currentPage,
      limit: 10,
      searchText: encodeURIComponent(searchText),
      goalId: SelectedGoal?._id,
      module: encodeURIComponent(checkedModules.join(",")),
    }),
    [isAdmin, facing, currentPage, searchText, SelectedGoal?._id, checkedModules]
  );

  // When filters change, reset pagination and local list so queryArgs + UI stay aligned (remount-safe).
  useEffect(() => {
    if (isOnPresentationPage) return;
    lastAppendedPageRef.current = 0;
    setCurrentPage(1);
    setPageRecomendations([]);
  }, [facing, SelectedGoal?._id, modulesToken, isOnPresentationPage, isAdmin, searchText]);

  const {
    data: pageData = DEFAULT_PAGE,
    isFetching,
    isLoading,
    refetch,
  } = useGetRecommendationsInfiniteQuery(queryArgs, {
    refetchOnFocus: false,
    refetchOnReconnect: false,
    refetchOnMountOrArgChange: false,
    skip: isOnPresentationPage, // Skip API call on presentation page
  });
  const { recommendations = [], page = 1, total = 0, hasMore = true } = pageData;

  const handleGPT = useCallback(async () => {
    setIsAiLoading(true);
    const businessData = {
      info: { ...business?.info },
      name: business?.name,
      notes: business?.notes,
      size: business?.size,
    };
    try {
      const res = await RobiService.getRecommendationsFromRobi({
        userRole: user?.roleId?.name,
       "recommendationType": "brandCultureStrategy",
        companyData: JSON.stringify(businessData),
      });
      setAiRecommendations(res?.data?.response?.recommendations || []);
    } catch (err) {
      setRobiConnection(false);
      setRobiTextInputOpen(false);
    } finally {
      setIsAiLoading(false);
    }
  }, [business, user, setRobiConnection, setRobiTextInputOpen]);

  useEffect(() => {
    getBusinessDetails();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (isOnPresentationPage) return;
    const recs = recommendations ?? [];
    const fetchedPage = page ?? 1;
    if (currentPage === 1) {
      lastAppendedPageRef.current = 1;
      setPageRecomendations([...recs]);
      return;
    }
    // Avoid appending while page-2+ request is in flight or before `pageData.page` matches (prevents dupes / wrong slice).
    if (!isFetching && fetchedPage === currentPage && lastAppendedPageRef.current < currentPage) {
      lastAppendedPageRef.current = currentPage;
      setPageRecomendations((prev) => [...prev, ...recs]);
    }
  }, [recommendations, currentPage, page, isFetching, isOnPresentationPage]);
  const showInitialLoader = isLoading && !pageRecomendations.length;
  const showInlineRefresh = !isLoading && isFetching && currentPage === 1;
  
  // Use presentation recommendations when on presentation page, otherwise use API data
  // Filter out soft-deleted recommendations (isDeleted: true) so they don't reappear
  const displayRecommendations = useMemo(() => {
    if (isOnPresentationPage) {
      const list = presentationRecommendations || [];
      return list.filter((r: any) => r?.isDeleted !== true);
    }
    return pageRecomendations;
  }, [isOnPresentationPage, presentationRecommendations, pageRecomendations]);

  return (
    <>
      <div>
        <div className="my-2">
         
            <Search
              placeholder="Search Keyword"
              size="medium"
              icon={true}
              variant="underline"
              onChange={handleChange}
            />
          <div className={Styles.NavigationHeaderMainWrapper}>
            {!isOnPresentationPage && (
              <div className={Styles.DropDrownWrapper}>
                <FunctionDropDown
                  PossessCardsList={ValidPossessCards}
                  setPossessCardsList={setValidPossessCards}
                  setCurrentPage={(e) => {
                    setPageRecomendations([])
                    setCurrentPage(e)
                  }}
                />
                <GoalsDropDown
                  GoalsList={ValidGoals}
                  setSelectedGoal={(goal) => {
                    setPageRecomendations([])
                    setSelectedGoal(goal)
                    setCurrentPage(1)
                  }}
                  SelectedGoal={SelectedGoal}
                />
              </div>
            )}
            {!isOnPresentationPage && (
              <div className="d-flex align-items-center">
                {robiPermission === 'show' ? (
                  <>
                    <div className={Styles.robiAIIcon}>
                      <img
                        src={RobiConnection ? robiColorIcon : robiIcon}
                        className="img-fluid w-75 cursor-pointer"
                        style={RobiConnection ? {} : { opacity: "0.5" }}
                        onClick={async () => {
                          setRobiConnection(!RobiConnection);
                          setRobiTextInputOpen(false);
                          if (!RobiConnection) await handleGPT();
                        }}
                      />
                    </div>
                    <IconButton
                      tooltipPlacement="top"
                      customClass="adjustThePadding"
                      content="Toggle AI Recommendation"
                      icon={
                        <ToggleButton
                          toggle={RobiConnection}
                          size="small"
                          color="primary"
                          setToggle={async () => {
                            setRobiConnection(!RobiConnection);
                            setRobiTextInputOpen(false);
                            if (!RobiConnection) await handleGPT();
                          }}
                        />}
                    />
                  </>
                ) : robiPermission === 'lock' ? (
                  <IconButton
                    tooltipPlacement="top"
                    customClass="adjustThePadding lockGlobalBtn"
                    content="Upgrade to get access"
                    icon={
                      <ToggleButton
                        toggle={RobiConnection}
                        customClasses="cursor-not-allowed"
                        size="small"
                        color="primary"
                        setToggle={() => {
                          setRobiConnection();
                          setRobiTextInputOpen();
                        }}
                      />}
                  />
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className={Styles.RecommendationMainWrapper} id="rec-scroll-container">
        {RobiConnection ? (
          <>
            <div className="text-center">
              <img
                src={RobiBlueGif}
                alt="Logo"
                className={`${Styles.robiBlueGif} ${ConnectingToVapi ? Styles.RobiAiloading : ""}`}
              />
            </div>
            <div className={Styles.AiRecommendationScrollBar}>
              {isAiLoading ? (
                <RecommendationLoader />
              ) : (
                AiRecommendations &&
                AiRecommendations.length > 0 &&
                AiRecommendations.map((item, index) => (
                  <Recommendation
                    key={index}
                    departmentalfunction={item?.functionType ||"Robi"}
                    heading={item?.title}
                    text={item?.longDescription}
                    buttonLabel="Take Action"
                    headingSecondary={null}
                    textSecondary={item?.shortDescription}
                    module={item?.module || ""}
                    {...item}
                  />
                ))
              )}
            </div>
          </>
        ) : showInitialLoader || showInlineRefresh ? (
          <RecommendationLoader />
        ) : !displayRecommendations?.length ? (
          <div className='d-flex justify-content-center align-items-center mt-5'>
            <h6>{isOnPresentationPage ? 'No Presentation Recommendations Found!' : 'No Recommendation Found!'}</h6>
          </div>
        ) : isOnPresentationPage ? (
          // For presentation page: each recommendation with its task flow breadcrumb directly below it
          <div className={Styles.RecommendationScrollBar}>
            {displayRecommendations?.map((elem, index) => (
              <div key={elem?._id}>
                <Recommendation
                  index={index}
                  departmentalfunction={elem?.departmentalfunction || elem?.function}
                  module={elem?.module}
                  heading={elem?.action || elem?.heading}
                  text={elem?.actionDescription || elem?.text}
                  buttonLabel="Take Action"
                  headingSecondary={elem?.action || elem?.heading}
                  textSecondary={elem?.actionShortDescription || elem?.text}
                  {...elem}
                />
                {elem?.status === "task_created" && (
                  <TaskFlowBreadcrumb
                    steps={getTaskFlowStepsForRecommendation(elem, presentationTasks)}
                    title="Take action progress"
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          // For regular pages: Infinite scroll with search
          <InfiniteScroll
            dataLength={displayRecommendations?.length}
            next={() => {
              if (!isFetching && displayRecommendations?.length) {
                setCurrentPage(p => p + 1)
              };
            }}
            hasMore={hasMore}
            height={"auto"}
            scrollableTarget="rec-scroll-container"
            className={displayRecommendations?.length ? Styles.RecommendationScrollBar : ""}
            loader={<RecommendationLoader />}
          >
            {displayRecommendations?.map((elem, index) => {
              const heading = elem?.action && makeBold(elem.action, searchText);
              const text = elem?.actionShortDescription && makeBold(elem?.actionShortDescription, searchText);
              return (
                <Recommendation
                  refetch={refetch}
                  index={index}
                  key={elem?._id}
                  departmentalfunction={elem?.function}
                  module={elem?.module}
                  heading={elem?.action}
                  text={elem?.actionDescription}
                  buttonLabel="Take Action"
                  headingSecondary={heading ? <span dangerouslySetInnerHTML={{ __html: heading }} /> : elem?.action}
                  textSecondary={text ? <span dangerouslySetInnerHTML={{ __html: text }} /> : elem?.actionShortDescription}
                  {...elem}
                />
              );
            })}
          </InfiniteScroll>
        )}
      </div>
    </>
  );
};

export default RecommendationTab;