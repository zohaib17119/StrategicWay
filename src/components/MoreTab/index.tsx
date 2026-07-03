import Styles from "./styles.module.scss";
import { RiFingerprintFill } from "react-icons/ri";
import GridChatSearch from "src/components/GridChatSearch";
import { memo, useEffect, useState } from "react";
import { ISelectOneOption, } from "src/components/common/Form/SelectOne";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useLocation, useNavigate, useParams, useSearchParams, } from "react-router-dom";
import WorkspaceUserCard from "src/components/common/WorkspaceUserCard";
import { Col, Row } from "react-bootstrap";
import CommentTab from "src/components/CommentTab";
import { GrNotes } from "react-icons/gr";
import { useFireStore } from "src/hooks/useFirestore";
import ApplicantDetailRightTab from "src/pages/Recruiting/InterviewSpace/ApplicantDetailRightTab";
import { use100Ms } from "src/hooks/use100Ms";
import { useRecruitment } from "src/hooks/form/useRecruitment";
import { HMSPeer } from "@100mslive/react-sdk";
import { arrangePeerAccordingToRole, handleParticipants, } from "src/business/Workspace";
import BrandAssetsTab from "src/Layout/AppRightTab/BrandAssetsTab";
import RecentFilesTab from "src/Layout/AppRightTab/RecentFilesTab";
import AgendaTab from "src/Layout/AppRightTab/AgendaTab";
import PollsTab from "src/Layout/AppRightTab/PollsTab";
import SurveyTemplateTab from "src/Layout/AppRightTab/SurveyTemplateTab";
import { LuClipboardCheck } from "react-icons/lu";
import { TbScoreboard } from "react-icons/tb";
import { BsPeople } from "react-icons/bs";
import { CiChat1 } from "react-icons/ci";
import { BsCardText } from "react-icons/bs";
import { BiArrowBack, BiPoll } from "react-icons/bi";
import { CgWebsite } from "react-icons/cg";
import { IoCallOutline } from "react-icons/io5";
import { LiaWalletSolid } from "react-icons/lia";
import { PiClockCounterClockwiseFill } from "react-icons/pi";
import { PiChatCircleText } from "react-icons/pi";
import { GrCopy } from "react-icons/gr";
import { VscSend } from "react-icons/vsc";
import { AiOutlineContacts } from "react-icons/ai";
import { HiOutlinePresentationChartBar } from "react-icons/hi2";
import { useAppSelector } from "src/store";
import FilesTab from "src/Layout/AppRightTab/FilesTab";
import LockedTooltipItem from "../LockedPermission";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { FiLock } from "react-icons/fi";
import { useAuth } from "src/hooks/useAuth";
import Heading from 'src/components/common/Heading';

interface HMSWithIsPinned extends HMSPeer {
  isPinned?: boolean;
}

type IMoreOptions = | "all" | "people" | "chat" | "brand_assets" | "recent_files" | "agenda" | "files" | "polls" | "comments" | "survey_templates" | "jobData";
interface IMoreTabContent {
  moreOption: IMoreOptions;
  selectedWorkspace_id: any;
  workspaceIdOfFirebase: any;
  selectedWorkspaceFileId: string;
  peers: unknown[];
  togglePinUser: (peerId: string, isPinned: boolean) => void;
}

const MoreTabContent = ({ moreOption, peers, togglePinUser }: IMoreTabContent) => {
  switch (moreOption) {
    case "people":
      return (
        <div style={{ maxHeight: '50vh' }} className={`scrollbar-none overflow-y-auto`}>
          {peers?.map((peer: { rolename: string; participants: HMSWithIsPinned[] }, index) => {
            return (
              <Row key={index} className="p-0 m-0 mt-2">
                <Heading label={peer.rolename} variant="heading2" className="my-2" />
                {peer?.participants?.map((participant) => {
                  const participantMetadata = participant?.metadata ? JSON.parse(participant?.metadata?.replaceAll(`'`, `"`)) : {};
                  const profilePicUrl = participantMetadata?.profilePicUrl;
                  return (
                    <>
                      <Col sm={6} md={6} className="mb-2" key={participant.id}>
                        <WorkspaceUserCard
                          image={profilePicUrl ? profilePicUrl : null}
                          name={participant.name}
                          _id={participant.id}
                          role={participant.roleName}
                          isPinned={participant.isPinned}
                          togglePinUser={togglePinUser}
                        />
                      </Col>

                    </>

                  );
                })}
              </Row>
            )
          })}
        </div>
      );
    case "chat":
      return <GridChatSearch />
    case "brand_assets":
      return <BrandAssetsTab />;
    case "comments":
      return <CommentTab />;
  }
};

