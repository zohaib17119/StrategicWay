import Heading from "src/components/common/Heading"
import Styles from "./styles.module.scss"
import CustomSelect from "../CustomSelect"
import { BsArrowsFullscreen } from "react-icons/bs"
import IconButton from "src/components/common/IconButton"
import { useState } from "react"
import CultureScoreCard from "src/components/Graphs/CultureScoreCard"
import GraphModal from "../ConversationLogs/Components/Graphs/GraphModal"
import { ScoreCard_Categories } from "src/constants/KPICardData"

const KPIKeyPerformanceIndicator = ({ setShow, show, kpiTrends }) => {
    const [selectedScoreCategory, setSelectedScoreCategory] = useState(ScoreCard_Categories[0]);
    const toDisplayLabel = (label: string) => label.split(" ").join("\n");
    const scorecardData = Array.isArray(kpiTrends) && kpiTrends.length
        ? kpiTrends.map((trend) => ({
            name: toDisplayLabel(trend?.label ?? "Metric"),
            count: Number(trend?.value ?? 0),
        }))
        : [
            { name: "Churn\nRate", count: 0 },
            { name: "Conversion\nRate", count: 0 },
            { name: "Revenue\nGrowth", count: 0 },
            { name: "Customer\nRetention", count: 0 },
            { name: "Collection\nRate", count: 0 },
            { name: "EBITDA\nMargin", count: 0 },
        ];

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
                        <Heading label="KEY PERFORMANCE INDICATORS" variant="heading3" />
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
                name="KEY PERFORMANCE INDICATORS"
                setShow={setShow}
            />
        </>

    )
}

export default KPIKeyPerformanceIndicator
