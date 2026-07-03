import Heading from 'src/components/common/Heading'
import globalStyles from "src/global.module.scss"
import { useDashboard } from 'src/hooks/form/useDashboard'
import ReconciliationGraph from 'src/components/ReconciliationGraph'
const SpeedoMeterChartRCM = ({ selectedDashboard, setSpeedoMeterYear, SpeedoMeterYear }) => {
    const { store: { NPS, status } } = useDashboard()
    

    return (
        <div className="d-flex flex-column gap-2 bg-transparent">
            <div className={globalStyles.cardboxshadowqa}>
                <div className="text-center mb-3">
                    <Heading label="RECONCILIATION STATUS" className="f28 mt-3" />
                </div>
                <div className="d-flex justify-content-center">
                    <ReconciliationGraph value={NPS} setSpeedoMeterYear={setSpeedoMeterYear} SpeedoMeterYear={SpeedoMeterYear} status={status} />
                </div>
            </div>
        </div>
    )
}

export default SpeedoMeterChartRCM