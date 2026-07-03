import EngangementByPlatform from "src/components/Graphs/EngangementByPlatform"
import Styles from "./styles.module.scss"
import { useSocialStrategy } from "src/hooks/form/useSocialStrategy";
import { useEffect, useState } from "react";

const EngangemtByPlatformGraph = () => {
    const { store: { socialStrategyInsights } } = useSocialStrategy(null)
    const [engagementData, setEngagementData] = useState([])

    useEffect(() => {
        if(socialStrategyInsights?.engagementByPlatform?.series){
            const arr = socialStrategyInsights?.engagementByPlatform?.series?.map((ele) => {
                return { name: ele?.platform, count: ele?.value  }
            })
            setEngagementData(arr)
        }
    }, [socialStrategyInsights])


    return (
        <>
            <div className={Styles.scorecardContent}>
                <div className="text-end">
                    <select className="yearSelect borderLessInput graphik-reg">
                        {Array.from({ length: 5 }, (_, i) => {
                            const year = new Date().getFullYear() - i;
                            return (
                                <option key={year} >Last 30 Days</option>
                            );
                        })}
                    </select>
                </div>
                <div className="mt-2">
                    <EngangementByPlatform
                        data={engagementData}
                        height={280}
                        customizedDots={true}
                    />
                </div>
            </div >
        </>

    )
}

export default EngangemtByPlatformGraph