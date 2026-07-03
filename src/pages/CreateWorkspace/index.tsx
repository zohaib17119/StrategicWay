import { useState, useEffect, useMemo } from "react";
const CreateWorksplaceimg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/campaign/createworksplace.jpg";
import { useDispatch } from "react-redux";
import { AppDispatch, useAppSelector } from "src/store";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useGoals } from "src/hooks/form/useGoals";
import { Col, Row } from "react-bootstrap";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import Styles from './styles.module.scss';
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";
import { Controller, useForm } from "react-hook-form";
import { createWorkspaceSchema } from "src/schema";
import InputField from "src/components/common/Form/InputField";
import SelectOne from "src/components/common/Form/SelectOne";
import Heading from "src/components/common/Heading";
import FileUploader from "src/components/common/Form/FileUploader";
import { toast } from "react-toastify";
import { useSports } from "src/hooks/form/useSports";
import { WORKSPACE_TYPES } from "src/constants/workspace";
import { handleWorkspaceStatus } from "src/utils/date";
import { getAllUsersIncludingMyProfile } from "src/store/apps/auth";
import { use100Ms } from "src/hooks/use100Ms";
import { handleRemoveWorkspaceRoom } from "src/store/apps/workspace";
import { useAuth } from "src/hooks/useAuth";
import Button from 'src/components/common/Button'

