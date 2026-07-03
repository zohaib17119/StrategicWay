import Heading from 'src/components/common/Heading'
import globalStyles from "src/global.module.scss"
import IQGraph from 'src/components/IQGraph'
import { useDashboard } from 'src/hooks/form/useDashboard'
const SpeedoMeterChartSportIQ = ({ selectedDashboard, setSpeedoMeterYear, SpeedoMeterYear }) => {
    const { store: { eNPS, NPS, status } } = useDashboard()
    return (
        <div className="d-flex flex-column gap-2 bg-transparent">
            <div className={globalStyles.cardboxshadowqa}>
                <div className="text-center mb-3">
                    <Heading label="SPORT TEAM IQ" className="f28" />
                </div>
                <div className="d-flex justify-content-center">
                    <IQGraph setSpeedoMeterYear={setSpeedoMeterYear} SpeedoMeterYear={SpeedoMeterYear} status={status} />
                </div>
            </div>
        </div>
    )
}

export default SpeedoMeterChartSportIQ