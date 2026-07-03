// Styles
import { useEffect, useMemo, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import SkeletonLoading from "../SkeletonLoading";
import DashboardSpeedoMeterLoader from "../SkeltonLoaders/DashboardSpeedoMeterLoader/DashboardSpeedoMeterLoader";
import "./index.scss";
import { CgCalendarToday } from "react-icons/cg";

interface FinanceGraphProps {
    loading?: boolean;
    revenuePerformance?: {
        percentOfTarget?: number;
        generated?: number;
        target?: number;
    };
    periodLabel?: string;
    setSpeedoMeterYear?: (year: number) => void;
    SpeedoMeterYear?: number;
    selectedStartDate?: string;
    selectedEndDate?: string;
    onDateRangeChange?: (startDate: string, endDate: string) => void;
}

const toDateOnly = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

const formatApiDate = (date: Date) => {
    const normalized = toDateOnly(date);
    const year = normalized.getFullYear();
    const month = String(normalized.getMonth() + 1).padStart(2, "0");
    const day = String(normalized.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

const parseApiDate = (value?: string) => {
    if (!value) return null;
    const [yearRaw, monthRaw, dayRaw] = value.split("-");
    const year = Number(yearRaw);
    const month = Number(monthRaw);
    const day = Number(dayRaw);
    if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(day)) return null;
    const parsed = new Date(year, month - 1, day);
    return Number.isNaN(parsed.getTime()) ? null : toDateOnly(parsed);
};

const formatDisplayDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

const getDefaultRange = () => {
    const today = toDateOnly(new Date());
    const start = new Date(today);
    start.setDate(start.getDate() - 29);
    return { start, end: today };
};

const Bullet = ({ backgroundColor, size = "10px", }: { backgroundColor: string; size?: string; }) => {
    return (
        <div className="CirecleBullet"
            style={{
                backgroundColor: `var(${backgroundColor})`,
                width: size,
                height: size,
                borderRadius: size,
                margin: "3px 0px 0px 8px",
            }}
        ></div>
    );
};

const formatCompactNumber = (value: number) => {
    if (!Number.isFinite(value)) return "0";
    return value.toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 1 });
};

const formatCurrency = (value: number) => {
    if (!Number.isFinite(value)) return "$0";
    return value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
};

interface FinanceGraphMeterProps {
    percentOfTarget?: number;
    generatedValue?: number;
    targetValue?: number;
    showPointers?: boolean;
}

