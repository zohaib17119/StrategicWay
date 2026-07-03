import { FiCalendar } from 'react-icons/fi'
import Heading from 'src/components/common/Heading'
import { dateFormatShort } from 'src/utils/date'
import { formatHomeSurveyGraphData } from 'src/utils/graph'
import Styles from "./styles.module.scss"
import global from "src/global.module.scss";
import CultureScoreCard from '../CultureScoreCard'

const PerformanceGoalGraph = ({ GraphHeading = "", setDateFilter, dateFilter, graphStats }) => {

    return (
        <div className={`me-2 ${global.cardboxshadowqa}`}>
            <Heading label="Performance Goals" customClasses="p-0" variant="FontS28-FontFamSemibold" />
            <div className="dflexCenter justify-content-between mt-4">
                <Heading label={GraphHeading ? GraphHeading : "Goal Progress Graph"} customClasses="f24" variant="heading4" />
                <div className={Styles.alignTheDateWidgetsIcon}>
                    <div className="dflexCenter justify-content-between">
                        <p className="f20 graphik-reg">From: </p>
                        <label htmlFor="calender_date" className={`calenderIconOnly_label_Admin_Dashboard ${Styles.marginBottomOfDateIcon}`} >
                            <input
                                type="date"
                                name="calender_date"
                                id="calender_date"
                                value={dateFilter.startDate}
                                onChange={(e) =>
                                    setDateFilter({
                                        ...dateFilter,
                                        startDate: e.target.value,
                                    })
                                }
                            />
                            <span>
                                <FiCalendar style={{ cursor: 'pointer' }} />
                            </span>
                        </label>
                    </div>
                    <div className="dflexCenter justify-content-between align-items-center px-4">
                        <p className="f20 graphik-reg" >To: </p>
                        <label htmlFor="calender_date" className={`calenderIconOnly_label_Admin_Dashboard ${Styles.marginBottomOfDateIcon}`} >
                            <input
                                type="date"
                                name="calender_date"
                                id="calender_date"
                                value={dateFilter.endDate}
                                onChange={(e) =>
                                    setDateFilter({
                                        ...dateFilter,
                                        endDate: e.target.value,
                                    })
                                }
                            />
                            <span>
                                <FiCalendar />
                            </span>
                        </label>
                    </div>
                </div>
            </div>
            <div className={`${Styles.alignTheDateWidgetsDate} mb-2`}>
                <div className={Styles.dateInpMain}>
                    <div className={Styles.dateFormateStart}>{dateFormatShort(dateFilter.startDate)}</div>
                    <div className={Styles.dateFormateEnd}>{dateFormatShort(dateFilter.endDate)}</div>
                </div>
            </div>
            <CultureScoreCard data={formatHomeSurveyGraphData(graphStats)} customizedDots={true} />
        </div>
    )
}

export default PerformanceGoalGraph