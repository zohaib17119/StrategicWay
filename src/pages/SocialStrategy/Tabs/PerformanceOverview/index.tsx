import OKRProgressCard from "src/components/OKRProgressCard";
import Styles from "./styles.module.scss"
import ContentThemeCalendar from "src/components/ContentThemeCalendar";
import { useSocialStrategy } from "src/hooks/form/useSocialStrategy";
import { useEffect, useState } from "react";
import InfiniteScroll from 'react-infinite-scroll-component';
import OKRProgressCardSkeleton from "src/components/SkeltonLoaders/OKRProgressCardSkeletonLoader";

const PerformanceOverview = ({ onNavigateToCalendar }) => {

    const limit = 3;
    const [currentPage, setCurrentPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [allPerformanceData, setAllPerformanceData] = useState([]);
    const {getAllPerformanceGoals, store:{ performanceGoals, performanceGoalCount, socialCampagins }} = useSocialStrategy(null);
    
    // Navigate to calendar tab
    const navigateToCalendar = () => {
        if (onNavigateToCalendar) {
            onNavigateToCalendar();
        }
    }

    // Initial fetch for first page
    const fetchInitialCampaigns = async () => {
        try {
            const response = await getAllPerformanceGoals({ page: 1, limit: limit });
            const newData = response?.payload?.data?.result || performanceGoals?.result || [];
            
            setAllPerformanceData(newData);
            setCurrentPage(2); // Next page to fetch
            
            // Check if there's more data to load
            const totalItems = performanceGoalCount || newData.length;
            setHasMore(newData.length < totalItems);
        } catch (error) {
            console.error('Error fetching initial campaigns:', error);
        }
    };

    // Fetch more data for infinite scroll
    const fetchMoreCampaigns = async () => {
        try {
            const response = await getAllPerformanceGoals({ page: currentPage, limit: limit });
            const newData = response?.payload?.data?.result || performanceGoals?.result || [];
            
            if (newData.length === 0) {
                setHasMore(false);
                return;
            }

            // Append new data to existing data
            setAllPerformanceData(prevData => [...prevData, ...newData]);
            setCurrentPage(prevPage => prevPage + 1);
            
            // Check if we've reached the end
            const totalLoadedItems = allPerformanceData.length + newData.length;
            const totalItems = performanceGoalCount || totalLoadedItems;
            setHasMore(totalLoadedItems < totalItems);
        } catch (error) {
            console.error('Error fetching more campaigns:', error);
            setHasMore(false);
        }
    };
    
    useEffect(() => {
        fetchInitialCampaigns();
    }, []);

    return (
        <div>
            <div className={Styles.MainHeading}>Performance Overview</div>
            <div>
                {
                    allPerformanceData?.length > 1 ?
                        <InfiniteScroll
                            dataLength={allPerformanceData.length}
                            next={fetchMoreCampaigns}
                            hasMore={hasMore}
                            loader={<OKRProgressCardSkeleton />}
                            height="400px"
                            className={Styles.TaskScrollBar}
                            endMessage={
                                <div className={Styles.endMessage}>
                                    <p>You&apos;ve seen all performance goals!</p>
                                </div>
                            }
                        >
                            {allPerformanceData.map((data, index) => (
                                <div className="px-3 my-3" key={data.id || index}>
                                    <OKRProgressCard key={data.id || index} data={data} />
                                </div>
                            ))}
                        </InfiniteScroll>

                        :
                        allPerformanceData.map((data, index) => (
                            <div className="px-3 my-3" key={data.id || index}>
                                <OKRProgressCard key={data.id || index} data={data} />
                            </div>
                        ))
                }
            </div>

            <div className="d-flex justify-content-between align-items-center my-2">
                <div className={Styles.ThemeCalendarHeading}>Content Theme Calendar</div>
                <div className={Styles.GoToCalendarButton} onClick={navigateToCalendar}>Go To Calendar</div>
            </div>

            <div>
                <ContentThemeCalendar data={socialCampagins} />
            </div>
        </div>
    )
}

export default PerformanceOverview;