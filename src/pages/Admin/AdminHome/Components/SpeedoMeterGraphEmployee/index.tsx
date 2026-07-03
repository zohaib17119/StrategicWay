import Heading from 'src/components/common/Heading'
import ENPSGraph from 'src/components/ENPSGraph'
import globalStyles from "src/global.module.scss"
import { useDashboard } from 'src/hooks/form/useDashboard'

const SpeedoMeterChartEmployee = ({ selectedDashboard, setSpeedoMeterYear, SpeedoMeterYear }) => {
    const { store: { eNPS, status } } = useDashboard()
    const hostname = window.location.hostname;
    const subdomain = hostname.split(".")[0] || hostname.split(":")[0];
    return (
        <div className="d-flex flex-column gap-2 bg-transparent">
            <div className={globalStyles.cardboxshadowqa}>
                <div className="text-center mb-3">
                    <Heading label={`${subdomain == "tuskegee" ? 'NET PROMOTER SCORE' : 'EMPLOYER NET PROMOTER SCORE'}`} className="f28" />
                </div>
                <div className="d-flex justify-content-center">
                    <ENPSGraph value={eNPS} setSpeedoMeterYear={setSpeedoMeterYear} SpeedoMeterYear={SpeedoMeterYear} status={status} />
                </div>
            </div>
        </div>
    )
}

export default SpeedoMeterChartEmployee