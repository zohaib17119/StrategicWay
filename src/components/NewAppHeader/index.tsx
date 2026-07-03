
import { memo, useEffect, useMemo, useRef, useState, useCallback } from "react";
import Styles from "./styles.module.scss"
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router";
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import Search from 'src/components/common/Search';
import { FiLock, FiSearch } from 'react-icons/fi';
import { LuCalendarDays, LuClipboardCheck } from 'react-icons/lu';
import { CiChat1 } from "react-icons/ci";
import { PiClockCounterClockwiseFill, PiChatCircleText } from "react-icons/pi";
import { GrCopy, GrNotes } from "react-icons/gr";
import { IoCallOutline } from "react-icons/io5";
import { LiaWalletSolid } from "react-icons/lia";
import { CgWebsite } from "react-icons/cg";
import { TbScoreboard } from "react-icons/tb";
import { HiOutlinePresentationChartBar, HiOutlineBookOpen, HiOutlineBriefcase, HiOutlineClipboardDocumentList, HiOutlineCalendar, HiOutlineChatBubbleLeftRight, HiOutlineUserGroup, HiOutlineFolder, HiOutlineDocumentText, HiOutlineChartBar, HiOutlineAcademicCap, HiOutlineLightBulb, HiOutlineListBullet, HiOutlineNewspaper, HiOutlineCheckCircle, HiOutlineChatBubbleOvalLeftEllipsis, HiOutlineChatBubbleLeftEllipsis } from "react-icons/hi2";
import { AiOutlineSetting, AiOutlineQuestionCircle, AiOutlineFileText, AiOutlineBell, AiOutlineContacts } from 'react-icons/ai';
import Loader from "src/components/Loader";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { useAuth } from "src/hooks/useAuth";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { TbGridDots } from 'react-icons/tb';
import { useNotification } from "src/hooks/useNotification";
import { BsQuestionCircle, BsThreeDotsVertical, BsPeople, BsCardText, BsEnvelopePaper } from "react-icons/bs";
import RenderAvatar from "../common/RenderAvatar";
import { RiWallet3Line, RiFingerprintFill } from "react-icons/ri";
import { BiCheckShield, BiPoll, BiArrowBack } from "react-icons/bi";
import Button from "../common/Button";
import { useDispatch } from "react-redux";
import { AppDispatch, useAppSelector } from "src/store";
import { use100Ms } from "src/hooks/use100Ms";
import { handleRemoveWorkspaceRoom, handleEmptyWorkspace } from 'src/store/apps/workspace';
import RobiIcon from 'src/assets/RobiIcon.png';
import IconButton from 'src/components/common/IconButton';
import WorkspaceParticipants from "../WorkspaceParticipants";
import GridChatSearch from "../GridChatSearch";
import BrandAssetsTab from "../../Layout/AppRightTab/BrandAssetsTab";
import RecentFilesTab from "../../Layout/AppRightTab/RecentFilesTab";
import FilesTab from "../../Layout/AppRightTab/FilesTab";
import CommentTab from "../../components/CommentTab";
import PollsTab from "../../Layout/AppRightTab/PollsTab";
import SurveyTemplateTab from "../../Layout/AppRightTab/SurveyTemplateTab";
import PeopleTab from "../../Layout/AppRightTab/PeopleTab";
import { useBrandProgress } from "src/hooks/form/useBrandProgress";
import { useFireStore } from "src/hooks/useFirestore";
import { arrangePeerAccordingToRole, handleParticipants } from "src/business/Workspace";
import { HMSPeer } from "@100mslive/react-sdk";
import { ISelectOneOption } from "../common/Form/SelectOne";
import AgendaTab from "src/Layout/AppRightTab/AgendaTab";
import { RxCross1 } from "react-icons/rx";
import { useMessages } from "src/hooks/form/useMessages";
import conIcon from 'src/assets/stretegict-icon.svg';
import { useSearch } from "src/hooks/form/useSearch";
import { domainConfig } from "src/hooks/useDomainConfig";

interface HMSWithIsPinned extends HMSPeer {
  isPinned?: boolean;
}

