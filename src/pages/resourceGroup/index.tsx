import { Row, Col } from "react-bootstrap";
import Group from "../../components/common/Group";
import Heading from "../../components/common/Heading";
import Search from "../../components/common/Search";
import Styles from "./styles.module.scss";
import React, { useEffect } from "react";
import global from "../../global.module.scss";
import Button from "../../components/common/Button";
import { useNavigate } from "react-router-dom";
import { useFireStore } from "src/hooks/useFirestore";
import { toast } from "react-toastify";
import { useResourceGroup } from "src/hooks/form/useResourceGroup";
import { useAppSelector } from "src/store";
import { FaPlus, } from "react-icons/fa";
import { useAuth } from "src/hooks/useAuth";

const ResourceGroup = () => {
  const { permission, user } = useAuth();
  const { getGroups, joinGroup, store: { groups } } = useResourceGroup();
  const {
    fireStore,
    collection,
    where,
    query,
    getDataFromFireStore,
    updateDataInFireStore,
  } = useFireStore();

  const navigate = useNavigate();

  const joinResourceGroup = async (id: string) => {
    let resourceGroupChatQuery = query(
      collection(fireStore, `chat`),
      where("resourceGroupId", "==", id),
      where("type", "==", "resourceGroup")
    );
    let result = await getDataFromFireStore(resourceGroupChatQuery);
    if (result?.length > 0) {
      const currentGroupInfo = result[0];
      const currentPresentMembers = [...currentGroupInfo?.membersId];
      currentPresentMembers?.push(user?._id);
      let updateDataFirebasePayload = {
        ...currentGroupInfo,
        membersId: currentPresentMembers,
      };
      await updateDataInFireStore(
        currentGroupInfo?.id,
        updateDataFirebasePayload,
        "chat"
      );
    }
    joinGroup(id)
  };

  useEffect(() => {
    getGroups();
  }, []);

  const [searchValue, setSearchValue] = React.useState("");
  const searchGroups = () => {
    if (!searchValue) return groups?.suggestedGroups
    return groups?.suggestedGroups?.filter((group) => group?.name?.toLowerCase().includes(searchValue?.toLowerCase()))
  }
  return (
    <>
      <Row className="mb-2">
        <Col md={12}>
          {/* <Can allowedRoles={[roles.ADMIN]}>
            <PageHeader headers={headersAdmin} />
          </Can> */}
          <Heading label="My Resource Group" variant="heading1" />
        </Col>
        {/* <Col md={6} className="d-flex">
          <WorkspaceParticipants />
        </Col> */}
      </Row>

      <Row className={`${Styles.alighnBaseLine} ${Styles.spaceBetween}`}>
        <Col sm={9}>
          {permission["resourceGroupAdmin"] ? (
            <div
              className={Styles.CreateResourceGroupBtn}
              onClick={() => navigate("/create-resource-group")}
            >
              <Button
                label="Create Resource Group"
                icon={<FaPlus />}
              />
            </div>
          ) : null}
          <div className={Styles.resourceGroupList}>
            {groups?.joindedGroups?.length ? (
              groups?.joindedGroups?.map((group) => {
                return (
                  <Group
                    id={group?._id}
                    image={group?.icon}
                    heading={group?.name}
                    subHeading={group?.members?.length + " members"}
                    fontVariant="large"
                    border="borderBottom"
                    variant="large"
                    action={
                      <span
                        className={`${global.redDot} ${global.redDotLg}`}
                      ></span>
                    }
                    redirectUrl={`/resource-group-page/${group?._id}`}
                  />
                );
              })
            ) : (
              <Heading label="No Joined Groups" variant="heading3" />
            )}
          </div>
          <Row className={`${Styles.spaceBetween} ${Styles.findMoreGrp} mb-5`}>
            <Col sm={6}>
              <Heading label="Find More Groups" variant="heading3" />
            </Col>
            <Col sm={6}>
              <Search
                placeholder="Search  resource groups"
                icon={true}
                variant="search1"
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </Col>
          </Row>
          <Row>
            <Col sm={12}>
              {searchGroups()?.length ? (
                searchGroups()?.map((group) => {
                  return (
                    <Group
                      id={group?._id}
                      image={group?.icon}
                      heading={group?.name}
                      subHeading={group?.members?.length + " members"}
                      fontVariant="small"
                      border="borderBottom"
                      variant="small"
                      action={
                        <div>
                          <Button
                            label="View"
                            variant="transparent"
                            color="primary"
                            size="smallBtn"
                            onClick={() =>
                              group?.privacy == "PUBLIC"
                                ? navigate(`/resource-group-page/${group?._id}`)
                                : toast.warning("This is a private group")
                            }
                          />
                          <Button
                            label="Join"
                            variant="filled"
                            color="primary"
                            size="smallBtn"
                            onClick={() => joinResourceGroup(group?._id)}
                          />
                        </div>
                      }
                    />
                  );
                })
              ) : (
                <Heading label="No Suggested Groups" variant="heading3" />
              )}
            </Col>
          </Row>
        </Col>

      </Row>
    </>
  );
};

export default ResourceGroup;
