import { Col, OverlayTrigger, Row, Tooltip } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import globalStyles from "src/global.module.scss"
import { useEffect, useState } from "react";
import OKRProgressCard from "src/components/OKRProgressCard";
import EngangemtByPlatformGraph from "src/components/SocialStrategyEngangementGraph";
import Styles from './styles.module.scss'
import { BsArrowsFullscreen, BsChevronLeft, BsChevronRight } from "react-icons/bs";
import EngangmentByPlatformGraphPreviewModal from "src/components/Modals/EngangmentByPlatformGraphPreview";
import StrategyBagdeCard from "src/components/StategyBadgesCards";
import SocialStrategyTrafficSourcesGraph from "src/components/Graphs/SocialStrategyTrafficSourcesGraph";
import { useSocialStrategy } from "src/hooks/form/useSocialStrategy";
import InfiniteScroll from 'react-infinite-scroll-component';
import OKRProgressCardSkeleton from "src/components/SkeltonLoaders/OKRProgressCardSkeletonLoader";
import InstagramInsightsPermissionPanel from "src/components/InstagramInsightsPermissionPanel";

const Insights = () => {

    const limit = 4;
    const [currentPage, setCurrentPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [allPerformanceData, setAllPerformanceData] = useState([]);
        const [showEditModal, setShowEditModal] = useState(false);
    const { getSocialInsights, fetchConnectedSocialAccounts, store: { socialStrategyInsights } } = useSocialStrategy(null)
    const { getAllPerformanceGoals, store: { performanceGoals, performanceGoalCount, socialAccountConnections } } = useSocialStrategy(null);

    const hasData = allPerformanceData.length > 0;

    const handleShowPreview = () => {
        setShowEditModal(!showEditModal)
    };

    // Initial fetch for first page
    const fetchInitialGoals = async () => {
        try {
            const response = await getAllPerformanceGoals({ page: 1, limit: limit });
            const newData = response?.payload?.data?.result || performanceGoals?.result || [];
            
            setAllPerformanceData(newData);
            setCurrentPage(2); // Next page to fetch
            
            // Check if there's more data to load
            const totalItems = performanceGoalCount || newData.length;
            setHasMore(newData.length < totalItems);
        } catch (error) {
            console.error('Error fetching initial goals:', error);
        }
    };

    // Fetch more data for infinite scroll
    const fetchMoreGoals = async () => {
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
            console.error('Error fetching more goals:', error);
            setHasMore(false);
        }
    };

    useEffect(() => {
        getSocialInsights();
    }, []);

    useEffect(() => { 
        fetchInitialGoals();
        fetchConnectedSocialAccounts();
    }, []);

    return (
        <>
            <div>
                {socialAccountConnections?.instagram?.access_token && (
                    <InstagramInsightsPermissionPanel
                        accessToken={socialAccountConnections?.instagram?.meta?.accessToken}
                        defaultInstagramAccountId={
                        socialAccountConnections?.instagram?.meta?.value
                        }
                        autoLoad
                    />
                )}
                <div className={Styles.MainHeading}>Performance Overview</div>

                {
                    socialStrategyInsights?.overview ?
                        <Row className="my-3">
                            <Col xs="12" sm="6" md="3">
                                <StrategyBagdeCard title="Engangement Rate" value={`${socialStrategyInsights?.overview?.engagementRate}k`} />
                            </Col>
                            <Col xs="12" sm="6" md="3">
                                <StrategyBagdeCard title="Traffic from Social" value={`${socialStrategyInsights?.overview?.trafficFromSocial}k`} />
                            </Col>
                            <Col xs="12" sm="6" md="3">
                                <StrategyBagdeCard title="Leads from Social" value={`${socialStrategyInsights?.overview?.leadsFromSocial}`} />
                            </Col>
                            <Col xs="12" sm="6" md="3">
                                <StrategyBagdeCard title="Social Conversion Rate" value={`${socialStrategyInsights?.overview?.socialConversionRate}%`} />
                            </Col>
                        </Row>
                        :
                        ''
                }

                <Row className={`${Styles.boxesResp} my-4`}>
                    <Col md={12} lg={5}>
                        <div className={`${globalStyles.cardboxshadowqa} ${Styles.graphsMinHeight}`}>
                            <SocialStrategyTrafficSourcesGraph
                                data={[
                                    { key: "LinkedIn", value: 25 },
                                    { key: "Direct", value: 25 },
                                    { key: "Organic Search", value: 25 },
                                    { key: "Other Social", value: 25 },
                                ]}
                                total={25500}                
                                rangeLabel="Last 30 Days"    
                            />
                        </div>
                    </Col>
                    <Col md={12} lg={7}>
                        <div className={`${globalStyles.cardboxshadowqa} ${Styles.graphsMinHeight}`}>
                            <div className="d-flex align-items-center justify-content-between mb-3 position-relative">
                                <div className="w-100 text-center">
                                    <Heading
                                        label="ENGAGEMENT BY PLATFORM"
                                        className={`graphik-med ${Styles.engagementHeading}`}
                                        variant="heading3"
                                    />
                                </div>
                                <OverlayTrigger
                                    placement="bottom"
                                    overlay={
                                        <Tooltip id="upload-tooltip" className="custom-tooltip">
                                            See Preview
                                        </Tooltip>
                                    }
                                >
                                    <span
                                        className="c-primary cursor-pointer position-absolute"
                                        style={{ right: '0.5rem' }}
                                        onClick={handleShowPreview}
                                    >
                                        <BsArrowsFullscreen />
                                    </span>
                                </OverlayTrigger>
                            </div>

                            <div className="d-flex align-items-center justify-content-between">
                                <button className="cursor-pointer c-gray" >
                                    <BsChevronLeft size={20} />
                                </button>

                                <div className="flex-grow-1 d-flex justify-content-center">
                                    <EngangemtByPlatformGraph />
                                </div>

                                <button className="cursor-pointer c-primary">
                                    <BsChevronRight size={20} />
                                </button>
                            </div>
                        </div>
                    </Col>
                </Row>
                <Heading label="OKR Progress" variant="heading3" className="my-4" />

                <Row>
                    <Col>
                        <InfiniteScroll
                            dataLength={allPerformanceData.length}
                            next={fetchMoreGoals}
                            hasMore={hasMore}
                            loader={<OKRProgressCardSkeleton />}
                            height="600px"
                            className={Styles.TaskScrollBar}
                            endMessage={
                                <div className={Styles.endMessage}>
                                    <p>You've seen all performance goals!</p>
                                </div>
                            }
                        >
                            {allPerformanceData.map((data, index) => (
                                <OKRProgressCard key={data._id || index} data={data} />
                            ))}
                        </InfiniteScroll>
                    </Col>
                </Row>
            </div>

            <EngangmentByPlatformGraphPreviewModal
                opendia={showEditModal}
                handleClosedia={() => setShowEditModal(false)}
                showDetails={true}
            />
        </>
    )
}
export default Insights;