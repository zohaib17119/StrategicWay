import Heading from 'src/components/common/Heading'
import NPSGraph from 'src/components/NPSGraph'
import globalStyles from "src/global.module.scss"
import { useDashboard } from 'src/hooks/form/useDashboard'
const SpeedoMeterChartCustomer = ({ selectedDashboard, setSpeedoMeterYear, SpeedoMeterYear }) => {
    const { store: { NPS, status } } = useDashboard()

    return (
        <div className="d-flex flex-column gap-2 bg-transparent">
            <div className={globalStyles.cardboxshadowqa}>
                <div className="text-center mb-3">
                    <Heading label="NET PROMOTER SCORE" className="f28" />

                </div>
                <div className="d-flex justify-content-center">
                    <NPSGraph value={NPS} setSpeedoMeterYear={setSpeedoMeterYear} SpeedoMeterYear={SpeedoMeterYear} status={status} />
                </div>
            </div>
        </div>
    )
}

export default SpeedoMeterChartCustomer