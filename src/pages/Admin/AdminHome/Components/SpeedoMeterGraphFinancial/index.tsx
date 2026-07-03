import Heading from 'src/components/common/Heading'
import globalStyles from "src/global.module.scss"
import FinanceGraphMeter from 'src/components/FinanceGraph'
const SpeedoMeterChartFinancial = ({
    selectedDashboard,
    setSpeedoMeterYear,
    SpeedoMeterYear,
    revenuePerformance,
    loading,
    periodLabel,
    selectedStartDate,
    selectedEndDate,
    onDateRangeChange,
}) => {
    return (
        <div className="d-flex flex-column gap-2 bg-transparent">
            <div className={globalStyles.cardboxshadowqa}>
                <div className="text-center mb-3">
                    <Heading
                        label="REVENUE PERFORMANCE"
                        style={{ fontSize: "clamp(14px, 4.4vw, 20px)", lineHeight: 1.1, letterSpacing: "-0.02em" }}
                    />
                </div>
                <div className="d-flex justify-content-center">
                    <FinanceGraphMeter
                        setSpeedoMeterYear={setSpeedoMeterYear}
                        SpeedoMeterYear={SpeedoMeterYear}
                        loading={loading}
                        revenuePerformance={revenuePerformance}
                        periodLabel={periodLabel}
                        selectedStartDate={selectedStartDate}
                        selectedEndDate={selectedEndDate}
                        onDateRangeChange={onDateRangeChange}
                    />
                </div>
            </div>
        </div>
    )
}

export default SpeedoMeterChartFinancial
