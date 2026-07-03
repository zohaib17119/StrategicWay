import { Col, Row } from "react-bootstrap"
import ResourceInfoCard from "../ResourceInfoCard"
import global from "src/global.module.scss";
import { useEffect, useRef, useState } from "react";
import CommunityEventCard from "../CommunityEventCard";
import Styles from './styles.module.scss'
import ResourcePostCard from "../ResourcePostCard";
import { useParams } from "react-router-dom";
import { useFireStore } from "src/hooks/useFirestore";
import CommonModal from "../Modals/CommonModal";
import { useResourceGroup } from "src/hooks/form/useResourceGroup";

const ResourceDashboard = () => {
    const { fireStore, query, where, collection, getDataFromFireStore } =
        useFireStore();
    const [showResourseTopPost, setShowResourseTopPost] = useState(false);
    const [groupInfoOfFirebase, setGroupInfoOfFirebase] = useState(null);
    const [PageHeaderHeight, setPageHeaderHeight] = useState(0)
    const pageHeaderRef = useRef(null);
    const params = useParams();
    const { getGroupInfo, store: { groupInfo, status } } = useResourceGroup();
    const groupDetails = async () => {
        getGroupInfo()
        let resourceGroupChatQuery = query(
            collection(fireStore, `chat`),
            where("resourceGroupId", "==", params.id),
            where("type", "==", "resourceGroup")
        );
        let result = await getDataFromFireStore(resourceGroupChatQuery);
        if (result?.length > 0) {
            setGroupInfoOfFirebase(result[0]);
        }
    };

    useEffect(() => {
        groupDetails();
    }, []);

    useEffect(() => {
        const appTheme = JSON.parse(localStorage.getItem('appTheme'))
        const mainHeaderHeight = appTheme?.headerHeight || 120
        setPageHeaderHeight(pageHeaderRef?.current?.offsetHeight + mainHeaderHeight)
    }, [])
    return (
        <>
            <div className="d-flex" >
                <div className={Styles.resourceInfoCard}>
                    <ResourceInfoCard
                        groupInfo={groupInfo}
                        resourceImg={groupInfo?.icon}
                        varient="small"
                    />
                </div>

                <div>
                    <div
                        className={`${global.scrollbarNone} overflow-y-auto`}
                        id="containerElement"
                        style={PageHeaderHeight ? { maxHeight: `calc(100vh - ${PageHeaderHeight}px)` } : { maxHeight: '65vh' }}
                    >
                        <Row>
                            <Col md={12}>
                                {groupInfo?.posts?.length > 0 ?
                                    <ResourcePostCard
                                        CoverPhoto={groupInfo?.posts?.length && groupInfo?.posts[0]?.meta?.attachment[0]?.url}
                                        postOwnerImg={groupInfo?.posts?.length && groupInfo?.posts[0]?.userId?.profilePicUrl}
                                        postOwnerName={groupInfo?.posts?.length && groupInfo?.posts[0]?.userId?.firstName + " " + groupInfo?.posts?.length && groupInfo?.posts[0]?.userId?.lastName}
                                        postedTime="Hot Picks"
                                        PostContent={groupInfo?.posts?.length && groupInfo?.posts[0]?.title}
                                        onClick={() => setShowResourseTopPost(true)}
                                    /> : null}

                            </Col>
                            {groupInfo?.events?.length > 0 ? groupInfo?.events?.map((post: any) => (
                                <Col md={6}>

                                    <CommunityEventCard
                                        _id={post?._id}
                                        postOwner={
                                            post?.userId?.firstName + " " + post?.userId?.lastName ||
                                            "John Doe"
                                        }
                                        postPicture={post?.userId?.profilePicUrl}
                                        eventName={post.title}
                                        eventSchedule={new Date((post?.meta as any)?.startDate).toLocaleString()}
                                        varient="primary"
                                        btnText={new Date((post?.meta as any)?.startDate) > new Date() ? "Add to Calender" : (new Date((post as any)?.startDate) < new Date() && (new Date((post as any)?.endDate) > new Date())) ? "Join" : "View Details"}
                                    />
                                </Col>))
                                : null}
                        </Row>
                    </div>
                </div>
                <CommonModal
                    show={showResourseTopPost}
                    setShow={(e) => setShowResourseTopPost(e)}
                    Component={
                        <ResourcePostCard
                            CoverPhoto={groupInfo?.posts?.length && groupInfo?.posts[0]?.meta?.attachment[0]?.url}
                            postOwnerImg={groupInfo?.posts?.length && groupInfo?.posts[0]?.userId?.profilePicUrl}
                            postOwnerName={groupInfo?.posts?.length && groupInfo?.posts[0]?.userId?.firstName + " " + groupInfo?.posts?.length && groupInfo?.posts[0]?.userId?.lastName}
                            postedTime="Hot Picks"
                            PostContent={groupInfo?.posts?.length && groupInfo?.posts[0]?.title}
                        />
                    } />
            </div>
        </>
    )
}

export default ResourceDashboard