import { Col, Row, Spinner } from "react-bootstrap";
import PageHeader from "src/components/PageHeader";
import { headersAdmin } from "src/config/navigation";
import { roles } from "src/constants/roles";
import Can from "src/components/Can";
import Styles from "./styles.module.scss";
import { FiSearch } from "react-icons/fi";
import global from "src/global.module.scss";
import ProfileServices from "src/Services/profile.service";
import { useEffect, useState } from "react";
import Followers from "src/components/Followers";
import Button from 'src/components/common/Button'
import { IoMdArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import _debounce from "lodash/debounce";
import { toast } from "react-toastify";

import { useAuth } from "src/hooks/useAuth";

const FollowersList = () => {
  const [followingUser, setFollowingUser] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { user: authUser } = useAuth()

  useEffect(() => {
    const debouncedGetFollowingUsers = _debounce(getFollowingUsers, 300);
    debouncedGetFollowingUsers(searchTerm);
    return () => {
      debouncedGetFollowingUsers.cancel();
    };
  }, [searchTerm]);

  const getFollowingUsers = async (term) => {
    try {
      setIsLoading(true);
      const FollowingUsers = await ProfileServices.getFollowers();
      const usersData = FollowingUsers?.data?.data[0]?.followerUserArray;
      const filteredUsers = usersData?.filter(
        (user) =>
          user?.firstName.toLowerCase().includes(term.toLowerCase()) ||
          user?.lastName.toLowerCase().includes(term.toLowerCase())
      );
      setFollowingUser(filteredUsers);
    } catch (error) {
      toast.error("Error fetching followers user");
    } finally {
      setIsLoading(false);
    }
  };

  const navigateToMainPage = () => {
    navigate("/community");
  };

  return (
    <>
      <Button
        label="Back to profile"
        size="medium"
        variant="outlined"
        icon={<IoMdArrowBack />}
        iconLocation="before"
        onClick={navigateToMainPage}
      />
      <Row className="d-flex align-items-center mb-5">
        <Col md={12}>
          <Can allowedRoles={[roles.ADMIN]}>
            <PageHeader headers={headersAdmin} />
          </Can>
        </Col>
        {/* <Col md={5}>
          <WorkspaceParticipants />
        </Col> */}
      </Row>
      <Row>
        <Col>
          <div className={`${Styles.connectionSearch}`}>
            <div
              className={`d-flex align-items-center ${Styles.connectionSearchInput}`}
            >
              <FiSearch />
              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className={`${global.scrollbarNone} ${Styles.connectionList}`}>
            {isLoading ? (
              <div className={Styles.loader}>
                <Spinner animation="border" role="status" variant="secondary">
                  <span className="visually-hidden">Loading...</span>
                </Spinner>
              </div>
            ) : (
              followingUser?.length <= 0 ? (
                <div className={Styles.noFollowers}>
                  No followers found.
                </div>
              ) : (
                followingUser.map((user) => (
                  user?._id !== authUser?._id && (
                    <Followers
                      key={user._id}
                      userID={user._id}
                      followerImg={user.profilePicUrl}
                      followerName={user?.firstName + " " + user?.lastName}
                      followerRole={user?.role}
                    />
                  )
                ))
              )
            )}
          </div>
        </Col>
      </Row>
    </>
  );
};

export default FollowersList;

