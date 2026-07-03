import Heading from "src/components/common/Heading"
import Styles from "./styles.module.scss"
import CustomSelect from "../CustomSelect"
import SkeletonLoading from "src/components/SkeletonLoading"
import ScoreCardGraphSkeleton from "src/components/SkeltonLoaders/ScoreCardGraphSkeleton"
import { BsArrowsFullscreen } from "react-icons/bs"
import IconButton from "src/components/common/IconButton"
import { useAppSelector } from "src/store"
import { useAuth } from "src/hooks/form/useAuth"
import { useEffect, useState } from "react"
import CultureScoreCard from "src/components/Graphs/CultureScoreCard"
import GraphModal from "../ConversationLogs/Components/Graphs/GraphModal"
import { ScoreCard_Categories, ScoreCard_SubCategories } from "src/constants/OverviewCardData"
import { getScorecardData } from "src/utils/OverviewCardGraphModifier"

const OverViewCard = ({ setShow, show }) => {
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
                    <IconButton
                        icon={<BsArrowsFullscreen fontSize={22} />}
                        onClick={() => setShow(true)}
                        content="Full Screen"
                        customClass="adjustThePadding"
                        className={Styles.enlargeIcon}
                        tooltipPlacement="auto"
                        iconFontSize="f30"
                    />

                    <div className={`text-center mb-3 ${Styles.cultureCardHeading}`}>
                        <Heading label="CULTURE SCORECARD" variant="heading3" />
                    </div>
                    <div className={`dflexCenter w-100 ${Styles.addPadding}`}>
                        <div className={Styles.scorecardContent}>
                            <div className="dflexCenter justify-content-between py-2">
                                <Heading label="Overview" variant="heading4" />
                                {scorecard?.total ? <span className="f14">{scorecard?.total} <span className="f12 c-gray">employees</span></span> : null}
                            </div>
                            <div className={`py-2 mb-4 w-100 ${Styles.scorecardFilterSelecter}`}>
                                <CustomSelect
                                    select_list={ScoreCard_Categories}
                                    selectedItem={selectedScoreCategory}
                                    setSelectedItem={setSelectedScoreCategory}
                                    customClass={"CustomByGraphDropDown"}
                                />
                                <CustomSelect
                                    select_list={ScoreCard_SubCategories}
                                    selectedItem={scoreSubCategory}
                                    setSelectedItem={setScoreSubCategory}
                                    customClass={"CustomByGraphDropDown"}
                                />
                            </div>
                            <SkeletonLoading
                                loaded={scorcardStatus !== "pending"}
                                loader={<ScoreCardGraphSkeleton />}
                            >
                                <CultureScoreCard data={scorecardData}  height={260} customizedDots={true} />
                            </SkeletonLoading>
                        </div>
                    </div>
                </div>
            </div>
            <GraphModal
                Graph={<CultureScoreCard data={scorecardData} height={250} customizedDots={true} />}
                show={show}
                name="CULTURE SCORECARD"
                setShow={setShow}
            />
        </>

    )
}

export default OverViewCard