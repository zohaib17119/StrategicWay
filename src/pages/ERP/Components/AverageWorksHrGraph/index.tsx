import Heading from "src/components/common/Heading"
import Styles from "./styles.module.scss"
import SkeletonLoading from "src/components/SkeletonLoading"
import ScoreCardGraphSkeleton from "src/components/SkeltonLoaders/ScoreCardGraphSkeleton"
import { BsArrowsFullscreen } from "react-icons/bs"
import IconButton from "src/components/common/IconButton"
import { useAppSelector } from "src/store"
import { useAuth } from "src/hooks/form/useAuth"
import { useEffect, useState } from "react"
import { ScoreCard_Categories, ScoreCard_SubCategories } from "src/constants/OverviewCardData"
import { getScorecardData } from "src/utils/OverviewCardGraphModifier"
import GraphModal from "src/components/Graphs/GraphModal"
import WorkedHrGraph from "../WorkedHrGraph"
const exampleData = [
  { categoryA: 50, categoryB: 30, categoryC: 20 },
  { categoryA: 55, categoryB: 35, categoryC: 25 },
  { categoryA: 45, categoryB: 40, categoryC: 30 },
  { categoryA: 60, categoryB: 50, categoryC: 35 },
  { categoryA: 50, categoryB: 55, categoryC: 40 },
  { categoryA: 65, categoryB: 45, categoryC: 50 },
  { categoryA: 55, categoryB: 60, categoryC: 45 },
  { categoryA: 50, categoryB: 65, categoryC: 55 },
  { categoryA: 45, categoryB: 50, categoryC: 60 },
  { categoryA: 40, categoryB: 55, categoryC: 65 },
  { categoryA: 55, categoryB: 60, categoryC: 50 },
  { categoryA: 50, categoryB: 70, categoryC: 75 },
];

const AverageWorksHrGraph = ({ setShow, show }) => {
    const { userScoreCard } = useAuth(null);
    const scorecard = useAppSelector((state) => state.auth.scorecard);
    const scorcardStatus = useAppSelector((state) => state.auth.scorcardStatus);

    const [selectedScoreCategory, setSelectedScoreCategory] = useState(ScoreCard_Categories[0]);
    const [scoreSubCategory, setScoreSubCategory] = useState(ScoreCard_SubCategories[0]);
    const [scorecardData, setScorecardData] = useState([]);

    useEffect(() => {
        const data = getScorecardData(scorecard, selectedScoreCategory.value, scoreSubCategory.value);
        setScorecardData(data);
    }, [scorecard, selectedScoreCategory, scoreSubCategory]);

    useEffect(() => {
        userScoreCard(`category=${selectedScoreCategory.value}&culture_group=${scoreSubCategory.value}`);
    }, [selectedScoreCategory, scoreSubCategory]);

    return (
        <>
            <div className="MarginTopwhenIsResponsive d-flex flex-column gap-2 bg-transparent h-100">
                <div className={Styles.scorecardGraphBox}>
                    {/* <IconButton
                        icon={<BsArrowsFullscreen fontSize={22} />}
                        onClick={() => setShow(true)}
                        content="Full Screen"
                        customClass="adjustThePadding"
                        className={Styles.enlargeIcon}
                        tooltipPlacement="auto"
                        iconFontSize="f30"
                    /> */}

                    <div className="text-center mb-3">
                        <Heading label="Work Orders" variant="heading3" className="text-start mb-4" />
                    </div>
                    <div className={`dflexCenter w-100 ${Styles.addPadding}`}>
                        <div className={Styles.scorecardContent}>
                            <SkeletonLoading
                                loaded={scorcardStatus !== "pending"}
                                loader={<ScoreCardGraphSkeleton />}
                            >
                              <WorkedHrGraph data={exampleData}/>
                            </SkeletonLoading>
                        </div>
                    </div>
                </div>
            </div>
            <GraphModal
                Graph={<WorkedHrGraph data={exampleData} />}
                show={show}
                setShow={setShow}
            />
        </>

    )
}

export default AverageWorksHrGraph