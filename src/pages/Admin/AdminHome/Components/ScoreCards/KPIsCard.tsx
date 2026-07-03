import Heading from "src/components/common/Heading"
import Styles from "./styles.module.scss"
import CustomSelect from "../CustomSelect"
import { BsArrowsFullscreen } from "react-icons/bs"
import IconButton from "src/components/common/IconButton"
import { useEffect, useState } from "react"
import CultureScoreCard from "src/components/Graphs/CultureScoreCard"
import GraphModal from "../ConversationLogs/Components/Graphs/GraphModal"
import { getOneMonthPrevDateForInput, getTodayDateForInput, } from "src/utils/date";
import { useCultureScorecard } from "src/hooks/form/useCultureScorecard"
import { dateToMilliseconds } from "src/utils/dateToMilisecond";
import { getDateRange } from "src/utils/fromDateToDateCal";
import { ScoreCard_Categories } from "src/constants/KPICardData"
import {transformKpisToScorecardData } from "src/utils/KPICardGraphModifier"

const KPISCard = ({ setShow, show }) => {
    const { store: { allCultureScorecardKpis }, getAllScorecardKpis } = useCultureScorecard();
    const [selectedScoreCategory, setSelectedScoreCategory] = useState(ScoreCard_Categories[0]);
    const [scorecardData, setScorecardData] = useState([]);
    const [dateFilter, setDateFilter] = useState({
        startDate: getOneMonthPrevDateForInput(),
        endDate: getTodayDateForInput(),
    });

    useEffect(() => {
        const handleCategories = () => {
            const transformedData = transformKpisToScorecardData(allCultureScorecardKpis);
            setScorecardData(transformedData);
        };

        handleCategories();
    }, [allCultureScorecardKpis]);

    useEffect(() => {
        if (selectedScoreCategory?.value === 'custom') {
            getAllScorecardKpis({
                fromDate: dateToMilliseconds(dateFilter.startDate),
                toDate: Number(dateToMilliseconds(dateFilter.endDate)) + 86399999,
            });
        } else {
            getAllScorecardKpis(getDateRange(selectedScoreCategory.value));
        }
    }, [selectedScoreCategory, dateFilter.startDate, dateFilter.endDate]);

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
                            <div className={`py-2 mb-4 w-100 ${Styles.scorecardFilterSelecter}`}>
                                <Heading label="KPIs" variant="heading4" />
                                <CustomSelect
                                    select_list={ScoreCard_Categories}
                                    selectedItem={selectedScoreCategory}
                                    setSelectedItem={setSelectedScoreCategory}
                                />
                            </div>
                            <CultureScoreCard data={scorecardData}  customizedDots={true}/>
                        </div>
                    </div>
                </div>
            </div>
            <GraphModal
                Graph={<CultureScoreCard data={scorecardData} height={250} customizedDots={true}/>}
                show={show}
                name="CULTURE SCORECARD"
                setShow={setShow}
            />
        </>

    )
}

export default KPISCard