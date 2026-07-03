import { useState } from 'react'
import Styles from "./Style.module.scss"
import { capitalizeUppercaseSentence } from 'src/utils/text'
const Overview = ({ organization }) => {

    const ScoreCard_Categories = [
        {
            _id: "1",
            value: "all",
            label: "Pass 3 Months",
        },
    ];
    const [selectedScoreCategory, setSelectedScoreCategory] = useState(ScoreCard_Categories[0]);
    return (
        <div className={Styles.OverviewMainWrapper} >
            <div className={Styles.CompanyOverview}>{organization?.short_description}</div>
            {/* <div>
                <div className='d-flex gap-5 align-items-center my-4'>
                    <div className={Styles.GraphHeading}>Buyer Intent</div>
                    <CustomSelect
                        select_list={ScoreCard_Categories}
                        selectedItem={selectedScoreCategory}
                        setSelectedItem={setSelectedScoreCategory}
                    />
                </div>
                <BuyerInterGraph data={EngagementBuyerIntentGraphData} height={300} />
            </div> */}
            <div className={Styles.IndustryMainWrapper}>
                <div className={Styles.IndustryHeading}>Industry</div>
                <div className={Styles.IndustryName}>{capitalizeUppercaseSentence(organization?.industry) || "N/A"}</div>
            </div>
            <div className={Styles.HashtagMainWrapper}>
                <div className={Styles.HashtagHeading}># Employees</div>
                <div className={Styles.HashtagName}>{organization?.estimated_num_employees || "N/A"}</div>
            </div>
            <div className={Styles.LocationMainWrapper}>
                <div className={Styles.LocationHeading}>Location</div>
                <div className={Styles.LocationName}>{organization?.city + ", " + organization?.state + ", " + organization?.country || "N/A"}</div>
            </div>
            <div className={Styles.RevenueMainWrapper}>
                <div className={Styles.RevenueHeading}>Annual Revenue</div>
                <div className={Styles.RevenueName}>{organization?.annual_revenue_printed ? "$ " + organization?.annual_revenue_printed : "N/A"}</div>
            </div>

        </div>
    )
}

export default Overview