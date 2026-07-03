import { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import Heading from 'src/components/common/Heading';
import Styles from "./styles.module.scss";
import { store } from "src/store";
import { Link, Outlet, useLocation, useParams } from "react-router-dom";
import { useFireStore } from "src/hooks/useFirestore";
import { useAuth } from "src/hooks/useAuth";
import Button from 'src/components/common/Button'
import { IoMdArrowBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { useResourceGroup } from "src/hooks/form/useResourceGroup";

const ResorceGroupPage = () => {
  const { fireStore, query, where, collection, getDataFromFireStore } =
    useFireStore();
  const [groupInfoOfFirebase, setGroupInfoOfFirebase] = useState(null);
  const params = useParams();
  const navigate = useNavigate();
  const fetchPosts = async () => { };
    const { user } = useAuth();

  const { getGroupInfo, store: { groupInfo } } = useResourceGroup()

  const groupDetails = async () => {
    getGroupInfo();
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

  const location = useLocation();
  const { id } = useParams();
  const tabs = {
    Dashboard: {
      value: 1,
    },
    Feed: {
      value: 2,
    },
    Chat: {
      value: 3,
    },
    Events: {
      value: 4,
    },
    About: {
      value: 5,
    },
  };
  const [value, setValue] = useState(tabs.Dashboard.value);

  const handleClick = (e) => {
    if (e === 1) {
      setValue(tabs.Dashboard.value);
    } else if (e === 2) {
      setValue(tabs.Feed.value);
    } else if (e === 3) {
      setValue(tabs.Chat.value);
    } else if (e === 4) {
      setValue(tabs.Events.value);
    } else if (e === 5) {
      setValue(tabs.About.value);
    }
  };

  useEffect(() => {
    groupDetails();
  }, []); // Fetch initial data when the component mounts

  useEffect(() => {
    fetchPosts();
  }, [store]);
  const navigateToMainPage = () => {
    navigate("/resource-group");
  }

  useEffect(() => {
    if (location?.pathname == `/resource-group-page/${id}/dashboard`) setValue(tabs.Dashboard.value);
    else if (location?.pathname == `/resource-group-page/${id}/feed`) setValue(tabs.Feed.value);
    else if (location?.pathname == `/resource-group-page${id}/chat`) setValue(tabs.Chat.value);
    else if (location?.pathname == `resource-group-page/${id}/events`) setValue(tabs.Events.value);
    else if (location?.pathname == `/resource-group-page/${id}/about`) setValue(tabs.About.value);
  }, [location]);

  useEffect(() => {
    if (!location.state && location.pathname === `/resource-group-page/${id}`) {
      navigate(`/resource-group-page/${id}/dashboard`);
    }
  }, [location, navigate, id]);

  return (
    <>
      <Button
        label="Back to resource groups"
        size="medium"
        variant="outlined"
        icon={<IoMdArrowBack />}
        iconLocation="before"
        onClick={navigateToMainPage}
      />
      <Row className="d-flex align-items-center mb-3">
        <Col md={12}>
          {/* <Can allowedRoles={[roles.ADMIN]}>
            <PageHeader headers={headersAdmin} />
          </Can> */}
          <Heading label="My Resource Group" variant="heading1" />
        </Col>
        {/* <Col md={6}>
          <WorkspaceParticipants />
        </Col> */}
      </Row>
      <Row className="d-flex align-items-center">
        <Col md={1}>
          <div className={Styles.groupMainImg}>
            <img fetchPriority="high" decoding="async"loading="lazy" src={groupInfo?.icon} alt="Resource Imagess" />
          </div>
        </Col>
        <Col md={6} className={Styles.groupHeading}>
          <Heading label={groupInfo?.name} variant="heading3" />
        </Col>
      </Row>
      <div className="resourceTabMenu">
        <div className="recruiting_header my-4">
          <div className="recruiting_header_tabs pl-3">
            <ul className="d-flex">
              <li onClick={() => handleClick(1)} className={value === 1 ? "toggle_before" : "toggle_after"}  >
                <Link to="dashboard" style={{ color: "black" }} > Dashboard </Link>
              </li>
              {
                groupInfo?.members?.find((x) => x?._id == user?._id) ? <>
                  <li onClick={() => handleClick(2)} className={value === 2 ? "toggle_before" : "toggle_after"} >
                    <Link to="feed" style={{ color: "black" }} > Feed </Link>
                  </li>
                  <li onClick={() => handleClick(3)} className={value === 3 ? "toggle_before" : "toggle_after"} >
                    <Link to="chat" state={{info: 'resourceGroup'}} style={{ color: "black" }} > Chat </Link>
                  </li>
                  <li onClick={() => handleClick(4)} className={value === 4 ? "toggle_before" : "toggle_after"} >
                    <Link to="events" style={{ color: "black" }} > Events </Link>
                  </li>
                </> : <>
                  <li style={{ color: "black", fontSize: "18px", fontWeight: "500", marginInline: "20px" }}>Feed</li>
                  <li style={{ color: "black", fontSize: "18px", fontWeight: "500", marginInline: "20px" }}>Chat</li>
                  <li style={{ color: "black", fontSize: "18px", fontWeight: "500", marginInline: "20px" }}>Events</li>
                </>
              }
              <li onClick={() => handleClick(5)} className={value === 5 ? "toggle_before" : "toggle_after"} >
                <Link to="about" style={{ color: "black" }} > About </Link>
              </li>
            </ul>
          </div>
        </div>
        <div style={{ height: "60vh", overflow: "auto" }}>
          <Outlet />
        </div>
      </div>
    </>

  );
};

export default ResorceGroupPage;