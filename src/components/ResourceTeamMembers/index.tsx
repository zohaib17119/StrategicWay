import { useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import { Col, Row } from "react-bootstrap";
import Heading from "../common/Heading";
import ResourceSingleTeamMember from "../ResourceSingleTeamMember";
import global from "src/global.module.scss";
import InviteMembers from "../InviteMembers";
import { RootState, useAppSelector } from "src/store";

const ResourceTeamMember = ({ members, createdBy }) => {
  const [allUsers, setAllUsers] = useState([]);
  const userList = useAppSelector((state) => state.auth.userList);
  const workspace = useAppSelector((state : RootState) => state.Workspace.workspace);

  const getUsersNotPartipants = (usersList) => {
    const filteredUsers = usersList.filter(
      (user) =>
        !workspace?.workspacesession?.participants.some(
          (participant) => participant._id === user._id
        )
    );
    let addUserIcon = filteredUsers.map((user) => {
      return {
        ...user,
        profilePicUrl: !user.profilePicUrl
          ? `/usericons/UserIcon${Math.floor(Math.random() * 7) + 1}.png`
          : user.profilePicUrl,
      };
    });
    setAllUsers(addUserIcon);
  };

  useEffect(() => {
    if (!userList) return;
    getUsersNotPartipants(userList);
  }, [userList, members]);

  return (
    <>
      <div className={`${global.cardboxshadowqa} my-5`}>
        <div className="d-flex justify-content-between">
          <Heading label="Members" />
          <div className="w-100">
            <InviteMembers
              allUsers={allUsers}
              varient="resourceGrpAbout"
            />

          </div>
        </div>
        <Row>
          <Col className={Styles.RecentSearches}>
            {members?.length &&
              members?.map((member, index) => {
                return (
                  <span key={index}>
                    <ResourceSingleTeamMember
                      userImg={member?.profilePicUrl}
                      username={member?.firstName + " " + member?.lastName}
                      time="online"
                      createdBy={createdBy}
                      role={
                        createdBy?._id == member?._id ? "ADMIN" : member?.type
                      }
                    />
                  </span>
                );
              })}
          </Col>
        </Row>
      </div>
    </>
  );
};

export default ResourceTeamMember;
