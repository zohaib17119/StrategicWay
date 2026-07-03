//@ts-nocheck
import { lazy, useEffect, useRef, useState } from "react";
import { Col, Row } from "react-bootstrap";
import PageHeader from "src/components/PageHeader";
import WorkspaceParticipants from "src/components/WorkspaceParticipants";
import { headersAdmin } from "src/config/navigation";
import Can from "src/components/Can";
import { roles } from "src/constants/roles";
import FloatingSelectOne from "src/components/common/Form/FloatingForms/FloatingSelectOne";
import Heading from 'src/components/common/Heading';
import Styles from "./styles.module.scss";
import Button from 'src/components/common/Button'
import { useCommunity } from "src/hooks/form/useCommunity";
import { useAuth } from "src/hooks/useAuth";
const InputField = lazy(() => import("src/components/common/Form/InputField"));
import ControlledTextArea from "src/components/common/Form/ControlledTextArea";
const FileUploader = lazy(() => import("src/components/common/Form/FileUploader"));
import { toast } from "react-toastify";
import ResourceGroupServices from "src/Services/resource-group.service";
import uploadToCloudinary from "src/utils/cloudinary";
import { useNavigate } from "react-router-dom";
import { Autocomplete, TextField } from "@mui/material";
import global from "src/global.module.scss";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useSelector } from "react-redux";
import { useGoals } from "src/hooks/form/useGoals";
import './style.css';
import InviteMembers from "src/components/InviteMembers";
import { useParams } from "react-router-dom";
import { useResourceGroup } from "src/hooks/form/useResourceGroup";
import { useAppSelector } from "src/store";
import Loading from "src/components/Loading";
import RenderAvatar from "src/components/common/RenderAvatar";