const FinanceGraphMeter = ({ 
    percentOfTarget = 0, 
    generatedValue = 0, 
    targetValue = 0,
    showPointers = true 
}: FinanceGraphMeterProps) => {
    const [animate, setAnimate] = useState(false);

    // Trigger animation on mount and when values change
    useEffect(() => {
        setAnimate(false);
        const timer = setTimeout(() => {
            setAnimate(true);
        }, 100);
        return () => clearTimeout(timer);
    }, [percentOfTarget, generatedValue, targetValue]);

    // Gauge arc: angle 0 = 9 o'clock (0%), angle 180 = 3 o'clock (100%).
    // Target IS the 100% mark — always pin it at angle 180.
    const targetAngle = 180;

    // Generated: proportional to target. When exceeding, allow a small
    // visual overrun (up to 1.05×) so the caret sits just past 100%.
    const isExceeding = targetValue > 0 && generatedValue > targetValue;
    const rawGeneratedRatio = targetValue > 0 ? generatedValue / targetValue : 0;
    const generatedAngle = Math.round(Math.min(rawGeneratedRatio, 1.05) * 180);

    // Actual percentage for centre display (uncapped — shows 110% etc.)
    const displayPercent = targetValue > 0
        ? Math.round((generatedValue / targetValue) * 100)
        : Math.round(Math.max(0, percentOfTarget));

    return (
        <section>
            <div className="speedometer__container__wrapper">
                <div className="Enps_one meter_label">
                    0%
                </div>
                <div className="Enps_four meter_label">
                    100%
                </div>
                <div className="speedometer__container">
                    <div className="speedometer__container__center__point"></div>
                    <div className="speedometer__container__center__wrapper">
                        <div style={{ 
                            transform: animate 
                                ? `rotate(${-90 + Math.round((Math.max(0, Math.min(100, percentOfTarget)) / 100) * 180)}deg)` 
                                : 'rotate(-90deg)', 
                            transition: 'transform 1.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s' 
                        }} className="arrow_new_container">
                            <div className="arrow_new"></div>
                        </div>
                        <div className="epns_meter_value" style={{ textAlign: "center" }}>
                            <h3 style={{ 
                                fontWeight: "600",
                                color: isExceeding ? "var(--primary)" : "#000000"
                            }}>{displayPercent}%</h3>
                            <h2 style={{ color: isExceeding ? "var(--primary)" : "#000000" }}>of Target</h2>
                            {isExceeding && (
                                <div className="fp-exceeds-badge" style={{ textAlign: "center" }}>EXCEEDS</div>
                            )}
                        </div>
                    </div>
                    <div className="circle-container">
                        <div className="quarter"></div>
                        <div className="quarter"></div>
                        <div className="quarter"></div>
                        <div className="quarter"></div>
                        <div className="meter_element_rect_left"></div>
                        <div className="meter_element_rect_right"></div>
                    </div>
                </div>
                <div className="cone_white_bottom"></div>
                
                {/* Finance Pointers - carets only (values shown in legend above chart) */}
                {showPointers && (generatedValue > 0 || targetValue > 0) && (
                    <>
                        {/* Generated caret - red, proportionally placed on arc */}
                        <div className="finance-pointer-container">
                            <div 
                                className={`finance-pointer-caret-wrapper ${animate ? 'animate' : ''}`}
                                style={{
                                    transform: animate 
                                        ? `rotate(${generatedAngle - 90}deg) translateY(-120px) rotate(${90 - generatedAngle}deg)`
                                        : `rotate(-90deg) translateY(-120px) rotate(90deg)`
                                }}
                            >
                                <div className="finance-pointer-caret finance-pointer-caret--generated"></div>
                                {isExceeding && (
                                    <div className="fp-exceed-marker">+{displayPercent - 100}%</div>
                                )}
                            </div>
                        </div>

                        {/* Target caret - always at 100% position (3 o'clock) */}
                        <div className="finance-pointer-container">
                            <div 
                                className={`finance-pointer-caret-wrapper ${animate ? 'animate' : ''}`}
                                style={{
                                    transform: animate 
                                        ? `rotate(${targetAngle - 90}deg) translateY(-120px) rotate(${90 - targetAngle}deg)`
                                        : `rotate(-90deg) translateY(-120px) rotate(90deg)`
                                }}
                            >
                                <div className="finance-pointer-caret finance-pointer-caret--target"></div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};

const FinanceGraph = (props: FinanceGraphProps) => {
    const initialRange = useMemo(() => {
        const parsedStart = parseApiDate(props.selectedStartDate);
        const parsedEnd = parseApiDate(props.selectedEndDate);
        if (parsedStart && parsedEnd) {
            return { start: parsedStart, end: parsedEnd };
        }
        return getDefaultRange();
    }, [props.selectedStartDate, props.selectedEndDate]);

    const [rangeStart, setRangeStart] = useState<Date | null>(initialRange.start);
    const [rangeEnd, setRangeEnd] = useState<Date | null>(initialRange.end);
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
    const datePickerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        setRangeStart(initialRange.start);
        setRangeEnd(initialRange.end);
    }, [initialRange.start.getTime(), initialRange.end.getTime()]);

    useEffect(() => {
        if (!isDatePickerOpen) return;

        const handleOutsideClick = (event: MouseEvent) => {
            if (!datePickerRef.current) return;
            if (!datePickerRef.current.contains(event.target as Node)) {
                setIsDatePickerOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, [isDatePickerOpen]);

    const applyDateRange = (startDate: Date, endDate: Date) => {
        const normalizedStart = toDateOnly(startDate);
        const normalizedEnd = toDateOnly(endDate);
        setRangeStart(normalizedStart);
        setRangeEnd(normalizedEnd);
        props.onDateRangeChange?.(formatApiDate(normalizedStart), formatApiDate(normalizedEnd));
    };

    const handleDateRangeSelect = (dates: [Date | null, Date | null]) => {
        const [startDate, endDate] = dates;
        setRangeStart(startDate);
        setRangeEnd(endDate);

        if (startDate && endDate) {
            applyDateRange(startDate, endDate);
            setIsDatePickerOpen(false);
        }
    };

    const handleResetDateRange = () => {
        const defaultRange = getDefaultRange();
        applyDateRange(defaultRange.start, defaultRange.end);
        setIsDatePickerOpen(false);
    };

    const selectedRangeLabel = rangeStart && rangeEnd
        ? `${formatDisplayDate(rangeStart)} - ${formatDisplayDate(rangeEnd)}`
        : props.periodLabel || "Select date range";

    // Pass uncapped percent so the meter can display >100% when exceeding
    const resolvedPercent = Math.max(0, props?.revenuePerformance?.percentOfTarget ?? 0);
    const targetValue = Number(props?.revenuePerformance?.target ?? 0);
    const generatedValue = Number(props?.revenuePerformance?.generated ?? 0);
    const criticalValue = targetValue * 0.5;
    const atRiskValue = targetValue * 0.8;
    const onTrackValue = targetValue;
    const exceedingValue = Math.max(0, generatedValue - targetValue);

    return (
        <>
            <SkeletonLoading
                loaded={props.loading ? false : true}
                loader={<DashboardSpeedoMeterLoader />}
            >
                <div >
                    {/* Generated & Target legend - shown above speedometer to avoid overlap */}
                    {(generatedValue > 0 || targetValue > 0) && (
                        <div className="fp-legend">
                            <div className="fp-legend-item">
                                <span className="fp-legend-dot fp-legend-dot--generated"></span>
                                <span className="fp-legend-label">Generated</span>
                                <span className="fp-legend-value">{formatCurrency(generatedValue)}</span>
                            </div>
                            <div className="fp-legend-item">
                                <span className="fp-legend-dot fp-legend-dot--target"></span>
                                <span className="fp-legend-label">Target</span>
                                <span className="fp-legend-value">{formatCurrency(targetValue)}</span>
                            </div>
                        </div>
                    )}
                    <FinanceGraphMeter 
                        percentOfTarget={resolvedPercent} 
                        generatedValue={Number(props?.revenuePerformance?.generated ?? 0)}
                        targetValue={Number(props?.revenuePerformance?.target ?? 0)}
                        showPointers={true}
                    />

                    <div className="text-center pb-5" >
                        <div className="finance-date-range-wrapper" ref={datePickerRef}>
                            <button
                                type="button"
                                className="finance-date-range-trigger"
                                onClick={() => setIsDatePickerOpen((previous) => !previous)}
                            >
                                <CgCalendarToday className="calendarIcon" />
                                <span className="finance-date-range-label">{selectedRangeLabel}</span>
                                <span className={`finance-date-range-chevron ${isDatePickerOpen ? "open" : ""}`}>▾</span>
                            </button>

                            {isDatePickerOpen && (
                                <div className="finance-date-range-dropdown">
                                    <div className="finance-date-range-panel">
                                        <div className="finance-date-range-calendar">
                                            <DatePicker
                                                inline
                                                monthsShown={1}
                                                selectsRange
                                                startDate={rangeStart}
                                                endDate={rangeEnd}
                                                maxDate={new Date()}
                                                onChange={handleDateRangeSelect}
                                            />
                                        </div>
                                    </div>
                                    <div className="finance-date-range-footer">
                                        <button
                                            type="button"
                                            className="finance-date-range-reset-btn"
                                            onClick={handleResetDateRange}
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <ul className="finance-score-list d-flex flex-wrap justify-content-center justify-content-md-start gap-1">
                        <li className="dflexCenter align-items-start score ">
                            <Bullet backgroundColor={"--dark-secondary"} size="10px" />
                            <div className="BulletLabel">
                                <div className="scoreFontSize">{"CRITICAL"}</div>
                                <div className="scoreFontSize">Below {50}%</div>
                                <div className="scoreFontSize">{formatCompactNumber(criticalValue)}</div>
                            </div>
                        </li>
                        <li className="dflexCenter align-items-start score ">
                            <Bullet backgroundColor={"--secondary"} size="10px" />
                            <div className="BulletLabel">
                                <div className="scoreFontSize">{"AT RISK"}</div>
                                <div className="scoreFontSize">50-80%</div>
                                <div className="scoreFontSize">{formatCompactNumber(atRiskValue)}</div>
                            </div>
                        </li>
                        <li className="dflexCenter align-items-start score ">
                            <Bullet backgroundColor={"--primary"} size="10px" />
                            <div className="BulletLabel">
                                <div className="scoreFontSize">{"ON TRACK"}</div>
                                <div className="scoreFontSize">80-100%</div>
                                <div className="scoreFontSize">{formatCompactNumber(onTrackValue)}</div>
                            </div>
                        </li>
                        <li className="dflexCenter align-items-start score ">
                            <Bullet backgroundColor={"--dark-blue"} size="10px" />
                            <div className="BulletLabel">
                                <div className="scoreFontSize">{"EXCEEDING"}</div>
                                {/* <div className="scoreFontSize">{AvgEnpsScore ? AvgEnpsScore : 0}%</div> */}
                                <div className="scoreFontSize">100%+</div>
                                <div className="scoreFontSize">{formatCompactNumber(exceedingValue)}</div>
                            </div>
                        </li>
                    </ul>

                </div>
            </SkeletonLoading>
        </>
    );
};
export default FinanceGraph;
