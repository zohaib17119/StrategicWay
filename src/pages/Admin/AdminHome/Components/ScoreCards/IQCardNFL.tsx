import Heading from "src/components/common/Heading"
import Styles from "./styles.module.scss"
import CustumSelect from "../CustomSelect"
import { BsArrowsFullscreen } from "react-icons/bs"
import IconButton from "src/components/common/IconButton"
import { useEffect, useState } from "react"
import CultureScoreCard from "src/components/Graphs/CultureScoreCard"
import { IQGraphData } from "src/constants/DashboardGraphs"
import GraphModal from "../ConversationLogs/Components/Graphs/GraphModal"
const IQCard = ({ setShow, show }) => {
    const ScoreCard_Categories = [
        {
            _id: "1",
            value: "all",
            label: "Net Rating",
        },
        {
            _id: "2",
            value: "Offensive Rating",
            label: "Offensive Rating",
        },
        {
            _id: "3",
            value: "Defensive Rating",
            label: "Defensive Rating",
        },
    ];

    const ScoreCard_SubCategories = [
        
        {
            _id: "1",
            value: "3 Games",
            label: "3 Games",
        },
        {
            _id: "2",
            value: "5 Games",
            label: "5 Games",
        },
        {
            _id: "3",
            value: "7 Games",
            label: "7 Games",
        },
        {
            _id: "4",
            value: "10 Games",
            label: "10 Games",
        },

    ];
    const [selectedScoreCategory, setSelectedScoreCategory] = useState(ScoreCard_Categories[0]);
    const [scoreSubCategory, setScoreSubCategory] = useState(ScoreCard_SubCategories[0]);
    const [scorecardData, setScorecardData] = useState([]);
    useEffect(() => {
        if (IQGraphData && selectedScoreCategory.value === "all") {
            setScorecardData([
                {
                    name: "DEN",
                    count: IQGraphData.den,
                },
                {
                    name: "SAS",
                    count: IQGraphData.sas,
                },
                {
                    name: "NYK",
                    count: IQGraphData.nyk,
                },
                {
                    name: "DET",
                    count: IQGraphData.det,
                },
                {
                    name: "DET",
                    count: IQGraphData.det,
                },
                {
                    name: "ATL",
                    count: IQGraphData.atl,
                },
                {
                    name: "IND",
                    count: IQGraphData.ind,
                },
                {
                    name: "OKC",
                    count: IQGraphData.okc,
                },
                {
                    name: "NYK",
                    count: IQGraphData.nyk,
                },
                {
                    name: "CLE",
                    count: IQGraphData.cle,
                },
                {
                    name: "CLE",
                    count: IQGraphData.cle,
                },
            ])
        }
    }, [IQGraphData, selectedScoreCategory])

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

                    <div className="text-center mb-3">
                        <Heading
                            label="SCORECARD"
                            variant="heading3"
                        />
                    </div>
                    <div className={`dflexCenter w-100 ${Styles.addPadding}`}>

                        <div className={Styles.scorecardContent}>
                            <div className="dflexCenter justify-content-between py-2 px-3">
                                <Heading label="Points Per Game (10 Games)" variant="heading5" />
                                <span className="f14">
                                    2024 <span className="f12 c-gray">Season</span>
                                </span>
                            </div>
                            <div className={`py-2 gap-0 mb-4 w-100 ${Styles.scorecardFilterSelecter}`}>
                                <CustumSelect
                                    select_list={ScoreCard_Categories}
                                    selectedItem={selectedScoreCategory}
                                    setSelectedItem={setSelectedScoreCategory}
                                />
                                <CustumSelect
                                    select_list={ScoreCard_SubCategories}
                                    selectedItem={scoreSubCategory}
                                    setSelectedItem={setScoreSubCategory}
                                />
                            </div>
                            {/* <SkeletonLoading
                                loaded={scorcardStatus !== "pending"}
                                loader={<ScoreCardGraphSkeleton />}
                            > */}
                            <CultureScoreCard customLimit={true} data={scorecardData} height={260} />
                            {/* </SkeletonLoading> */}
                        </div>
                    </div>
                </div>
            </div>
            <GraphModal
                Graph={<CultureScoreCard data={scorecardData} height={250}  />}
                show={show}
                name="SCORECARD"
                setShow={setShow}
            />
        </>

    )
}

export default IQCard