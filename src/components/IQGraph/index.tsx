// Styles
import SkeletonLoading from "../SkeletonLoading";
import DashboardSpeedoMeterLoader from "../SkeltonLoaders/DashboardSpeedoMeterLoader/DashboardSpeedoMeterLoader";
import "./index.scss";
import { CgCalendarToday } from "react-icons/cg";


const IQMeter = (props: any) => {

    const arrowPosition = () => {
        if (props?.value) {
            return (((props?.value - 0) * (145 - -145)) / (100 - 0) + -145);
        }
        return -145;
    }

    return (
        <section className="py-4">
            <div className="speedometer__container__wrapper">
                <div className="IQ_one meter_label">
                    0
                </div>
                <div className="IQ_two meter_label">
                    25
                </div>
                <div className="IQ_three meter_label">
                    75
                </div>
                <div className="IQ_four meter_label">
                    50
                </div>
                <div className="IQ_five meter_label">
                    100
                </div>
                <div className="speedometer__container">
                    <div className="speedometer__container__center__point"></div>
                    <div className="speedometer__container__center__wrapper">
                        <div style={{ transform: `rotate(${arrowPosition()}deg)` }} className="arrow_new_container">
                            <div className="arrow_new_IQ"></div>
                        </div>
                        <div className="epns_meter_value">
                            <h3 style={{ fontWeight: "600" }}>{0}</h3>
                            <h2>IQ</h2>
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
            </div>
        </section>
    );
};

const IQGraph = (props: any) => {

    const handleChange = (e) => {
        console.log(e?.target?.value, "IQ Year")
    };

    return (
        <>
            <SkeletonLoading
                loaded={props.status === "pending" ? false : true}
                loader={<DashboardSpeedoMeterLoader />}
            >

                <div >
                    <IQMeter />
                    <div className="text-center pb-5" >
                        <div className="input-wrapper">
                            <CgCalendarToday className="calendarIcon" />
                            <select className="yearSelect borderLessInput m-auto" onChange={handleChange}>
                                {Array.from({ length: 5 }, (_, i) => {
                                    const year = new Date().getFullYear() - i;
                                    return (
                                        <option key={year} value={year}>{year} Season </option>
                                    );
                                })}
                            </select>
                        </div>
                    </div>
                </div>
            </SkeletonLoading>

        </>
    );
};
export default IQGraph;