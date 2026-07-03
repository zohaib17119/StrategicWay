import { lazy, useRef, useState } from "react";
import Search from "src/components/common/Search";
import InfiniteScroll from "react-infinite-scroll-component";
import IconButton from "src/components/common/IconButton";
import Styles from './styles.module.scss';
import MultiSelect from "src/components/MultiSelectDropdown";
import { useRobiAi } from "src/hooks/useRobiAi";
import RightTabeTeamsView from "../RightTabeTeamsView";
import RightTabPlayersRecommendations from "src/components/RightTabPlayersRecommendations";

const ToggleButton = lazy(() => import("src/components/common/ToggleButton"));
const RobiBlueGif = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Gifs/RobiAiBlue.gif'
const robiIcon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/RobiIcon.svg'
const robiColorIcon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/ROBIColorIconSvg.svg'

const MatchupTab = () => {
  const recHeaderRef = useRef(null);
  const [paginatedRecommendations, setPaginatedRecommendations] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const { setRobiConnection, RobiConnection, setRobiTextInputOpen, ConnectingToVapi } = useRobiAi()
  const [apiFunction, setApiFunction] = useState([{
    _id: 'matchups_id',
    title: 'Matchups',
    checked: true,
  }]);
  const [functionNames, setFunctionNames] = useState([]);


  const handleChange = (e: any) => {
    const value = e?.target?.value;
    setCurrentPage(1);
  };

  return (
    <>
      <div ref={recHeaderRef}>
        <div className="my-3">
          <Search placeholder="Search Keyword" size="x-small" icon={true} variant="underline" onChange={handleChange} />
        </div>
        <div className={`dflexCenter flex-nowrap justify-content-between`}>
          <MultiSelect
            setOptions={setApiFunction}
            placeholder="Function"
            setFunctionNames={setFunctionNames}
            functionNames={functionNames}
            options={apiFunction}
            setPaginatedRecommendations={setPaginatedRecommendations}
            setCurrentPage={setCurrentPage}
            setHasMore={setHasMore}
          />
          <div className="dflexCenter">
            <div className={Styles.robiAIIcon}>
              <img fetchPriority="high" decoding="async" src={RobiConnection ? robiColorIcon : robiIcon} className="img-fluid w-75 cursor-pointer" style={RobiConnection ? {} : { opacity: "0.5" }}
                onClick={async () => {
                  setRobiConnection(!RobiConnection)
                  setRobiTextInputOpen(false)
                }}
              />
            </div>
            <IconButton
              tooltipPlacement="top"
              customClass="adjustThePadding"
              content="Toggle AI Recommendation"
              icon={
                <ToggleButton toggle={RobiConnection} size="small" color="primary"
                  setToggle={() => {
                    setRobiConnection(!RobiConnection)
                    setRobiTextInputOpen(false)
                  }}
                />}
            />
          </div>
        </div>
      </div>
      <div className={Styles.RecommendationMainWrapper}>
        <>
          <InfiniteScroll
            dataLength={currentPage * 8}
            hasMore={hasMore}
            height={"auto"}
            className={`${Styles.RecommendationScrollBar}`}
            loader={""}
            next={function () {
              throw new Error("Function not implemented.");
            }}
          >
            {RobiConnection ?
              <>
                <div className="text-center">
                  <img fetchPriority="high" decoding="async" src={RobiBlueGif} alt="Logo" className={`${Styles.robiBlueGif} ${ConnectingToVapi ? Styles.RobiAiloading : ""}`} />
                </div>
                <RightTabPlayersRecommendations />
              </>
              :
              <RightTabeTeamsView />
            }
          </InfiniteScroll>
        </>
      </div>
    </>
  );
};

export default MatchupTab;
