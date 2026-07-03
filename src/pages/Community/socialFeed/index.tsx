import { Col, Row } from "react-bootstrap";
import { lazy, useEffect, useRef, useState } from "react";
import FriendSuggestion from "src/components/common/FriendSuggestion";
const Group = lazy(() => import("src/components/common/Group"));
import Heading from 'src/components/common/Heading';
import MediaSelector from "src/components/MediaSelector";
import Styles from "./index.module.scss";
import { useCommunity } from "src/hooks/form/useCommunity";
import { useAuth } from "src/hooks/useAuth";
import ProfileCard from "src/components/ProfileCard";
import PageHeader from "src/components/PageHeader";
import { headersAdmin } from "src/config/navigation";
import ProfileServices from "src/Services/profile.service";
import { toast } from "react-toastify";
import RecommandedConnectionsModal from "src/components/Modals/RecommandedConnectionsModal";
import {  useNavigate } from "react-router-dom";
import { useTransaction } from "src/hooks/form/useTransaction";
import { useFeed } from "src/hooks/form/useFeed";
import Feed from 'src/components/Feed'
import { useResourceGroup } from "src/hooks/form/useResourceGroup";
import MentorshipProfileCard from "src/components/MentorshipProfileCard";

const SocialFeed = () => {
  const [selectedAvatar, setSelectedAvatar] = useState<[any]>();
  const avatarPickerRef = useRef();
  const { store: { profile }, followUserProfile } = useCommunity(null)
  const [showRecommandedModal, setShowRecommandedModal] = useState<boolean>(false);
  const { permission, user } = useAuth();
  const [recommendedusers, setRecommendedusers] = useState([])

  const { getNewsFeed, store: { posts, total: totalPosts } } = useFeed()
  const { getSuggestions, store: { suggestedGroups } } = useResourceGroup()
  const { getPoints, store: { rewards, status } } = useTransaction()
  const navigate = useNavigate();

  const handleSeeMoreConnection = () => {
    setShowRecommandedModal(true);
  }

  const onFriendFollow = (userid) => {
    toast.success("User followed successfully")
    followUserProfile(userid)
    setTimeout(() => {
      ProfileServices.getUsersRecommendations().then((res) => {
        setRecommendedusers(res.data.data)
      })
    }, 2000)
  }
  const handleSelectedAvatarChange = (event) => {
    setSelectedAvatar(() => [null]);
    setSelectedAvatar(() => [event.target.files[0]]);
  };

  useEffect(() => {
    getNewsFeed()
    getSuggestions()
    ProfileServices.getUsersRecommendations().then((res) => {
      setRecommendedusers(res.data.data)
    })
  }, [])

  return (
    <>

      <Row className="d-flex align-items-center mb-5">
        <Col md={12}>
          <PageHeader headers={headersAdmin} />
        </Col>
      </Row>

      <Row>
        <Col sm={10} style={{ height: "80vh", overflow: "auto", }}>
          <div style={{ display: "none" }}>
            <MediaSelector
              handleRef={avatarPickerRef}
              handleAttachedMediaChange={handleSelectedAvatarChange}
            />
          </div>
          <Row className={Styles.profileFeed}>
            <Col sm={3}>
              {/* <Recognition /> */}
              <ProfileCard
                profileCoverImage={user.coverPicUrl}
                profileImage={user.profilePicUrl}
                name={`${user.firstName} ${user.lastName}`}
                designation={user.position}
                mentorshipStatus='Open to Mentorship'
                profileViews={user.profileviews || 0}
                pointsToRedeem={permission["rewardsAdmin"] ?
                  rewards.points :
                  rewards?.pointsToReedem}
                pointsToAward={rewards?.pointsToSend}
              />
              <div className="my-4">
                <MentorshipProfileCard page="socialFeed" />
              </div>
            </Col>
            <Col sm={9} className="mx-auto scrollbar-none">
              <Feed />
            </Col>
          </Row>
        </Col>
        <Col sm={2} style={{ height: "80vh", overflow: "auto", }}>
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
              }) : <p className="f14">No recommended connections</p>}
          </div>
        </Col>
        <RecommandedConnectionsModal
          show={showRecommandedModal}
          setShow={setShowRecommandedModal}
        />
      </Row>
    </>
  );
};

export default SocialFeed;