function NewAppHeader({ toggleSidebar }) {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const urlParams = useParams();
  const fileId = params.get("file_id");
  const searchRef = useRef<HTMLInputElement>(null);
  const searchResultsRef = useRef<HTMLDivElement>(null);
  const nineDotsDropdownRef = useRef<HTMLDivElement>(null);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  // @ts-ignore
  const { user, logoutStatus, handleLogout, permission } = useAuth();
  // @ts-ignore
  const { unreadCount } = useNotification();
  const { globalSearch } = useSearch();
  const { isConnected, leaveRoom, peers } = use100Ms();
  const { fireStore, collection, query, where, getDataFromFireStore } = useFireStore();
  const { changeMemberRole } = useWorkspace();

  const {
    progressPercentage: brandProgressPercentage,
    isLoading: brandProgressLoading,
    error: brandProgressError,
    brandProgressData
  } = useBrandProgress();
  const [searchClicked, setSearchClicked] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const searchDebounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [showNineDotsDropdown, setShowNineDotsDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);
  const [selectedWorkspaceFileId, setSelectedWorkspaceFileId] = useState(null);
  const [selectedWorkspaceOfFirebase, setSelectedWorkspaceOfFirebase] = useState(null);
  const [arrangedPeers, setArrangedPeers] = useState([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState<ISelectOneOption>();
  const [isNavigating, setIsNavigating] = useState(false);
  const [isNavigatingToSearch, setIsNavigatingToSearch] = useState(false);
  const dropdownWorkspaces = useAppSelector((state) => state.Workspace.dropdownWorkspaces);
  const workspace = useAppSelector((state) => state.Workspace.workspace);
  const workspaceStorageRoomId = useAppSelector((state) => state.Workspace.workspaceStorageRoomId);
  const { id } = useParams()
  const { WsChatLastSeenSetHandler, directChatLastSeenSetHandler } = useMessages(null)
  useEffect(() => {
    if (!fileId) return
    setSelectedWorkspaceFileId(fileId);
  }, [fileId]);

  // Priority-based workspace selection to prevent overwriting user's selection
  // Priority 1: Redux workspace (user's current selection from workspace module)
  // Priority 2: workspaceStorageRoomId (restored from localStorage after redirect/refresh)
  // Priority 3: First workspace in dropdown (fallback only if nothing else is selected)
  useEffect(() => {
    if (!dropdownWorkspaces?.length) return;

    // Priority 1: Check if we have a workspace from Redux (user's selection)
    // This takes highest priority and will always override any other selection
    if (workspace?._id) {
      setSelectedWorkspace(workspace);
      getSelectedWorkspaceInfoFromFirebase(workspace?._id);
      return;
    }

    // Priority 2: Check workspaceStorageRoomId from Redux (restored from localStorage after redirect/refresh)
    // This ensures we restore the correct workspace after Microsoft login redirect or page refresh
    if (workspaceStorageRoomId) {
      const savedWorkspace = dropdownWorkspaces.find(ws => ws._id === workspaceStorageRoomId);
      if (savedWorkspace) {
        setSelectedWorkspace(savedWorkspace);
        getSelectedWorkspaceInfoFromFirebase(savedWorkspace?._id);
        return;
      }
    }

    // Priority 3: Fallback to first workspace only if no workspace is selected yet
    // This only runs if neither workspace._id nor workspaceStorageRoomId are available
    if (!selectedWorkspace) {
      setSelectedWorkspace(dropdownWorkspaces[0]);
      getSelectedWorkspaceInfoFromFirebase(dropdownWorkspaces[0]?._id);
    }
  }, [dropdownWorkspaces?.length, workspace?._id, workspaceStorageRoomId]);

  // Always sync with Redux workspace when it changes (takes highest priority)
  useEffect(() => {
    if (!workspace?._id) return;
    setSelectedWorkspace(workspace);
    getSelectedWorkspaceInfoFromFirebase(workspace?._id);
  }, [workspace?._id]);

  useEffect(() => {
    if (!peers.length) return;
    sortParticipantsByRoles(peers);
  }, [peers]);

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

  const sortParticipantsByRoles = (peers: HMSPeer[]) => {
    const groupedUsers = arrangePeerAccordingToRole(peers);
    setArrangedPeers(groupedUsers);
  };

  const handleChangeMemberRole = useCallback(async (newRole: string, memberId: string) => {
    await changeMemberRole({ id: workspace?.workspacesession?._id, newRole, memberId });
  }, [workspace?.workspacesession?._id, changeMemberRole]);

  const checkPermissionForRobiSupport = checkpermissionFunction(permission, "robiCustomerSupport", user?.role_code)
  const profileLinks = [
    {
      id: "settings",
      icon: <AiOutlineSetting />,
      link: "/setting",
      title: "Settings",
      modifier: "settings",
    },
    {
      id: "myrobi",
      icon: <img fetchPriority="high" decoding="async" className={`${Styles.myRobiIcon}`} src={RobiIcon} alt="" id="logo" />,
      link: "/my-robi",
      title: "My Robi",
      modifier: "myRobi",
    },
    {
      id: "privacy",
      link: domainConfig.urls.privacy,
      icon: <BiCheckShield />,
      title: "Privacy",
      newTab: true,
      modifier: "settings",
    },
    {
      id: "addpoints",
      link: "/add-points",
      icon: <RiWallet3Line />,
      title: "Add Points",
      modifier: "rewards",
    },
    {
      id: "helpAndSupport",
      link: domainConfig.urls.helpAndSupport,
      icon: <AiOutlineQuestionCircle />,
      title: "Help & Support",
      newTab: true,
      modifier: "settings",
    },
    {
      id: "termsAndPolicy",
      link: domainConfig.urls.termsOfService,
      icon: <AiOutlineFileText />,
      title: "Terms & Policy",
      newTab: true,
      modifier: "settings",
    },
  ];

  // Use useMemo to recreate components when selectedWorkspace or dropdownWorkspaces change
  // This ensures components receive updated props when workspace selection changes
  const nineDotsMenuItems = useMemo(() => [
    {
      id: "tasks",
      icon: <LuClipboardCheck />,
      link: "/tasks",
      title: "Tasks",
      modifier: "tasks",
    },
    {
      id: "inbox",
      icon: <BsEnvelopePaper />,
      link: "/inbox",
      title: "Inbox",
      modifier: "inbox",
    },
    {
      id: "sequences",
      icon: <LuClipboardCheck />,
      link: "/sequence",
      title: "Sequences",
      modifier: "sequences",
    },
    {
      id: "files",
      icon: <GrCopy />,
      link: "/files",
      title: "Files",
      modifier: "files",
      requiresWorkspace: true,
      component: <FilesTab
        workspaceId={selectedWorkspace?._id?.toString()}
        selectedWorkspace={selectedWorkspace}
        workspaceList={dropdownWorkspaces}
        setSelectedWorkspace={setSelectedWorkspace}
        RigthTab={false}
      />,
    },
    {
      id: "recent_files",
      icon: <PiClockCounterClockwiseFill />,
      link: "/recent-files",
      title: "Recent",
      modifier: "recents",
      requiresWorkspace: true,
      component: <RecentFilesTab
        workspaceId={selectedWorkspace?._id?.toString()}
        selectedWorkspace={selectedWorkspace}
        workspaceList={dropdownWorkspaces}
        setSelectedWorkspace={setSelectedWorkspace}
      />,
    },
    {
      id: "call_center",
      icon: <IoCallOutline />,
      link: "/robi-call-center",
      title: "Call Center",
      modifier: "callCenter",
    },
    {
      id: "brand_assets",
      icon: <RiFingerprintFill />,
      link: "/brand-assets",
      title: "Branding",
      modifier: "brandAssests",
      component: <BrandAssetsTab />,
    },
    {
      id: "people",
      icon: <BsPeople />,
      link: "/people",
      title: "People",
      modifier: "peoples",
      requiresWorkspace: true,
      component: <PeopleTab
        arrangedPeers={arrangedPeers}
        setArrangedPeers={setArrangedPeers}
        peers={peers}
        changeMemberRole={handleChangeMemberRole}
      />,
    },
    {
      id: "chat",
      icon: <CiChat1 />,
      link: "/chat",
      title: "Chat",
      modifier: "inbox",
      component: <GridChatSearch />,
    },
    {
      id: "agenda",
      icon: <BsCardText />,
      link: "/agenda",
      title: "Documents",
      modifier: "projectsAdmin",
      requiresWorkspace: true,
      component: <AgendaTab
        workspaceId={selectedWorkspace?._id?.toString()}
        selectedWorkspace={selectedWorkspace}
        workspaceList={dropdownWorkspaces}
        setSelectedWorkspace={(e) => setSelectedWorkspace(e)}
      />
    },
    {
      id: "polls",
      icon: <BiPoll />,
      link: "/polls",
      title: "Poll",
      modifier: "polls",
      requiresWorkspace: true,
      component: <PollsTab
        workspaceId={selectedWorkspace?._id?.toString()}
        selectedWorkspace={selectedWorkspace}
        workspaceList={dropdownWorkspaces}
        setSelectedWorkspace={setSelectedWorkspace}
        callPollApi={false}
      />,
    },
    {
      id: "survey_templates",
      icon: <GrNotes />,
      link: "/templates",
      title: "Templates",
      modifier: "SurveysAdmin",
      component: <SurveyTemplateTab />,
    },
    {
      id: "sites",
      icon: <CgWebsite />,
      link: "/career/careersite/get-career-sites",
      title: "Sites",
      modifier: "digitalBuilder",
    },
    {
      id: "points",
      icon: <LiaWalletSolid />,
      link: "/add-points",
      title: "Points",
      modifier: "rewards",
    },
    {
      id: "comments",
      icon: <PiChatCircleText />,
      link: "/comments",
      title: "Comments",
      modifier: "comments",
      component: <CommentTab />,
    },
    {
      id: "matchups",
      icon: <TbScoreboard />,
      link: "/campaign/matchup-list",
      title: "Matchups",
      modifier: "matchups",
    },
    {
      id: "crm",
      icon: <AiOutlineContacts />,
      link: "/crm",
      title: "CRM",
      modifier: "crmManager||crmRepresentative",
    },
    {
      id: "presentation",
      icon: <HiOutlinePresentationChartBar />,
      link: "/presentations",
      title: "Presentation",
      modifier: "presentation",
    },
    {
      id: "consultant",
      icon: <img src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/consultant.svg" alt="consultant" />,
      link: "/robi-consultant",
      title: "Consultant",
      modifier: "consultant",
    },
    {
      id: "advisor",
      icon: <img src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/consultant.svg" alt="advisor" />,
      link: "/student-advisor",
      title: "Advisor",
      modifier: "aiAdvisor",
    },
    {
      id: "counselor",
      icon: <img src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/consultant.svg" alt="counselor" />,
      link: "/student-counselor",
      title: "Counselor",
      modifier: "aiCounselor",
    },
    {
      id: "tutor",
      icon: <img src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/consultant.svg" alt="tutor" />,
      link: "/interactive-tutor-ai",
      title: "Tutor",
      modifier: "tutor",
    },
    {
      id: "robi",
      icon: <img src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/ROBIColorIconSvg.svg" alt="robi" style={{ filter: 'brightness(0)' }} />,
      link: "/robi",
      title: "Robi",
      modifier: "robiAi",
    },
  ], [selectedWorkspace, dropdownWorkspaces, arrangedPeers, peers, handleChangeMemberRole]);

  const LogoutAction = async () => {
    await handleLogout();
    dispatch({ type: "RESET_STORE" });
    if (isConnected) {
      leaveRoom();
      dispatch(handleRemoveWorkspaceRoom());
    }
    dispatch(handleEmptyWorkspace());
    dispatch(handleRemoveWorkspaceRoom());
  };

  const resolveModifier = (permission: any, modifier?: string) => {
    if (!modifier || !modifier.includes("||")) return modifier;
    const keys = modifier.split("||");
    return keys.find((key) => permission?.[key]);
  };

  useEffect(() => {
    //So when i clicked outside the dropdown the comment section will not close
    if (location.pathname == "/workspacesfile/preview") {
      return;
    }
    const handleClickOutside = (event: MouseEvent) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false);
      }
      if (nineDotsDropdownRef.current && !nineDotsDropdownRef.current.contains(event.target as Node)) {
        setShowNineDotsDropdown(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node) &&
        searchResultsRef.current && !searchResultsRef.current.contains(event.target as Node)) {
        setSearchClicked(false);
        setSearchQuery("");
        setSearchResults([]);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [location]);

  useEffect(() => {
    if (location.pathname == "/workspacesfile/preview") {
      setSelectedComponentId("comments");
      setShowNineDotsDropdown(true);
    }
  }, [location]);

  // Global search API call with debouncing (500ms - same as main search page)
  useEffect(() => {
    // Clear existing timer
    if (searchDebounceTimerRef.current) {
      clearTimeout(searchDebounceTimerRef.current);
    }

    if (searchQuery.trim().length < 2) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        const response = await globalSearch({
          search: searchQuery.trim(),
          page: 1,
          perPage: 5, // Limit results per category for dropdown
        });

        // Handle response structure from Redux thunk
        // Redux thunk returns { type, payload, ... } where payload is the API response
        // API response structure: { data: { data: [...], pagination: {...} } }
        const payload = response?.payload || response;
        const responseData = payload?.data || payload;
        
        // Extract the data array from response.data.data
        const results = responseData?.data || [];
        
        // Process results: filter out empty arrays and keep only categories with data
        // Each result is already in format: { categoryName: [...] }
        const processedResults = results
          .filter((result: any) => {
            if (!result || typeof result !== 'object') return false;
            const category = Object.keys(result)[0];
            const items = result[category];
            // Only include categories that have non-empty arrays
            return Array.isArray(items) && items.length > 0;
          });
        
        setSearchResults(processedResults);
      } catch (error) {
        console.error("Search error:", error);
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 500); // 500ms debounce (same as main search page)

    searchDebounceTimerRef.current = timer;

    return () => {
      if (searchDebounceTimerRef.current) {
        clearTimeout(searchDebounceTimerRef.current);
      }
    };
  }, [searchQuery]);

  // Get category icon
  const getCategoryIcon = (category: string) => {
    const iconMap: { [key: string]: JSX.Element } = {
      courses: <HiOutlineBookOpen />,
      courseVideos: <HiOutlineAcademicCap />,
      campaigns: <HiOutlineChartBar />,
      contacts: <HiOutlineUserGroup />,
      directChats: <HiOutlineChatBubbleLeftRight />,
      departments: <HiOutlineBriefcase />,
      events: <HiOutlineCalendar />,
      groupChats: <HiOutlineChatBubbleOvalLeftEllipsis />,
      jobs: <HiOutlineBriefcase />,
      jobTitles: <HiOutlineBriefcase />,
      lessons: <HiOutlineBookOpen />,
      performanceGoals: <HiOutlineCheckCircle />,
      recommendations: <HiOutlineLightBulb />,
      sequences: <HiOutlineListBullet />,
      socialPosts: <HiOutlineNewspaper />,
      tasks: <HiOutlineClipboardDocumentList />,
      tasksComments: <HiOutlineChatBubbleLeftEllipsis />,
      workspaces: <HiOutlineBriefcase />,
      workspaceFiles: <HiOutlineDocumentText />,
      workspaceFolders: <HiOutlineFolder />,
      workspacePolls: <HiOutlineClipboardDocumentList />,
      subspaceChats: <HiOutlineChatBubbleOvalLeftEllipsis />,
      workspaceChats: <HiOutlineChatBubbleLeftEllipsis />,
    };
    return iconMap[category] || <HiOutlineDocumentText />;
  };

  // Get category label
  const getCategoryLabel = (category: string) => {
    const labelMap: { [key: string]: string } = {
      courses: "COURSE",
      courseVideos: "COURSE VIDEO",
      campaigns: "CAMPAIGN",
      contacts: "CONTACT",
      directChats: "CHAT",
      departments: "DEPARTMENT",
      events: "EVENT",
      groupChats: "GROUP CHAT",
      jobs: "JOB",
      jobTitles: "JOB TITLE",
      lessons: "LESSON",
      performanceGoals: "GOAL",
      recommendations: "RECOMMENDATION",
      sequences: "SEQUENCE",
      socialPosts: "POST",
      tasks: "TASK",
      tasksComments: "TASK COMMENT",
      workspaces: "WORKSPACE",
      workspaceFiles: "FILE",
      workspaceFolders: "FOLDER",
      workspacePolls: "POLL",
      subspaceChats: "SUBSPACE CHAT",
      workspaceChats: "WORKSPACE CHAT",
    };
    return labelMap[category] || category.toUpperCase();
  };

  // Get item title/name
  const getItemTitle = (item: any, category: string) => {
    if (item.title) return item.title;
    if (item.name) return item.name;
    if (item.videoTitle) return item.videoTitle;
    if (item.groupName) return item.groupName;
    if (item.jobTitle) return item.jobTitle;
    if (item.question) return item.question;
    if (item.text) {
      // Strip HTML tags from text for display
      const textContent = item.text.replace(/<[^>]*>/g, '').trim();
      return textContent.substring(0, 50);
    }
    if (item.plan?.campaignName) return item.plan.campaignName;
    if (item.action) return item.action;
    return "Untitled";
  };

  // Default image URL
  const DEFAULT_IMAGE_URL = domainConfig.logos.favicon;

  // Get item thumbnail/image
  const getItemThumbnail = (item: any, category: string) => {
    if (item.thumbnail) return item.thumbnail;
    if (item.photoUri) return item.photoUri;
    if (item.profilePicUrl) return item.profilePicUrl;
    if (item.imageUrl) return item.imageUrl;
    if (item.mediaUrl) return item.mediaUrl;
    // Return default image if no image found
    return DEFAULT_IMAGE_URL;
  };

  // Get item badge/count (for events, etc.)
  const getItemBadge = (item: any, category: string) => {
    if (category === 'events' && item.participantsCount) return item.participantsCount;
    if (category === 'events' && item.participants?.length) return item.participants.length;
    if (category === 'workspaces' && item.participantsCount) return item.participantsCount;
    return null;
  };

  // Truncate text
  const truncateText = (text: string, maxLength: number = 40) => {
    if (!text) return "";
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  };

  // Highlight search keyword in text
  const highlightKeyword = (text: string, keyword: string) => {
    if (!text || !keyword) return text;
    
    const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedKeyword})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => {
      // Check if this part matches the keyword (case-insensitive)
      if (part.toLowerCase() === keyword.toLowerCase()) {
        return (
          <span key={index} className={Styles.highlightedKeyword}>
            {part}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  // Tooltip component with highlighted keyword
  const TooltipWithHighlight = ({ text, keyword, children, maxLength }: { text: string; keyword: string; children: React.ReactNode; maxLength?: number }) => {
    const isTruncated = maxLength ? text.length > maxLength : false;
    
    if (!isTruncated) {
      return <>{children}</>;
    }

    const tooltipContent = (
      <Tooltip id={`tooltip-${text.substring(0, 10)}`} className={Styles.customTooltip}>
        <div className={Styles.tooltipContent}>
          {highlightKeyword(text, keyword)}
        </div>
      </Tooltip>
    );

    return (
      <OverlayTrigger
        placement="top"
        overlay={tooltipContent}
        trigger={['hover', 'focus']}
      >
        <span className={Styles.tooltipTrigger}>
          {children}
        </span>
      </OverlayTrigger>
    );
  };

  // Handle result click
  const handleResultClick = (category: string, item: any) => {
    // Show loader immediately
    setIsNavigating(true);
    setSearchClicked(false);
    setSearchQuery("");
    setSearchResults([]);
    
    // Navigate based on category
    const navigationMap: { [key: string]: (item: any) => void } = {
      courses: (item) => {
        // Navigate based on course status
        if (item.status === 'PRIVATE') {
          navigate(`/learning-course/${item._id}`);
        } else if (item.status === 'PUBLIC') {
          navigate(`/interactive-learning-ai?id=${item._id}`);
        } else {
          // Default fallback (PUBLIC or unknown status)
          navigate(`/course/${item._id}`);
        }
      },
      courseVideos: (item) => {
        // Navigate based on course type from the related course
        const courseId = item.courseId;
        if (courseId) {
          if (item.courseType === 'PRIVATE') {
            navigate(`/learning-course/${courseId}`);
          } else if (item.courseType === 'PUBLIC') {
            navigate(`/interactive-learning-ai?id=${courseId}`);
          } else {
            // Default fallback (PUBLIC or unknown type)
            navigate(`/course/${courseId}`);
          }
        }
      },
      workspaces: (item) => {
        // Navigate to workspace files page with workspaceId
        navigate(`/workspacesfile/workspacefiles?id=${item._id}`);
      },
      workspaceFiles: (item) => {
        // Navigate to workspace files page with workspaceId from the file
          const workspaceId = item.workspaceId || item._id;
          let name = item.name;
          name = encodeURIComponent(name);
        navigate(`/workspacesfile/workspacefiles?id=${workspaceId}&search=${name}`);
      },
      workspaceFolders: (item) => {
        // Navigate to workspace files page with workspaceId from the folder
        const workspaceId = item.workspaceId || item._id;
        let name = item.name;
        name = encodeURIComponent(name);
        navigate(`/workspacesfile/workspacefiles?id=${workspaceId}&search=${name}`);
      },
      workspacePolls: (item) => {
        // Navigate to workspace files page with workspaceId from the poll
        const workspaceId = item.workspaceId || item._id;
        let name = item.name;
        name = encodeURIComponent(name);
        navigate(`/workspacesfile/workspacefiles?id=${workspaceId}&search=${name}`);
      },
      workspaceChats: (item) => {
        // Navigate to workspace messages page with workspaceId from the chat
        const workspaceId = item.workspaceId || item._id;
        navigate(`/messages/workspaces/${workspaceId}`);
      },
      subspaceChats: (item) => {
        // Navigate to subspace messages page with workspaceId and subspaceId
        const workspaceId = item.workspaceId;
        const subspaceId = item.subspaceId;
        if (workspaceId && subspaceId) {
          navigate(`/messages/workspaces/${workspaceId}/subspaces/${subspaceId}`);
        }
      },
      directChats: (item) => {
        // Navigate to direct messages page with chatId
        const chatId = item.chatId;
        if (chatId) {
          navigate(`/messages/direct/${chatId}`);
        }
      },
      events: (item) => navigate(`/event/${item._id}`),
      tasks: (item) => navigate(`/tasks?id=${item._id}&preview=true`),
      tasksComments: (item) => navigate(`/tasks?id=${item.taskId}&preview=true`),
      jobs: (item) => navigate(`/job/${item._id}`),
      contacts: (item) => navigate(`/crm/lead-details?id=${item._id}`),
      campaigns: (item) => navigate(`/campaign/detail/${item._id}`),
      performanceGoals: (item) => navigate(`/goaldetails?id=${item._id}`),
      crmLists: (item) => navigate(`/crm?tab=Lists&listId=${item._id}`),
      crmDeals: (item) => navigate(`/crm/deal-details?id=${item._id}`),
      surveyTemplates: (item) => navigate(`/surveys-tabs`),
      surveyTransmissions: (item) => navigate(`/surveys-tabs`),
      // Add more navigation mappings as needed
    };

    // Small delay to ensure loader is visible before navigation
    setTimeout(() => {
      const navigateFn = navigationMap[category];
      if (navigateFn) {
        navigateFn(item);
        // Keep loader visible for a short time to ensure smooth transition
        setTimeout(() => {
          setIsNavigating(false);
        }, 500);
      } else {
        setIsNavigating(false);
      }
    }, 300);
  };

  return (
    <>
      {(isNavigating || isNavigatingToSearch) && (
        <div className={Styles.navigationLoaderOverlay}>
          <Loader />
        </div>
      )}
      <header className={Styles.header}>
      <div className={Styles.headerLeft}>
        <button onClick={toggleSidebar} className={Styles.menuButton} aria-label="Menu">
          <img
            src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/menu-icon.png"
            alt="Menu"
            className={Styles.menuIcon}
          />
        </button>
        <div className={Styles.logo} onClick={() => navigate("/")} style={{ cursor: 'pointer' }}>
          <img
            src={domainConfig.logos.auth}
            alt={domainConfig.brandName}
            className={`${domainConfig.isstretegic ? Styles.stretegicLogoStyle : Styles.logoImage}`}
          />
        </div>
      </div>

      <div className={Styles.headerRight}>
        <div>
          <WorkspaceParticipants />
        </div>

        <div className={Styles.searchContainer} ref={searchRef}>
          {searchClicked ? (
            <div className={Styles.searchWrapper}>
              <Search
                ref={searchRef}
                placeholder={`Search ${domainConfig.brandName}...`}
                icon={true}
                variant="search1"
                size="x-small"
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                }}
                onKeyPress={(e) => {
                  if (searchQuery.length > 0 && e.keyCode === 13) {
                    navigate("/search", {
                      state: { searchQuery: (e.target as HTMLInputElement).value },
                    });
                    setSearchClicked(false);
                  }
                }}
                buttonFunc={() => {
                  setSearchClicked(false);
                  setSearchQuery("");
                  setSearchResults([]);
                }}
                value={searchQuery}
              />
              {/* Search Results Dropdown */}
              {searchQuery.length >= 2 && (
                <div className={Styles.searchResultsDropdown} ref={searchResultsRef}>
                  {isSearching ? (
                    <div className={Styles.searchLoading}>
                      <div className={Styles.spinner}></div>
                      <span>Searching...</span>
                    </div>
                  ) : searchResults.length > 0 ? (
                    <>
                      {searchResults.map((resultGroup, index) => {
                        const category = Object.keys(resultGroup)[0];
                        const items = resultGroup[category] || [];
                        
                        if (!items || items.length === 0) return null;

                        return (
                          <div key={index} className={Styles.searchCategoryGroup}>
                            {items.slice(0, 3).map((item: any, itemIndex: number) => {
                              const thumbnail = getItemThumbnail(item, category);
                              const badge = getItemBadge(item, category);
                              
                              return (
                                <div
                                  key={itemIndex}
                                  className={Styles.searchResultItem}
                                  onClick={() => handleResultClick(category, item)}
                                >
                                  <div className={Styles.searchResultImageContainer}>
                                    <img 
                                      src={thumbnail || DEFAULT_IMAGE_URL} 
                                      alt={getItemTitle(item, category)}
                                      className={Styles.searchResultThumbnail}
                                      onError={(e) => {
                                        // Fallback to default image if image fails to load
                                        if (e.currentTarget.src !== DEFAULT_IMAGE_URL) {
                                          e.currentTarget.src = DEFAULT_IMAGE_URL;
                                        }
                                      }}
                                    />
                                    {badge && (
                                      <div className={Styles.searchResultBadge}>
                                        {badge}
                                      </div>
                                    )}
                                  </div>
                                  <div className={Styles.searchResultContent}>
                                    <div className={Styles.searchResultCategory}>
                                      {getCategoryLabel(category)}
                                    </div>
                                    <TooltipWithHighlight 
                                      text={getItemTitle(item, category)} 
                                      keyword={searchQuery} 
                                      maxLength={35}
                                    >
                                      <div className={Styles.searchResultTitle}>
                                        {highlightKeyword(truncateText(getItemTitle(item, category), 35), searchQuery)}
                                      </div>
                                    </TooltipWithHighlight>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        );
                      })}
                      <div
                        className={Styles.showAllResults}
                        onClick={() => {
                          setIsNavigatingToSearch(true);
                          setSearchClicked(false);
                          // Small delay to show loader, then navigate
                          setTimeout(() => {
                            navigate("/search", {
                              state: { searchQuery, fromHeader: true },
                            });
                            // Hide header loader after navigation - GlobalSearch will show its own
                            setTimeout(() => {
                              setIsNavigatingToSearch(false);
                            }, 100);
                          }, 300);
                        }}
                      >
                        <FiSearch />
                        <span>Show all results</span>
                      </div>
                    </>
                  ) : (
                    <div className={Styles.searchNoResults}>
                      <span>No results found</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <button
              className={Styles.searchButton}
              onClick={() => setSearchClicked(!searchClicked)}
              aria-label="Search"
            >
              <FiSearch />
            </button>
          )}
        </div>

        <div className={Styles.calendarContainer}>
          <button
            className={Styles.calendarButton}
            onClick={() => navigate("/calendar")}
            aria-label="Calendar"
          >
            <LuCalendarDays />
          </button>
        </div>

        <div className={Styles.bellContainer}>
          <button
            className={Styles.bellButton}
            onClick={() => navigate("/notification")}
            aria-label="Notifications"
          >
            <AiOutlineBell />
            {unreadCount > 0 && (
              <div className={Styles.notificationCount}>
                {unreadCount}
              </div>
            )}
          </button>
        </div>

        {checkPermissionForRobiSupport === "hide" ? null : (
          <div className={Styles.questionCircleContainer}>
            <button
              className={Styles.questionCircleButton}
              onClick={() => navigate("/robi-support")}
              aria-label="Robi Support"
            >
              <BsQuestionCircle />
            </button>
          </div>
        )}

        <div className={Styles.nineDotsContainer} ref={nineDotsDropdownRef}>
          <button
            className={Styles.nineDotsButton}
            onClick={() => setShowNineDotsDropdown(!showNineDotsDropdown)}
            aria-label="More options"
          >
            <TbGridDots />
          </button>

          {showNineDotsDropdown && (
            <div className={Styles.nineDotsDropdown}>
              {selectedComponentId ? (
                <div className={Styles.componentContainer}>
                  <div className={Styles.componentHeader}>
                    <div
                      className={Styles.backButton}
                      onClick={() => setSelectedComponentId(null)}
                    >
                      <BiArrowBack />Back
                    </div>
                    {location.pathname == "/workspacesfile/preview" &&
                      <div
                        className={Styles.backButton}
                        onClick={() => {
                          setSelectedComponentId(null);
                          setShowNineDotsDropdown(false);
                        }}
                      >
                        <RxCross1 />
                      </div>
                    }
                  </div>
                  <div className={Styles.componentContent}>
                    {nineDotsMenuItems.find(item => item.id === selectedComponentId)?.component}
                  </div>
                </div>
              ) : (
                <div className={Styles.nineDotsMenu}>
                  {nineDotsMenuItems.map((item) => {
                    let checkPermissionByRole: "show" | "hide" | "lock" = "show";
                    const resolvedModifier = resolveModifier(permission, item.modifier);
                    checkPermissionByRole = checkpermissionFunction(permission, resolvedModifier, user?.role_code);

                    if (checkPermissionByRole === "hide") return null;

                    // Check workspace requirement for Files, Recent, Documents, Poll
                    if (item.requiresWorkspace && (!dropdownWorkspaces || dropdownWorkspaces.length === 0)) {
                      return (
                        <div key={item.id} className={`${Styles.nineDotsMenuItem} ${Styles.disabled}`} title="No Workspace Exists!" style={{ cursor: 'not-allowed', pointerEvents: 'none' }}>
                          <div className={Styles.nineDotsItemContent}>
                            {item.icon}
                            <span>{item.title}</span>
                          </div>
                        </div>
                      );
                    }

                    if (item.id === "people") {
                      if (!dropdownWorkspaces || dropdownWorkspaces.length === 0) {
                        return (
                          <div key={item.id} className={`${Styles.nineDotsMenuItem} ${Styles.disabled}`} title="No Workspace Exists!" style={{ cursor: 'not-allowed', pointerEvents: 'none' }}>
                            <div className={Styles.nineDotsItemContent}>
                              {item.icon}
                              <span>{item.title}</span>
                            </div>
                          </div>
                        );
                      }
                      if (!peers || peers.length === 0) {
                        return (
                          <div key={item.id} className={`${Styles.nineDotsMenuItem} ${Styles.disabled}`} title="No Workspace Joined!" style={{ cursor: 'not-allowed', pointerEvents: 'none' }}>
                            <div className={Styles.nineDotsItemContent}>
                              {item.icon}
                              <span>{item.title}</span>
                            </div>
                          </div>
                        );
                      }
                    }

                    if (checkPermissionByRole === "lock") {
                      return (
                        <div key={item.id} className={`${Styles.nineDotsMenuItem} ${Styles.nineDotsMenuItemDisable}`}>
                          <div className={Styles.nineDotsItemContent}>
                            {item.icon}
                            <span>{item.title}</span>
                          </div>
                          <div className={Styles.lockIconContainer}>
                            <IconButton
                              icon={<FiLock className={`${Styles.lockIcon} mx-2 c-gray`} />}
                              content="Upgrade to get access"
                              customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                              tooltipPlacement="auto"
                            />
                          </div>
                        </div>
                      );
                    }

                    // If item has component, show component instead of navigation
                    if (item.component) {
                      return (
                        <div
                          key={item.id}
                          className={Styles.nineDotsMenuItem}
                          onClick={() => {
                            setSelectedComponentId(item.id);
                          }}
                        >
                          <div className={Styles.nineDotsItemContent}>
                            {item.icon}
                            <span>{item.title}</span>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={item.id}
                        to={item.link}
                        className={Styles.nineDotsMenuItem}
                        onClick={() => setShowNineDotsDropdown(false)}
                      >
                        <div className={Styles.nineDotsItemContent}>
                          {item.icon}
                          <span>{item.title}</span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        <div className={Styles.profileContainer} ref={profileDropdownRef}>
          <div
            className={Styles.profileButton}
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
          >
            <RenderAvatar
              image={user?.profilePicUrl ?? ''}
              name={`${user?.firstName} ${user?.lastName}`}
              varaint="round"
              size="x-small-2"
              customClass="avatar-cover"
            />
          </div>

          {showProfileDropdown && (
            <div className={Styles.profileDropdown}>
              <div className={Styles.profileInfo}>
                <div className={Styles.userImgbox}>
                  <RenderAvatar
                    image={user?.profilePicUrl}
                    name={`${user?.firstName} ${user?.lastName}`}
                    varaint="round"
                    size="medium-3"
                    customClass="profileBox"
                  />
                </div>
                <div className={Styles.userName}>
                  <h2>{user?.firstName} {user?.lastName}</h2>
                  <p>{user?.employeeId}</p>
                </div>
              </div>

              <div className={Styles.progressBox}>
                <div className={Styles.progressTxt}>
                  <p>Brand Progress</p>
                  <p>{brandProgressPercentage?.toString()}%</p>
                </div>
                <div className={Styles.progress}>
                  <div
                    style={{ width: `${brandProgressPercentage?.toString()}%` }}
                    className={Styles.progressBar}
                  ></div>
                </div>
              </div>


              <div className={Styles.profileActions}>
                <h3>Account</h3>
                <ul>
                  {profileLinks.map((profileLink) => {
                    let checkPermissionByRole: "show" | "hide" | "lock" = "show";

                    if (profileLink.id === "addpoints") {
                      checkPermissionByRole = checkpermissionFunction(permission, "rewards", user?.role_code);
                    } else {
                      checkPermissionByRole = checkpermissionFunction(permission, profileLink.modifier, user?.role_code);
                    }

                    // Hide the item if permission is "hide"
                    if (checkPermissionByRole === "hide") return null;

                    // Show locked state if permission is "lock"
                    if (checkPermissionByRole === "lock") {
                      return (
                        <li
                          key={profileLink.id}
                          id="cursor-not-allowed"
                          className="d-flex align-item-center justify-content-between"
                        >
                          <div
                            className={`${Styles.userLinks} d-flex align-items-center gap-2 c-gray`}
                          >
                            {profileLink.icon}
                            <span>{profileLink.title}</span>
                          </div>
                          <IconButton
                            icon={<FiLock className={`${Styles.lockIcon} mx-2 f18 c-gray`} />}
                            content="Upgrade to get access"
                            customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                            tooltipPlacement="auto"
                          />
                        </li>
                      );
                    }

                    // Show the item normally if permission is "show"
                    return (
                      <li key={profileLink.id}>
                        <Link
                          to={`${profileLink.link}`}
                          className={`${Styles.userLinks} d-flex align-items-center gap-2`}
                          target={profileLink.newTab ? "_blank" : "_self"}
                          onClick={() => setShowProfileDropdown(false)}
                        >
                          {profileLink.icon}
                          <span>{profileLink.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className={Styles.logoutBtn}>
                <Button
                  onClick={() => {
                    if (window.location.pathname?.includes("messages/workspaces") && id) {
                      WsChatLastSeenSetHandler(user?._id, user?.businessId, id, false).then(() => {
                        LogoutAction()
                      });
                    } else if (window.location.pathname?.includes("messages/direct") && id) {
                      directChatLastSeenSetHandler(user?._id, user?.businessId, id, false).then(() => {
                        LogoutAction()
                      });
                    } else {
                      LogoutAction()
                    }
                  }}

                  label="Log out"
                  isLoading={logoutStatus === "pending"}
                  variant="filled"
                  color="secondary"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
    </>
  );
}
export default memo(NewAppHeader);