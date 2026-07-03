import CustomSelect from "src/pages/Admin/AdminHome/Components/CustomSelect";
import Styles from "./styles.module.scss"
import { useState } from "react";
import EngagementInsightsCard from "src/components/common/EngagementInsightsCard";

const Insights = ({ organization }) => {
    const InsightsCategory = [
        {
            _id: "1",
            value: "technology",
            label: "Technology",
        },
        {
            _id: "2",
            value: "funds",
            label: "Funds",
        },
        {
            _id: "3",
            value: "job_post",
            label: "Job Post",
        },

    ];
    const [selectedCategory, setSelectedCategory] = useState(InsightsCategory[0]);
    return (
        <div className={Styles.InsightsMainWrapper}>
            <div className={Styles.DropdownMain}>
                <CustomSelect
                    select_list={InsightsCategory}
                    selectedItem={selectedCategory}
                    setSelectedItem={setSelectedCategory}
                />
            </div>
            <div>
                {selectedCategory?.value === "job_post" && organization?.organization_job_postings?.length ? organization?.organization_job_postings?.map((el) => {
                    return (
                        <>
                            <EngagementInsightsCard
                                Label={"JOB POST"}
                                InsightsHeading={el?.title}
                                Date={el?.posted_at}
                                onClick={() => window.open(el?.url)}
                            />
                        </>
                    )
                })
                    : selectedCategory?.value === "technology" && organization?.current_technologies?.length ? organization?.current_technologies?.map((el) => {
                        return (
                            <>
                                <EngagementInsightsCard
                                    Label={"TECHNOLOGY"}
                                    InsightsHeading={el?.name}
                                    InsightsDescription={el?.category}
                                    Date={el?.posted_at}
                                    onClick={() => window.open(el?.url)}
                                />
                            </>
                        )
                    }) : selectedCategory?.value === "funds" && organization?.funding_events?.length ? organization?.funding_events?.map((el) => {
                        return (
                            <>
                                <EngagementInsightsCard
                                    Label={"FUNDS"}
                                    InsightsHeading={`$ ${el?.amount}`}
                                    InsightsDescription={el?.investors}
                                    Date={el?.date}
                                    onClick={() => window.open(el?.news_url)}
                                />
                            </>
                        )
                    })
                        : <div className='d-flex justify-content-center align-items-center' style={{ height: "calc(100vh - 470px)" }}>No {selectedCategory?.label} Found</div>}


                {/* <EngagementInsightsCard
                    Label={"NEW HIRE"}
                    InsightsHeading={"Software Engineer in Atlanta, GA"}
                />
                <EngagementInsightsCard
                    Label={"NEW ARTICLE"}
                    InsightsHeading={"QuantumTech pioneers massive innovation"}
                />
                <EngagementInsightsCard
                    Label={"NEW HIRE"}
                    InsightsHeading={"Software Engineer in Atlanta, GA"}
                />
                <EngagementInsightsCard
                    Label={"NEW ARTICLE"}
                    InsightsHeading={"John Smith at QuantumTech: “This is a quote that I said”"}
                /> */}


            </div>
        </div>
    )
}

export default Insights