const CreateWorkspace = () => {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false)
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);
  const { createWorkspace, uploadFileAndGetData } = useWorkspace();
  const { store: { goalAllDropdown: performanceGoals }, getAllGoalsForDropdown } = useGoals(null);
  const DBUser = useAppSelector((state) => state.auth.userWithMyProfile);
  const { user: currentUser } = useAuth()

  const { getAllTeams, store: { allTeams } } = useSports(null);
  const [allUsersList, setAllUsersList] = useState([]);
  const [backToCompaign, setBackToCompaign] = useState(null);
  const [groupIcon, setGroupIcon] = useState<string | Blob>("");
  const [filteredUsersForHost, setFilteredUsersForHost] = useState([]);
  const [filteredUsersForTeam, setFilteredUsersForTeam] = useState([]);
  const [selectedHosts, setSelectedHosts] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState([]);
  const { leaveRoom } = use100Ms();


  const [params] = useSearchParams();
  const workSpaceType = params.get('type') || WORKSPACE_TYPES.WORKSPACE;
  const { formState: { errors }, handleSubmit, control, setValue, trigger, watch } = useForm({
    mode: "onChange",
    resolver: yupResolver(createWorkspaceSchema.create),
    defaultValues: {
      name: "",
      description: "",
      performanceGoalId: "",
      opponentId: "",
      hosts: [],
      team: [],
      startDate: "",
      endDate: "",
      startTime: "",
      endTime: "",
      photoUri: {}
    }
  })

  useEffect(() => {
    getAllTeams('nba')
  }, [selectedSportsModule])

  const startDate = watch("startDate");
  const endDate = watch("endDate");

  useEffect(() => {
    setBackToCompaign(location.state?.compaignPath);
  }, [location.state?.compaignPath])

  const getCurrentDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  function combineDateTime(dateInput, timeInput) {
    let date = new Date(dateInput);
    let [hours, minutes] = timeInput?.split(':');
    date?.setHours(hours, minutes, 0, 0);
    return date;
  }
  const handleSportsType = (type: string) => {
    let sportTeamId = null
    if (type === 'washington-wizards') {
      sportTeamId = '66dec3273f9451dc162bcc35'
    }
    if (type === 'minnesota-timberwolves') {
      sportTeamId = '66d636d23f9451dc16bd701f'
    }
    if (type === 'la-clippers') {
      sportTeamId = '68060faf35b7b218d7d40014'
    }
    return sportTeamId;
  }

  const onSubmit = async (data) => {

    setIsLoading(true)

    let startDateTime = null;
    let endDateTime = null;
    let workspaceLogo = null;
    const file = data.photoUri
    if (data?.startDate && !data?.endDate) {
      setIsLoading(false)
      return toast.error("Please select end date also")
    }

    if (data?.startDate && data?.endDate) {
      let startDate = data?.startDate ? data.startDate : new Date();
      let startTime = data?.startTime ? data.startTime : `${new Date().getHours()}:${new Date().getMinutes()}`;
      startDateTime = combineDateTime(startDate, startTime);

      let endDate = data?.endDate ? data.endDate : new Date();
      let endTime = data?.endTime ? data.endTime : `${new Date().getHours()}:${new Date().getMinutes()}`;
      endDateTime = combineDateTime(endDate, endTime);
    }
    if (!data?.startDate && !data?.endDate) {
      startDateTime = null
      endDateTime = null
    }
    if (data?.photoUri?.name?.length) {
      workspaceLogo = await uploadFileAndGetData({ file })
    }
    const body = {
      name: data.name,
      photoUri: workspaceLogo?.url || "",
      description: data.description,
      performanceGoalId: data.performanceGoalId,
      coHosts: data.hosts,
      speakers: data.team,
      startDate: startDateTime ? startDateTime.toISOString() : "",
      endDate: endDateTime ? endDateTime.toISOString() : "",
      //Sports Object fields for creating workspace
      sportsOponentId: workSpaceType === WORKSPACE_TYPES.MATCHUP ? data?.opponentId : null,
      sportsTeamId: workSpaceType === WORKSPACE_TYPES.MATCHUP ? handleSportsType(selectedSportsModule) : null,
      sports: workSpaceType === WORKSPACE_TYPES.MATCHUP ? selectedSportsModule === "washington-wizards" || selectedSportsModule === "minnesota-timberwolves" || selectedSportsModule === "la-clippers" ? "nba" : null : null,
    };

    let redirectToWorkspaceList = handleWorkspaceStatus(body) || null

    const response = await createWorkspace({ ...body, redirectToWorkspaceList }, backToCompaign)
    if (response) {
      const currentRoom = localStorage.getItem("workspaceRoom") ? JSON.parse(localStorage.getItem("workspaceRoom")).workspaceId : "";

      if (currentRoom !== response?._id) {
        leaveRoom();
        dispatch(handleRemoveWorkspaceRoom());
      }
    }
    setIsLoading(false)
  };

  useEffect(() => {
    getAllGoalsForDropdown();
  }, []);

  useMemo(() => {
    if (DBUser?.length) return
    const pagination = { page: 1, limit: 50 };
    dispatch(getAllUsersIncludingMyProfile({ pagination, includeMyProfile: true }));
  }, [DBUser])

  useEffect(() => {
    if (DBUser?.length) {
      setAllUsersList(DBUser?.filter((el) => el?.isActive));
    }
  }, [DBUser]);
  useEffect(() => {
    const allUsersListExceptRobi = allUsersList.filter((user) => (user.email !== "robi@stretegic.com" || user?.firstName !== "Robi") && (user._id !== currentUser?._id))
    const filteredForHost = allUsersListExceptRobi.filter(
      (user) => !selectedTeam.includes(user._id)
    );
    const filteredForTeam = allUsersListExceptRobi.filter(
      (user) => !selectedHosts.includes(user._id)
    );
    setFilteredUsersForHost(filteredForHost);
    setFilteredUsersForTeam(filteredForTeam);
  }, [allUsersList, selectedHosts, selectedTeam]);

  const handleHostChange = (selectedOptions) => {
    const hostIds = selectedOptions.map((option) => option._id);
    setSelectedHosts(hostIds);
    setValue("hosts", hostIds);
    trigger("hosts");
  };

  const handleTeamChange = (selectedOptions) => {
    const teamIds = selectedOptions.map((option) => option._id);
    setSelectedTeam(teamIds);
    setValue("team", teamIds);
    trigger("team");
  };

  return (
    <Row>
      <div className={Styles.createWorkspacesHeading}>
        <Heading label="Create Workspace" variant="heading1" customClasses="f40 singleLineText" />
      </div>
      <Col sm={12} md={12} lg={6} className={`${Styles.createWorkspacesWepper}`}>
        <form onSubmit={handleSubmit(onSubmit)} className={`${Styles.createWorkspaces}`}>
          <div className={Styles.create_workspaces_Form}>
            <InputField control={control} name="name" label="Workspace Name" placeholder='Enter Name...' varaint='borderBottom' />
            <label className={`${Styles.DisplayItem}`}>  Description </label>
            <Controller
              control={control}
              name="description"
              render={({ field }) => (
                <textarea
                  className={`${Styles.DescriptionInput}`}
                  placeholder="Description Here..."
                  value={field.value || ""}
                  onChange={(e) => {
                    field.onChange(e);
                    setValue("description", e.target.value);
                  }}
                ></textarea>
              )}
            />
            {errors.description && (
              <div className={`${Styles.errorMessageWorkspace}`}>{errors.description.message}</div>
            )}
            <div className='my-1 mt-2'>
              <SelectOne
                options={performanceGoals}
                onChange={(selectedOption) => {
                  setValue("performanceGoalId", selectedOption?._id);
                  trigger("performanceGoalId");
                }}
                placeholder="Select Goals"
                variant='squared'
                customClasses='mt-0 createWorkspaceSelectPlaceholder hostandInvite'
                name="performanceGoalId"
                label="Goal"
                noOptionMessage={
                  <div className={Styles.emptyGoalDropdown}>
                    <span>No goals</span>
                    <button
                      type="button"
                      className={Styles.createGoalLink}
                      onMouseDown={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        navigate("/create-goal");
                      }}
                    >
                      Create Goal
                    </button>
                  </div>
                }
              />
            </div>
            {errors.performanceGoalId && (
              <div className={`${Styles.errorMessageWorkspace}`}>
                {errors.performanceGoalId.message}
              </div>
            )}
            {workSpaceType === WORKSPACE_TYPES.MATCHUP ? (
              <>
                <div className='my-1'>
                  <SelectOne
                    options={allTeams?.data}
                    onChange={(selectedOption) => {
                      setValue("opponentId", selectedOption?._id);
                      trigger("opponentId");
                    }}
                    placeholder="Select Opponents"
                    variant='squared'
                    customClasses='mt-0 createWorkspaceSelectPlaceholder'
                    name="Opponents"
                    label="Opponents"
                  />
                </div>
              </>
            ) : null}
            <Row>
              <Col sm={6}>
                <label className={Styles.DisplayItem}>
                  Co-hosts
                  <span className="f12 c-gray">(Optional)</span>
                </label>
                <div className='my-1'>
                  <SelectOne
                    options={filteredUsersForHost || []}
                    onChange={handleHostChange}
                    multiple={true}
                    variant="squared"
                    customClasses="createWorkspaceSelectPlaceholder hostandInvite"
                    name="hosts"
                    showFullName={true}
                  />
                </div>
                {errors.hosts && (
                  <div className={`${Styles.errorMessageWorkspace}`}>{errors.hosts.message}</div>
                )}
              </Col>
              <Col sm={6}>
                <label className={Styles.DisplayItem}>
                  Invite Team Members
                  <span className="f12 c-gray">(Optional)</span>
                </label>
                <div className='my-1'>
                  <SelectOne
                    options={filteredUsersForTeam || []}
                    onChange={handleTeamChange}
                    multiple={true}
                    variant="squared"
                    customClasses="createWorkspaceSelectPlaceholder hostandInvite"
                    name="team"
                    showFullName={true}
                    showInfo={true}
                    infoContent={"Invited Team Members in workspace are added as a Speaker."}
                  />
                </div>
                {errors.team && (
                  <div className={`${Styles.errorMessageWorkspace}`}>{errors.team.message}</div>
                )}
              </Col>
            </Row>

            <label className={Styles.DisplayItem}>
              Active Timeframe
              <span className="f12 c-gray">(Optional)</span>
            </label>
            <div className={Styles.dateTime}>
              <InputField
                control={control}
                type="date"
                name="startDate"
                label="start Date"
                min={getCurrentDate()}
              />

              <InputField
                control={control}
                type="time"
                name="startTime"
                label="start Time"
                disabled={!startDate}
              />

              <InputField
                control={control}
                type="date"
                name="endDate"
                label="End Date"
                disabled={!startDate}
                min={startDate || getCurrentDate()}
              />
              <InputField
                control={control}
                type="time"
                disabled={!endDate}
                label="End Time"
                name="endTime"
              />
            </div>


            <div className="mt-4 mb-1">
              <label className={Styles.DisplayItem}>
                Workspace Logo
                <span className="f12 c-gray">(Optional)</span>
              </label>
            </div>
            <div>
              <Controller
                control={control}
                name="photoUri"
                render={({ field }) => (
                  <FileUploader
                    getUploadedFile={(e) => {
                      const file = e.target.files[0];
                      setGroupIcon(file);
                      field.onChange(file);
                      setValue("photoUri", file);
                    }}
                    multiple={false}
                    acceptExtension={'image/*'}
                    labelOftheButton="Upload an attachment"
                    singlefFileUrl={typeof groupIcon === "object" ? URL.createObjectURL(groupIcon) : groupIcon}
                  />

                )}
              />
            </div>


            <div className="buttons mt-5">
              <Button
                customClasses="Next-btn"
                type="submit"
                isLoading={isLoading}
                label="Next"
                variant="primary"
              />
            </div>
          </div>
        </form>
      </Col>
      <Col sm={12} md={12} lg={6} className={Styles.createWorkspacesPicture}>
        <img fetchPriority="high" decoding="async"loading="lazy" src={CreateWorksplaceimg} alt="Workspace" />
      </Col>
    </Row>

  );
};

export default CreateWorkspace;
