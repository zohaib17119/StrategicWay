import { useEffect, useMemo, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { FaPlus } from "react-icons/fa6";
import Button from "src/components/common/Button";
import Search from "src/components/common/Search";
import PageHeader from "src/components/PageHeader";
import PresentationCard from "src/components/PresentationCard";
import PresentationCardFilter from "src/components/PresentationCardFilter";
import { headersAdmin } from "src/config/navigation";
import Styles from "./styles.module.scss";
import PresentationCardSkeleton from "src/components/SkeltonLoaders/PresentationCardSkeleton";
import { useRobiAi } from "src/hooks/useRobiAi";
import { useGetPresentationsInfiniteQuery } from "src/Services/RTK/PresentationService";
import { strategicBusinessPlanPresentation, peopleOrganizationStrategyPresentation, gotomarketStrategyPresentation } from "src/business/presentationDisruption";
import { usePresentationDisruption } from "src/hooks/form/usePresentationDisruption";
import { useNavigate } from "react-router-dom";

const RobiGlowIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Robi+Button.png";

type SortValue = "newest" | "oldest" | "alphabetical";

const Presentations = () => {

  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState(""); // Immediate input value
  const [searchText, setSearchText] = useState(""); // Debounced search value
  const [sort, setSort] = useState<SortValue>("newest");
  const { setRobiConnection, setRobiTextInputOpen } = useRobiAi()
  const options = [
    { value: "1", label: "Sort" },
    { value: "newest", label: "Newest First" },
    { value: "oldest", label: "Oldest First" },
    { value: "alphabetical", label: "Alphabetically" },
  ];

  const {
    store,
    ServerlessGetPresentation,
    ServerlessGetPresentationStatus,
    ServerlessGetPresentationSlides,
    applyProgressFromSocket
  } = usePresentationDisruption(null);
  // Debounce search text updates
  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchText(inputValue);
    }, 2000); // 2-second debounce
    return () => clearTimeout(handler);
  }, [inputValue]);

  // You can wire pagination later; for now always page 1
  const queryArgs = useMemo(() => {
    return {
      page: 1,
      limit: 24,
      searchText,
      sort, // "newest" | "oldest" | "alphabetical"
    };
  }, [searchText, sort]);

  const {
    data = { presentations: [], page: 1, hasMore: false, total: 0 },
    isFetching,
    isLoading,
    refetch,
  } = useGetPresentationsInfiniteQuery(queryArgs, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  const { presentations = [] } = data;

  const handleFilterChange = (opt: { value: string; label: string }) => {
    // We only need the string for RTK args
    if (opt?.value === "newest" || opt?.value === "oldest" || opt?.value === "alphabetical") {
      setSort(opt.value as SortValue);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };


  return (
    <div className={Styles.MainSectionWrapper}>
      <div className="d-flex gap-3 mt-xl-2">
        <div className={Styles.robiglow}>
          <img fetchPriority="high" decoding="async" src={RobiGlowIcon} alt="Robi Glow Icon" id="logo" />
        </div>
        <PageHeader headers={headersAdmin} />
      </div>
      <div className={`${Styles.MainSectionWrapperBtn} ${Styles.MainSectionBtn} my-3 `}>
        {/* <Button
          label="Create Financial Pulse check Presentation"
          variant="outlined"
          color="black"
          size="large"
          icon={<FaPlus />}
          customClasses="AdjustThepaddingOfCreateFormButtonCultureCheck"
          onClick={async () => {
            let res: any = await peopleOrganizationStrategyPresentation("Acme Co.")
            if (res) {
              const presentationId = res?.data?.presentationId || res?.presentationId;

              setRobiConnection(false);
              setRobiTextInputOpen(false);
              if (presentationId) {
                navigate(`/presentation-disruption/v2?presentation-id=${presentationId}`);
              } else {
                navigate(`/presentations`);
              }
              // setRobiConnection(true)
              // setRobiTextInputOpen(true)
            }
          }}
        /> */}
        <Button
          label="Create New Presentation"
          variant="outlined"
          color="black"
          size="large"
          icon={<FaPlus />}
          customClasses="AdjustThepaddingOfCreateFormButtonCultureCheck"
          onClick={async () => {
            setRobiConnection(true)
            setRobiTextInputOpen(true)
          }}
        />
        {/* <Button
          label="Go-To-Market Strategy"
          variant="outlined"
          color="black"
          size="large"
          icon={<FaPlus />}
          customClasses="AdjustThepaddingOfCreateFormButtonCultureCheck"
          onClick={async () => {
            const res: any = await gotomarketStrategyPresentation("Bennett Thrasher");
            if (res) {
              const presentationId = res?.data?.presentationId || res?.presentationId;
              setRobiConnection(false);
              setRobiTextInputOpen(false);
              if (presentationId) {
                navigate(`/presentation-disruption/v2?presentation-id=${presentationId}`);
              } else {
                navigate(`/presentations`);
              }
            }
          }}
        /> */}
      </div>
      <Row className="justify-content-between">
        <Col sm={12} md={4} className="d-flex align-items-center">
          <PresentationCardFilter
            onchangedValue={handleFilterChange}
            defaultValue="newest"
            fiterOptions={options}
          />
        </Col>
        <Col sm={12} md={8} lg={6} xl={4}>
          <Search
            placeholder="Search"
            icon={true}
            variant="search1"
            value={inputValue}
            onChange={handleSearchChange}
          />
        </Col>
      </Row>

      {/* Loader */}
      {(isLoading || isFetching) && <PresentationCardSkeleton />}

      {/* List */}
      {!isLoading && !isFetching && (
        <div className={`gap-4 mb-4 mt-xl-4 position-relative ${Styles.PresentationMainSectionWrapper}`}>
          {presentations?.length > 0 ? (
            presentations.map((presentation: any) => {
              if (presentation?.presentationType === 'sales-and-marketing') return null;

              return (
                <PresentationCard
                  key={presentation?._id}
                  presentationData={presentation}
                  heading={presentation?.presentationTitle || "Untitled Presentation"}
                  link={
                    presentation?._id
                      ? `presentation-disruption/v2?presentation-id=${presentation._id}`
                      : null
                  }
                  desc={presentation?.presentationDescription || "No description available"}
                />
              );
            })
          ) : (
            <p className="text-center mt-4">No presentations found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Presentations;