import { Col, Row } from "react-bootstrap";
import { lazy, useEffect, useState } from "react";
import FriendSuggestion from "../../../components/common/FriendSuggestion";
import Group from "../../../components/common/Group";
import Heading from "../../../components/common/Heading";
import MentorshipCard from "src/components/MentorshipCard";
import PageSkeletonLoader from "src/components/SkeltonLoaders/PageSkeletonLoader";
import ProfileCover from "../../../components/ProfileCover";
import Recognition from "../../../components/Recognition";
import SkeletonLoading from "src/components/SkeletonLoading";
import Styles from "./index.module.scss";
import { useAuth } from "../../../hooks/form/useAuth";
import ProfileServices from "src/Services/profile.service";
const UploadLoader = lazy(() => import("src/components/UploadLoader"));
import PageHeader from "src/components/PageHeader";
import { headersAdmin } from "src/config/navigation";
import WorkspaceParticipants from "src/components/WorkspaceParticipants";
import { roles } from "src/constants/roles";
import Can from "src/components/Can";
import { useParams, useNavigate } from "react-router-dom";
import { useCommunity } from "src/hooks/form/useCommunity";
import { toast } from "react-toastify";
import RecommandedConnectionsModal from "src/components/Modals/RecommandedConnectionsModal";
import { useFeed } from "src/hooks/form/useFeed";
import Feed from 'src/components/Feed'
import { useResourceGroup } from "src/hooks/form/useResourceGroup";
const UserProfile = (props) => {
  const params = useParams();
  const [recommendedusers, setRecommendedusers] = useState([])
  const [showRecommandedModal, setShowRecommandedModal] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(false);
  const { store: { profile }, fetchUserById, isSelf, followUserProfile } = useCommunity(null)
  const { store: { posts } } = useFeed()

  const handleSeeMoreConnection = () => {
    setShowRecommandedModal(true);
  }
  const { getSuggestions, store: { suggestedGroups } } = useResourceGroup()
  useEffect(() => {
    fetchUserById(params.id)
    ProfileServices.getUsersRecommendations().then((res) => {
      setRecommendedusers(res.data.data)
    })
    getSuggestions();
    ProfileServices.updateProfileViewCount(params.id)

  }, [params.id])

  const onFriendFollow = (userid) => {
    toast.success("User followed successfully")
    followUserProfile(userid)
    ProfileServices.getUsersRecommendations().then((res) => {
      setRecommendedusers(res.data.data)
    })
  }

  const navigate = useNavigate();

  return (
    <SkeletonLoading
      loaded={Object.keys(profile).length !== 0}
      loader={<PageSkeletonLoader />}
    >
      <div>
        {isLoading ?
          <UploadLoader text="Uploading" />
          :
          null}
      </div>
      <Row className="d-flex align-items-center my-4">
        <Col md={12}>
          {/* <Can allowedRoles={[roles.ADMIN]}>
            <PageHeader headers={headersAdmin} />
          </Can> */}
          <Heading label="Account" variant="heading1" />
        </Col>
        {/* <Col md={5}>
          <WorkspaceParticipants />
        </Col> */}
      </Row>
      <Row>
        <Col sm={10} style={{ height: "71vh", overflow: "auto", }}>
          <ProfileCover
            setIsLoading={setIsLoading}
          />

          <Row className={Styles.profileFeed}>
            <Col sm={3}>
              <Recognition
                posts={posts}
                users={[]}
                rewards={[]}
                id={params.id}
              />
              <div className="mt-4">
                <MentorshipCard mentorshipPage={false} />
              </div>
            </Col>
            <Col sm={9} className="mx-auto">
              <Feed />
            </Col>
          </Row>
        </Col>
        <Col sm={2} style={{ height: "70vh", overflowY: "auto" }}>
          <Heading label="Resource Groups" variant="heading5" />
          <p className={Styles.seeMore} onClick={() => navigate('/resource-group')}>See More</p>
          <div className={Styles.grpRecom}>
            {suggestedGroups &&
              suggestedGroups.length ?
              suggestedGroups.map((group) => {
                return (
                  <Group id={group._id} image={group.icon} heading={group.name} />
                )
              }
              ) : <p className="f14">No resource groups</p>}
          </div>
          <div className={Styles.friendRecom}>
            <Heading label="Recommended Connection" variant="heading5" />
            <p className={Styles.seeMore} onClick={handleSeeMoreConnection}>See More</p>
            {recommendedusers.length !== 0 ?
              recommendedusers.slice(0, 5).map((u) => {
                return (
                  <FriendSuggestion
                    userId={u?._id}
                    userImg={u?.profilePicUrl}
                    userName={`${u?.firstName} ${u?.lastName}`}
                    handleClick={() => {
                      onFriendFollow(u?._id);
                    }}
                  />
                );
              }) : <p className="f14">No recommended connection</p>}
          </div>
        </Col>
        <RecommandedConnectionsModal
          show={showRecommandedModal}
          setShow={setShowRecommandedModal}
        />
      </Row>
    </SkeletonLoading>
  );
};

export default UserProfile;