const MoreTab = ({ show }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const urlParams = useParams();
  const fileId = params.get("file_id");
  const { permission, user } = useAuth();

  const { peers } = use100Ms();
  const { getWorkspacesForDropdown } = useWorkspace();
  const dropdownWorkspaces = useAppSelector((state) => state.Workspace.dropdownWorkspaces);
  const workspace = useAppSelector((state) => state.Workspace.workspace);
  const { fireStore, collection, query, where, getDataFromFireStore } = useFireStore();
  const { store: scheduleInterviewDetail } = useRecruitment(null);
  const hostname = window.location.hostname;
  const subdomain = hostname.split(".")[0] || hostname.split(":")[0];

  const [selectedWorkspace, setSelectedWorkspace] = useState<ISelectOneOption>();
  const [arrangedPeers, setArrangedPeers] = useState([]);
  const [selectedWorkspaceOfFirebase, setSelectedWorkspaceOfFirebase] = useState(null);
  const [selectedWorkspaceFileId, setSelectedWorkspaceFileId] = useState("");
  const [moreOption, setMoreOption] = useState<IMoreOptions>("all");
  const [callApi, setCallApi] = useState(false);
  const [callPollApi, setCallPollApi] = useState(false);

  useEffect(() => {
    if (fileId) {
      setSelectedWorkspaceFileId(fileId);
    } else {
      setSelectedWorkspaceFileId("");
    }
    if (location.pathname == "/workspacesfile/preview") {
      setMoreOption("comments");
    } else if (location.pathname.includes("/go-live-detail")) {
      getSelectedLiveStreamInfoFromFirebase(urlParams?.id);
    } else if (location?.pathname?.includes("/event-detail")) {
      setMoreOption("agenda");
    } else {
      setMoreOption("all");
    }
  }, [location]);

  useEffect(() => {
    if ((location.pathname.includes("/recruiting/job-detail")
      || location.pathname.includes("/recruiting/applicant-detail")
      || location.pathname.includes("/recruiting/interview-detail"))
      && scheduleInterviewDetail !== null) {
      setMoreOption("jobData");
    }
  }, [scheduleInterviewDetail]);


  useEffect(() => {
    if (!dropdownWorkspaces?.length) return;
    setSelectedWorkspace(dropdownWorkspaces[0]);
    getSelectedWorkspaceInfoFromFirebase(dropdownWorkspaces[0]?._id);
  }, [dropdownWorkspaces?.length]);

  useEffect(() => {
    if (!workspace?._id) return;
    setSelectedWorkspace(workspace);
    getSelectedWorkspaceInfoFromFirebase(workspace?._id);
  }, [workspace?._id]);

  const getSelectedWorkspaceInfoFromFirebase = async (workspaceId) => {
    const docRef = query(
      collection(fireStore, "chat"),
      where("workspaceId", "==", workspaceId),
      where("type", "==", "workspace")
    );
    const workspaceInfo = await getDataFromFireStore(docRef);
    if (workspaceInfo && workspaceInfo?.length > 0) {
      setSelectedWorkspaceOfFirebase(workspaceInfo[0]);
    } else {
      setSelectedWorkspaceOfFirebase(null);
    }
  };
  const getSelectedLiveStreamInfoFromFirebase = async (liveStreamId) => {
    const docRef = query(
      collection(fireStore, "chat"),
      where("liveRoomId", "==", liveStreamId),
      where("type", "==", "liveRoom")
    );
    const liveStreamInfo = await getDataFromFireStore(docRef);
    if (liveStreamInfo && liveStreamInfo?.length > 0) {
      setSelectedWorkspaceFileId(liveStreamInfo[0]?.id);
      setMoreOption("chat");
    } else {
      setSelectedWorkspaceFileId("");
    }
  };

  useEffect(() => {
    if (!peers.length) return;
    sortParticipantsByRoles(peers);
  }, [peers]);

  const togglePinUser = (peerId: string, isPinned: boolean) => {
    let allPeers = handleParticipants(arrangedPeers, peerId, peers, isPinned);
    setArrangedPeers(allPeers);
  };

  const sortParticipantsByRoles = (peers: HMSPeer[]) => {
    const groupedUsers = arrangePeerAccordingToRole(peers);
    setArrangedPeers(groupedUsers);
  };

  const checkPermissionForTasks = checkpermissionFunction(permission, "tasks", user?.role_code)
  const checkPermissionForSequences = checkpermissionFunction(permission, "sequences", user?.role_code)
  const checkPermissionForFiles = checkpermissionFunction(permission, "files", user?.role_code)
  const checkPermissionForRecent = checkpermissionFunction(permission, "recents", user?.role_code)
  const checkPermissionForCallCenter = checkpermissionFunction(permission, "callCenter", user?.role_code)
  const checkPermissionForBrandAssets = checkpermissionFunction(permission, "brandAssests", user?.role_code)
  const checkPermissionForPeople = checkpermissionFunction(permission, "peoples", user?.role_code)
  const checkPermissionForChat = checkpermissionFunction(permission, "inbox", user?.role_code)
  const checkPermissionForAgenda = checkpermissionFunction(permission, "projectsAdmin", user?.role_code)
  const checkPermissionForSurveytemplates = checkpermissionFunction(permission, "SurveysAdmin", user?.role_code)
  const checkPermissionForCareerSite = checkpermissionFunction(permission, "digitalBuilder", user?.role_code)
  const checkPermissionForWorkspaces = checkpermissionFunction(permission, "projects", user?.role_code)
  const checkPermissionForPolls = checkpermissionFunction(permission, "polls", user?.role_code)
  const checkPermissionForAddPointsCommunity = checkpermissionFunction(permission, "rewards", user?.role_code)
  const checkPermissionForAddPointaddPointsTalentsCommunity = checkpermissionFunction(permission, "addPoints", user?.role_code)
  const checkPermissionForComments = checkpermissionFunction(permission, "comments", user?.role_code)
  const checkPermissionForMatchups = checkpermissionFunction(permission, "matchups", user?.role_code)
  const checkPermissionForCRM = checkpermissionFunction(permission, "crm", user?.role_code)
  const checkPermissionForPresentation = checkpermissionFunction(permission, "presentation", user?.role_code)
  const checkPermissionForConsultant = checkpermissionFunction(permission, "consultant", user?.role_code)
  const checkPermissionForTutor = checkpermissionFunction(permission, "tutor", user?.role_code)
  const checkPermissionForAdvisor = checkpermissionFunction(permission, "aiAdvisor", user?.role_code)
  const checkPermissionForCounselor = checkpermissionFunction(permission, "aiCounselor", user?.role_code)

  return (
    <>
      {/* {!permission["moreTab"] ? */}
      <div className={`${Styles.MoreTabMainWrapper} ${show ? Styles.show : null}`}>
        {/* {!permission["moreTab"] ? ( */}
        <div>
          {moreOption == "all" ? (
            <ul className={Styles.MoreOptionList}>
              {checkPermissionForTasks == "show" ? (
                <li onClick={() => navigate("/tasks")}>
                  <LuClipboardCheck className={Styles.icons} />
                  <span>Tasks</span>
                </li>
              ) : checkPermissionForTasks == "lock" ? (
                <LockedTooltipItem
                  icon={LuClipboardCheck}
                  text="Tasks"
                />
              ) : null}

              {checkPermissionForSequences == "show" ? (
                <li onClick={() => navigate("/sequence")}>
                  <VscSend className={Styles.icons} />
                  <span>Sequences</span>
                </li>
              ) : checkPermissionForSequences == "lock" ? (
                <LockedTooltipItem
                  icon={VscSend}
                  text="Sequences"
                />
              ) : null}

              {checkPermissionForFiles == "show" ? (
                dropdownWorkspaces?.length > 0 ? (
                  <li onClick={() => { if (dropdownWorkspaces?.length > 0) { setMoreOption("files"); } }}>
                    <GrCopy className={Styles.icons} />
                    <span>Files</span>
                  </li>
                ) : (
                  <li className={Styles.tooltipContainer}>
                    <div className={Styles.disablePeople}>
                      <GrCopy className={Styles.icons} />
                      <span className="mt-1">Files</span>
                    </div>
                    <span className={Styles.tooltipText}>No Workspace exist!</span>
                  </li>
                )
              ) : checkPermissionForFiles == "lock" ? (
                <LockedTooltipItem
                  icon={GrCopy}
                  text="Files"
                />
              ) : null}

              {checkPermissionForRecent == "show" ? (
                dropdownWorkspaces?.length > 0 ? (
                  <li onClick={() => setMoreOption("recent_files")}>
                    <PiClockCounterClockwiseFill className={Styles.icons} />
                    <span>Recent</span>
                  </li>
                ) : (
                  <li className={Styles.tooltipContainer}>
                    <div className={Styles.disablePeople}>
                      <PiClockCounterClockwiseFill className={Styles.icons} />
                      <span className="mt-1">Recent</span>
                    </div>
                    <span className={Styles.tooltipText}>No workspace exist!</span>
                  </li>
                )
              ) : checkPermissionForRecent == "lock" ? (
                <LockedTooltipItem
                  icon={PiClockCounterClockwiseFill}
                  text="Recent"
                />
              ) : null}

              {checkPermissionForCallCenter == "show" ? (
                <li onClick={() => navigate("/robi-call-center")}>
                  <IoCallOutline className={Styles.icons} />
                  <span>Call Center</span>
                </li>
              ) : checkPermissionForCallCenter == "lock" ? (
                <LockedTooltipItem
                  icon={IoCallOutline}
                  text="Call Center"
                />
              ) : null}

              {checkPermissionForBrandAssets == "show" ? (
                <li onClick={() => setMoreOption("brand_assets")}>
                  <RiFingerprintFill className={Styles.icons} />
                  <span>Branding</span>
                </li>
              ) : checkPermissionForBrandAssets == "lock" ? (
                <LockedTooltipItem
                  icon={RiFingerprintFill}
                  text="Branding"
                />
              ) : null}

              {checkPermissionForPeople == "show" ? (
                dropdownWorkspaces?.length > 0 ? (
                  peers?.length > 0 ? (
                    <li onClick={() => setMoreOption("people")}>
                      <BsPeople className={Styles.icons} />
                      <span>People</span>
                    </li>
                  ) : (
                    <li className={Styles.tooltipContainer}>
                      <div className={Styles.disablePeople}>
                        <BsPeople className={Styles.icons} />
                        <span className="mt-1">People</span>
                      </div>
                      <span className={Styles.tooltipText}>No Workspace Joined!</span>
                    </li>
                  )
                ) : (
                  <li className={Styles.tooltipContainer}>
                    <div className={Styles.disablePeople}>
                      <BsPeople className={Styles.icons} />
                      <span className="mt-1">People</span>
                    </div>
                    <span className={Styles.tooltipText}>No Workspace Exists!</span>
                  </li>
                )
              ) : checkPermissionForPeople == "lock" ? (
                <LockedTooltipItem
                  icon={BsPeople}
                  text="People"
                />
              ) : null}

              {checkPermissionForChat == "show" ? (
                <li onClick={() => setMoreOption("chat")}>
                  <CiChat1 className={Styles.icons} />
                  <span>Chat</span>
                </li>
              ) : checkPermissionForChat == "lock" ? (
                <LockedTooltipItem
                  icon={CiChat1}
                  text="Chat"
                />
              ) : null}


              {checkPermissionForAgenda == "show" ? (
                <>
                  {dropdownWorkspaces?.length > 0 ? (
                    <li onClick={() => { if (dropdownWorkspaces?.length > 0) { setMoreOption("agenda"); } }}>
                      <BsCardText className={Styles.icons} />
                      <span>Documents</span>
                    </li>
                  ) : (
                    <li className={Styles.tooltipContainer}>
                      <div className={Styles.disablePeople}>
                        <BsCardText className={Styles.icons} />
                        <span className="mt-1">Documents</span>
                      </div>
                      <span className={Styles.tooltipText}>No Workspace exist!</span>
                    </li>
                  )}
                </>
              ) : checkPermissionForAgenda == "lock" ? (
                <LockedTooltipItem
                  icon={BsCardText}
                  text="Documents"
                />
              ) : null}


              {(checkPermissionForPolls === "show" && checkPermissionForWorkspaces !== "lock") ? (
                <>
                  {dropdownWorkspaces?.length > 0 ? (
                    <li onClick={() => { if (dropdownWorkspaces?.length > 0) { setMoreOption("polls"); } }}>
                      <BiPoll className={Styles.icons} />
                      <span>Poll</span>
                    </li>
                  ) : (
                    <li className={Styles.tooltipContainer}>
                      <div className={Styles.disablePeople}>
                        <BiPoll className={Styles.icons} />
                        <span className="mt-1">Poll</span>
                      </div>
                      <span className={Styles.tooltipText}>No Workspace exist!</span>
                    </li>
                  )}
                </>
              ) : (checkPermissionForPolls === "lock" || checkPermissionForWorkspaces === "lock") ? (
                <LockedTooltipItem
                  icon={BiPoll}
                  text="Poll"
                />
              ) : null}
              {checkPermissionForSurveytemplates == "show" ? (
                <li onClick={() => setMoreOption("survey_templates")}>
                  <GrNotes className={Styles.icons} />
                  <span>Templates</span>
                </li>
              ) : checkPermissionForSurveytemplates == "lock" ? (
                <LockedTooltipItem
                  icon={GrNotes}
                  text="Templates"
                />
              ) : null}

              {checkPermissionForCareerSite == "show" ? (
                <>
                  <li onClick={() => navigate("/career/careersite/get-career-sites")} >
                    <CgWebsite className={Styles.icons} />
                    <span>Sites</span>
                  </li>
                </>
              ) : checkPermissionForCareerSite == "lock" ? (
                <LockedTooltipItem
                  icon={CgWebsite}
                  text="Sites"
                />
              ) : null}

              {checkPermissionForAddPointsCommunity == "show" || checkPermissionForAddPointaddPointsTalentsCommunity == "show" ? (
                <li onClick={() => navigate("/add-points")}>
                  <LiaWalletSolid className={Styles.icons} />
                  <span>Points</span>
                </li>
              ) : checkPermissionForAddPointsCommunity == "lock" || checkPermissionForAddPointaddPointsTalentsCommunity == "lock" ? (
                <LockedTooltipItem
                  icon={LiaWalletSolid}
                  text="Points"
                />
              ) : null}

              {checkPermissionForComments == "show" ? (
                <li onClick={() => setMoreOption("comments")}>
                  <PiChatCircleText className={Styles.icons} />
                  <span>Comments</span>
                </li>
              ) : checkPermissionForComments == "lock" ? (
                <LockedTooltipItem
                  icon={PiChatCircleText}
                  text="Comments"
                />
              ) : null}

              {subdomain === "gds" ? null : (
                checkPermissionForMatchups === "show" ? (
                  <li onClick={() => navigate("/campaign/matchup-list")}>
                    <TbScoreboard className={Styles.icons} />
                    <span>Matchups</span>
                  </li>
                ) : checkPermissionForMatchups === "lock" ? (
                  <LockedTooltipItem
                    icon={TbScoreboard}
                    text="Matchups"
                  />
                ) : null
              )}

              {checkPermissionForCRM == "show" ? (
                <li onClick={() => navigate("/crm")}>
                  <AiOutlineContacts className={Styles.icons} />
                  <span>CRM</span>
                </li>
              ) : checkPermissionForCRM == "lock" ? (
                <LockedTooltipItem
                  icon={AiOutlineContacts}
                  text="CRM"
                />
              ) : null}

              {checkPermissionForPresentation == "show" ? (
                <li onClick={() => navigate("presentations")}>
                  <HiOutlinePresentationChartBar className={Styles.icons} />
                  <span>Presentation</span>
                </li>
              ) : checkPermissionForPresentation == "lock" ? (
                <LockedTooltipItem
                  icon={HiOutlinePresentationChartBar}
                  text="Presentation"
                />
              ) : null}

              {checkPermissionForConsultant == "show" ? (
                <li onClick={() => navigate("/robi-consultant")}>
                  <img fetchPriority="high" decoding="async" className={Styles.icons} src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/consultant.svg" alt="consultant icon" />
                  <span>Consultant</span>
                </li>
              ) : checkPermissionForConsultant == "lock" ? (
                <LockedTooltipItem
                  icon={HiOutlinePresentationChartBar}
                  text="Consultant"
                />
              ) : null}
              {checkPermissionForAdvisor == "show" ? (
                <li onClick={() => navigate("/student-advisor")}>
                  <img fetchPriority="high" decoding="async" className={Styles.icons} src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/consultant.svg" alt="consultant icon" />
                  <span>Advisor</span>
                </li>
              ) : checkPermissionForAdvisor == "lock" ? (
                <LockedTooltipItem
                  icon={HiOutlinePresentationChartBar}
                  text="Advisor"
                />
              ) : null}
              {checkPermissionForCounselor == "show" ? (
                <li onClick={() => navigate("/student-counselor")}>
                  <img fetchPriority="high" decoding="async" className={Styles.icons} src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/consultant.svg" alt="consultant icon" />
                  <span>Counselor</span>
                </li>
              ) : checkPermissionForCounselor == "lock" ? (
                <LockedTooltipItem
                  icon={HiOutlinePresentationChartBar}
                  text="Counselor"
                />
              ) : null}
              {checkPermissionForTutor == "show" ? (
                <li onClick={() => navigate("/interactive-tutor-ai")}>
                  <img fetchPriority="high" decoding="async" className={Styles.icons} src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/consultant.svg" alt="consultant icon" />
                  <span>Tutor</span>
                </li>
              ) : checkPermissionForTutor == "lock" ? (
                <LockedTooltipItem
                  icon={HiOutlinePresentationChartBar}
                  text="Tutor"
                />
              ) : null}
            </ul>
          ) : moreOption === "recent_files" ? (
            <>
              <div className={Styles.BackButton} onClick={() => setMoreOption("all")}><BiArrowBack />Back</div>
              <RecentFilesTab
                workspaceId={selectedWorkspace?._id?.toString()}
                selectedWorkspace={selectedWorkspace}
                workspaceList={dropdownWorkspaces}
                setSelectedWorkspace={(e) => setSelectedWorkspace(e)}
              />
            </>
          ) : moreOption === "polls" ? (
            <>
              <div className={Styles.BackButton} onClick={() => setMoreOption("all")}><BiArrowBack />Back</div>
              <PollsTab
                workspaceId={selectedWorkspace?._id?.toString()}
                selectedWorkspace={selectedWorkspace}
                workspaceList={dropdownWorkspaces}
                setSelectedWorkspace={(e) => setSelectedWorkspace(e)}
                callPollApi={callPollApi}
                setCallPollApi={setCallPollApi}
              />
            </>
          ) : moreOption === "agenda" ? (
            <>
              <div className={Styles.BackButton} onClick={() => setMoreOption("all")}><BiArrowBack />Back</div>
              <AgendaTab
                workspaceId={selectedWorkspace?._id?.toString()}
                selectedWorkspace={selectedWorkspace}
                workspaceList={dropdownWorkspaces}
                setSelectedWorkspace={(e) => setSelectedWorkspace(e)}

              />
            </>
          ) : moreOption === "files" ? (
            <>
              <div className={Styles.BackButton} onClick={() => setMoreOption("all")}><BiArrowBack />Back</div>
              <FilesTab
                workspaceId={selectedWorkspace?._id?.toString()}
                selectedWorkspace={selectedWorkspace}
                workspaceList={dropdownWorkspaces}
                setSelectedWorkspace={(e) => setSelectedWorkspace(e)}
                RigthTab={false}
                callApi={callApi}
                setCallApi={setCallApi}
              />
            </>
          ) : moreOption === "survey_templates" ? (
            <>
              <div className={Styles.BackButton} onClick={() => setMoreOption("all")}><BiArrowBack />Back</div>
              <SurveyTemplateTab />
            </>
          ) : moreOption === "jobData" ? (
            <>
              <div className={Styles.BackButton} onClick={() => setMoreOption("all")}><BiArrowBack />Back</div>
              <ApplicantDetailRightTab />
            </>
          ) : (
            <>
              <div className={Styles.BackButton} onClick={() => setMoreOption("all")}><BiArrowBack />Back</div>
              <MoreTabContent
                peers={arrangedPeers}
                togglePinUser={togglePinUser}
                moreOption={moreOption}
                selectedWorkspace_id={selectedWorkspace?._id}
                workspaceIdOfFirebase={selectedWorkspaceOfFirebase?.id}
                selectedWorkspaceFileId={selectedWorkspaceFileId}
              />
            </>
          )}
        </div>
        {/* ) : null} */}
      </div>
      {/* : null */}
      {/* } */}
    </>
  );
};

export default memo(MoreTab);