const CreateResourceGroup = () => {
  const { id } = useParams();
  const [allUsers, setAllUsers] = useState([]);
  const [SelectedForInviteUsers, setSelectedForInviteUsers] = useState([]);
  const [groupInfo, setGroupInfo] = useState(null);
  const { inviteWorkspaceMember, } = useWorkspace();
  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const userList = useAppSelector((state) => state.auth.userList);

  const dropdownRef = useRef(null);
  const navigate = useNavigate();
    const { permission, user } = useAuth();

  const {
    createResourceGroup,
    createResourceGroupInFirebase,
    resourceGroupForm: { control, handleSubmit },
  } = useCommunity(null);
  const [groupIcon, setGroupIcon] = useState();
  const [privacy, setPrivacy] = useState("PUBLIC");

  const options = [
    { name: "Public", value: "PUBLIC" },
    { name: "Private", value: "PRIVATE" },
  ];

  const { createGroup } = useResourceGroup();
  const addNewMembers = async (SelectedForInviteUsers: string[]) => {
    setSelectedForInviteUsers(SelectedForInviteUsers);
  }
  const onSubmit = async (data: any, SelectedForInviteUsers: string[]) => {
    data.privacy = privacy;

    if (!groupIcon) return toast.error("Please Fill Complete Form");
    if (!groupIcon?.url) {
      let image = await uploadToCloudinary(groupIcon);
      data.icon = image?.url;
      data.invitedMembers = SelectedForInviteUsers;
    }
    if (id) {
      await ResourceGroupServices.updateGroup(id, data)
      navigate(`/resource-group-page/${id}`);
    } else {
      data.privacy = privacy;

      createGroup({ ...data, ...workspaceData }).then(async (res: any) => {
        await createResourceGroupInFirebase(data, res?.data?.data?._id, user, SelectedForInviteUsers);
        toast.success("Group Created Successfully");
        navigate(`/resource-group-page/${res?.data?.data?._id}`);
      });
    }
  };

  const [workspaceData, setworkspaceData] = useState({
    workGoalId: "",
  });
  const { getAllGoals } = useGoals(null);

  // @ts-ignore ignoring eslinty warnings
  const performanceGoals = useSelector((state) => state.goal.goalAll);
  useEffect(() => {
    if (!performanceGoals.length) getAllGoals({ page: 1, limit: 10 });
    if (id) {
      ResourceGroupServices.getGroup(id).then((res) => {
        setGroupInfo(res?.data?.data);
        setGroupIcon(res?.data?.data?.icon);
        setGroupIcon({ url: res?.data?.data?.icon, name: res?.data?.data?.name });
        if (groupInfo) {
          control.setValue('name', res?.data?.data?.name || '');
          control.setValue('description', res?.data?.data?.description || '');
          // ... Update other fields as needed
        }
      });
    }
  }, [id]);

  const handleGoalSelect = (event, values) => {
    setworkspaceData({ ...workspaceData, workGoalId: values._id });
  };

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
  }, [userList]);

  return (
    <>
      {id && !groupInfo ? <Loading /> : <>
        <Row className="mb-5">
          <Col md={12}>
            {/* <Can allowedRoles={[roles.ADMIN]}>
            <PageHeader headers={headersAdmin} />
          </Can> */}
            <Heading label={groupInfo ? "Edit Resource Group" : "New Resource Group"} variant="heading1" />
          </Col>
          {/* <Col md={5} className="iconSpaceOnTab">
          <div className="pe-2">
            <WorkspaceParticipants />
          </div>
        </Col> */}
        </Row>
        <form onSubmit={handleSubmit((data) => onSubmit(data, SelectedForInviteUsers))}
          className={`${global.scrollbarNone} overflow-y-auto`} style={{ height: "calc(100vh - 180px)" }}
        >
          <Row>
            <Col md={10} >
              <div className="mb-2">
                <p className="c-primary f24">Name of Resource Group</p>
              </div>
              <InputField
                control={control}
                name="name"
                defaultValue={groupInfo?.name}
                laceholder={groupInfo?.name ? groupInfo?.name : "Enter Description"}
                varaint="borderBottom"
                haveMarginVertical={false}
                customClass="changeThePlacehoderFont"
              />
              <div className="my-4">
                <FloatingSelectOne
                  label="Privacy"
                  defaultValue={groupInfo?.privacy ? groupInfo?.privacy : "Public"}
                  optionsdata={options}
                  onChange={(e) => setPrivacy(e.target.value)}
                  name="privacy"
                  customClass="changeThePlacehoderFont"
                />
              </div>
              <p className="c-primary f24">Description</p>
              <ControlledTextArea
                control={control}
                height="BaseOnContent"
                defaultValue={groupInfo?.description}
                name="description"
                placeholder={groupInfo?.description ? groupInfo?.description : "Enter Description"}
                variant="borderBottom"
                customClass="changeThePlacehoderFont"
              />

              <p className="c-primary f24">Group logo</p>

              <div className="mt-3 mb-2">
                {/* <Heading label="Upload file" /> */}
                <p className="f24">Upload file</p>
              </div>

              <Row>
                <Col md={5} className={Styles.fileUploader}>
                  <FileUploader
                    getUploadedFile={(files) => {
                      setGroupIcon(files[0]);
                    }}

                    acceptExtension="image/png, image/gif, image/jpeg"
                    labelOftheButton="Upload an attachment"
                  />
                </Col>
                {groupIcon?.name && (
                  <div className="py-4 dflexCenter align-items-end gap-4">
                    <div>
                      <img
                        src={typeof groupIcon?.url === "string" ? groupIcon?.url : URL.createObjectURL(groupIcon)}
                        alt="docsIcon"
                        style={{ width: "150px" }}
                      />
                      <p> {groupIcon?.name} </p>
                    </div>
                  </div>
                )}
              </Row>
              <div className="mt-3">
                <p className="c-primary f24">Goal</p>
              </div>
              {/* <label htmlFor="">Goal</label> */}
              <Autocomplete
                disablePortal
                id="combo-box-demo-2"
                style={{ paddingBottom: "25px" }}
                options={performanceGoals}
                onChange={handleGoalSelect}
                getOptionLabel={(option) => option.title}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    variant="standard"
                    placeholder={performanceGoals?.find((goal) => goal._id === groupInfo?.workGoalId)?.title || "Select Goals"}
                    style={{ color: "red !important", fontFamily: "Grpahik Regular", fontSize: "var(--f20)" }}
                  />
                )}
              />
              <div className="mt-3 mb-3">
                <p className="c-primary f24">Invite Members</p>
              </div>
              <InviteMembers
                allUsers={allUsers}
                onSubmitCallback={addNewMembers}
                oldSelectedUsers={[new Set(groupInfo?.invitedMembers)]}
              />
              <div className="my-3">
                <Button type="submit" label={id ? "Save" : "Create"} variant="secondary" customClasses="newResourceGroupCreateButton" />
              </div>
            </Col>
          </Row>
        </form>
      </>}</>
  );
};

export default CreateResourceGroup;
