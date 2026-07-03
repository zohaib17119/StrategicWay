import global from "src/global.module.scss";
import Styles from "./styles.module.scss"
import Heading from 'src/components/common/Heading'
import { FiCalendar } from 'react-icons/fi';
import CultureScoreCard from 'src/components/Graphs/CultureScoreCard';
import { formatHomeSurveyGraphData } from 'src/utils/graph';
import moment from 'moment';

const PerformanceGoalGraph = ({ setDateFilter, dateFilter, graphStats }) => {
    return (
        <>

            <div className={global.cardboxshadowqa}>
                <Heading label='Performance Goals' variant="heading1" customClasses="f28 p-0" />
                <div className="dflexCenter justify-content-between mt-4">
                    <Heading label="Goal Progress Graph" customClasses="f24" variant="heading4" />
                    <div className={Styles.alignTheDateWidgetsIcon}>
                        <div className="dflexCenter justify-content-between">
                            <p className="f18 graphik-reg">From: </p>
                            <label htmlFor="calender_date" className={`calenderIconOnly_label_User_Dashboard`} >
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
                            <p className="f18 graphik-reg" >To: </p>
                            <label htmlFor="calender_date" className={`calenderIconOnly_label_User_Dashboard`} >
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
                        <div className={Styles.dateFormateStart}>{moment(dateFilter.startDate).format("DD/MM/YYYY")}</div>
                        <div className={Styles.dateFormateEnd}>{moment(dateFilter.endDate).format("DD/MM/YYYY")}</div>
                    </div>
                </div>
                <CultureScoreCard data={formatHomeSurveyGraphData(graphStats)} customizedDots={false} />
            </div>
        </>
    )
}

export default PerformanceGoalGraph