import React, { useState, useRef, useEffect, useCallback } from 'react';
import Styles from './styles.module.scss';
import TooltipCustom from 'src/components/common/TooltipCustom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from 'src/hooks/useAuth';
import { checkpermissionFunction } from 'src/utils/checkpermissionFunction';
import { FaLock } from 'react-icons/fa6';
import { FiPlus, FiLock } from 'react-icons/fi';
import { AiOutlineUpload } from 'react-icons/ai';
import { IoCloudUploadSharp } from 'react-icons/io5';
import { Link } from 'react-router-dom';
import UploadFileToSpaceModal from 'src/components/Modals/UploadFileToSpaceModal';
import UploadFileToVendorData from 'src/components/Modals/UploadFileToVendorData';
import { navigation } from 'src/config/navigation';
import { OverlayTrigger, Tooltip, Accordion } from 'react-bootstrap';
import IconButton from 'src/components/common/IconButton';
import TasksTab from './TasksTab';
import { IoChevronDown, IoChevronUp } from 'react-icons/io5';
import RenderAvatar from 'src/components/common/RenderAvatar';
import { useTask } from 'src/hooks/form/useTask';
import InboxTab from './InboxTab';
import { useWorkspace } from 'src/hooks/form/useWorkspace';
import { RootState, useAppSelector } from 'src/store';
import SocketService from 'src/Services/socket.service';

// Icons

export default function AppSidebar({ sidebarOpen }) {

    // Task API logic

    const [panelHeight, setPanelHeight] = useState(260);
    const navigate = useNavigate();

    const panelRef = useRef(null);
    const startY = useRef(null);
    const startHeight = useRef(panelHeight);
    const [activeTab, setActiveTab] = useState('tasks');
    const [ShowUploadModal, setShowUploadModal] = useState(false);
    const [showDataUpload, setShowDataUpload] = useState(false);
    const [fileAttachments, setFileAttachments] = useState([]);
    const [clearAttachmentModal, setClearAttachmentModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState("");
    const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
    const [hoverBoxPosition, setHoverBoxPosition] = useState({ top: 0, left: 0 });
    const [Tasks, setTasks] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [noTaskError, setNoTaskError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [totalIncompleteTasksCount, setTotalIncompleteTasksCount] = useState(0);
    const [openSections, setOpenSections] = useState(['Culture Check']);
    const { getWorkspacesForDropdown } = useWorkspace();
    const dropdownWorkspaces = useAppSelector((state: RootState) => state.Workspace.dropdownWorkspaces);

    // Calculate total inbox unread count
    const directUnseenCount = useAppSelector((state: RootState) => state.Chat?.directChatLastSeenData);
    const spacesUnseenCount = useAppSelector((state: RootState) => state.Chat?.WsChatLastSeenData);

    const totalDirectUnread = (Object?.values(directUnseenCount || {})?.reduce((acc: number, chat: any) => acc + (chat?.unSeenCount || 0), 0) || 0) as number;
    const totalSpacesUnread = (Object?.values(spacesUnseenCount || {})?.reduce((acc: number, chat: any) => acc + (chat?.unSeenCount || 0), 0) || 0) as number;
    const totalInboxUnread = totalDirectUnread + totalSpacesUnread;

    // Use the total incomplete tasks count from API, not from loaded tasks
    const incompleteTasksCount = totalIncompleteTasksCount;

    // IMPORTANT: browser-safe timeout types
    const tooltipTimeout = useRef<NodeJS.Timeout | null>(null);
    const hideTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Detect if device is mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    const hoverBoxRef = useRef<HTMLDivElement>(null);
    const HIDE_DELAY_MS = 300; // 300ms delay before closing

    const { permission, user, ThemeSettings } = useAuth();
    const { getAllTasks, getAllUsersTasks, getNotCompletedTasksCount, store: { isFetched } } = useTask();
    const hostname = window.location.hostname;
    const subdomain = hostname.split(".")[0] || hostname.split(":")[0];
    // Permission checks
    const checkCreateNewBtnPermissionByRole = checkpermissionFunction(permission, "createNewButtonInSideNavbar", user?.role_code);
    const checkUploadBtnPermissionByRole = checkpermissionFunction(permission, "uploadFileButtonInSideNavbar", user?.role_code);
    const checkUploadDataButtonPermission = checkpermissionFunction(permission, "uploadLogsFile", user?.role_code);
    const checkTaskPermissionByRole = checkpermissionFunction(permission, "tasks", user?.role_code);
    const checkPerformanceGoalsPermission = checkpermissionFunction(permission, "tasks", user?.role_code);

    const MAX_PANEL_HEIGHT = 350;
    const MIN_PANEL_HEIGHT = 0;

    const handleMouseDown = (e) => {
        startY.current = e.clientY;
        startHeight.current = panelRef.current.offsetHeight;
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    };

    const handleMouseMove = (e) => {
        if (!startY.current || !panelRef.current) return;
        const delta = e.clientY - startY.current;
        const newHeight = Math.max(MIN_PANEL_HEIGHT, Math.min(MAX_PANEL_HEIGHT, startHeight.current - delta));
        panelRef.current.style.height = `${newHeight}px`;
    };

    const handleMouseUp = () => {
        if (!panelRef.current) return;
        const newHeight = parseInt(panelRef.current.style.height, 10);
        setPanelHeight(newHeight);
        startY.current = null;
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
    };

    useEffect(() => {
        if (panelRef.current) {
            panelRef.current.style.height = `${panelHeight}px`;
        }
    }, [panelHeight]);

    // Cleanup event listeners on unmount
    useEffect(() => {
        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, []);


    const toggleSection = (title) => {
        setOpenSections((prev) =>
            prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
        );
    };

    // Dropdown logic from old code
    const handleMouseEnter = (id: string) => {
        if (tooltipTimeout.current) {
            clearTimeout(tooltipTimeout.current);
        }
        setActiveTooltip(id);
    };

    const handleMouseLeave = (id: string) => {
        tooltipTimeout.current = setTimeout(() => {
            setActiveTooltip((prev) => (prev === id ? null : prev));
        }, 300);
    };

    const handleMenuHover = (menuId: string, event: React.MouseEvent) => {
        const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
        setHoverBoxPosition({
            top: rect.top,
            left: rect.right + 10 // 10px gap from the right edge of the menu
        });
        setSelectedItem(menuId);
    };

    // Delay functionality for hover box
    const clearHideTimer = () => {
        if (hideTimeout.current) {
            clearTimeout(hideTimeout.current);
            hideTimeout.current = null;
        }
    };

    const openMenu = (id: string) => {
        clearHideTimer();
        setSelectedItem(id);
    };

    const scheduleHide = (id: string, delay = HIDE_DELAY_MS) => {
        clearHideTimer();
        hideTimeout.current = setTimeout(() => {
            if (selectedItem === id) {
                setSelectedItem("");
                setActiveTooltip(null);
            }
        }, delay);
    };

    // Tooltip hover helpers (from old code)
    const handleMouseEnterTooltip = (id: string) => {
        if (tooltipTimeout.current) clearTimeout(tooltipTimeout.current);
        setActiveTooltip(id);
        clearHideTimer();
    };

    const handleMouseLeaveTooltip = (menuId: string) => {
        // delay tooltip close, and schedule overall hide
        tooltipTimeout.current = setTimeout(() => {
            setActiveTooltip(null);
        }, 300);
        scheduleHide(menuId);
    };

    // Handle touch events for mobile tooltips
    const handleTouchStart = (id: string, e: React.TouchEvent) => {
        if (isMobile) {
            e.preventDefault();
            e.stopPropagation();
            if (activeTooltip === id) {
                setActiveTooltip(null);
            } else {
                setActiveTooltip(id);
            }
        }
    };

    const checkPermission = useCallback((child: any) => {
        const isAdminPermission = child?.adminPermission && !permission[child?.adminPermission];
        return {
            title: isAdminPermission ? child?.secondaryTitle : child?.title,
            link: isAdminPermission ? child?.secondaryLink : child?.link,
            id: child?.id || null
        };
    }, [permission]);

    // Handle click outside to close tooltips on mobile
    useEffect(() => {
        if (isMobile && activeTooltip) {
            const handleClickOutside = (event: MouseEvent | TouchEvent) => {
            const target = event.target as HTMLElement;
            
            const tooltipElement = document.querySelector('.tooltip');
            if (tooltipElement && tooltipElement.contains(target)) {
                return;
            }
            
            const isLinkInTooltip = target.closest('.Navigation a, .SubModuleName');
            if (isLinkInTooltip) {
                return;
            }
            
                setActiveTooltip(null);
            };
            // Add both mouse and touch event listeners for mobile
            document.addEventListener('click', handleClickOutside);
            document.addEventListener('touchstart', handleClickOutside);

            return () => {
                document.removeEventListener('click', handleClickOutside);
                document.removeEventListener('touchstart', handleClickOutside);
            };
        }
    }, [isMobile, activeTooltip]);

    const resolveModifier = (permission: any, modifier?: string) => {
    if (!modifier || !modifier.includes("||")) return modifier;
    return modifier
        .split("||")
        .find((key) => permission?.[key]);
    };

    useEffect(() => {
        return () => {
            if (tooltipTimeout.current) {
                clearTimeout(tooltipTimeout.current);
            }
        };
    }, []);
    // Task API functions
    const fetchTasks = useCallback(async (fetchNew = false) => {
        setIsLoading(true);
        try {
            if (fetchNew) {
                // @ts-ignore
                const { payload: { data: { result, count, incompleteTotal } } } = !permission["tasksAdmin"] 
                    ? await getAllUsersTasks({ page: 1, limit: 20 }) 
                    : await getAllTasks({ page: 1, limit: 20 });
                    
                if (!result.length) {
                    setNoTaskError(true);
                } else {
                    setNoTaskError(false);
                }
                if (!result.length) return setHasMore(false);
                setHasMore(true);
                setCurrentPage(1);
                setTasks(result);

                // Primary source: new endpoint /task/not-completed-count
                try {
                    // @ts-ignore
                    const countRes = await getNotCompletedTasksCount();
                    const apiCount = countRes?.payload?.data?.count;
                    if (typeof apiCount === "number") {
                        setTotalIncompleteTasksCount(apiCount);
                        return;
                    }
                } catch (e) {
                    // fall back below
                }

                // Fallbacks (legacy): incompleteTotal > count > calculate from first page
                if (incompleteTotal !== undefined) {
                    setTotalIncompleteTasksCount(incompleteTotal);
                } else if (count !== undefined) {
                    setTotalIncompleteTasksCount(count);
                } else {
                    const incompleteCount = result.filter((task: any) => task?.percentage !== 100).length;
                    setTotalIncompleteTasksCount(incompleteCount);
                }
            } else {
                // @ts-ignore
                const { payload: { data: { result } } } = !permission["tasksAdmin"] 
                    ? await getAllUsersTasks({ page: currentPage + 1, limit: 20 }) 
                    : await getAllTasks({ page: currentPage + 1, limit: 20 });
                    
                if (!result.length) return setHasMore(false);
                setTasks(prev => [...prev, ...result]);
                setCurrentPage(prev => prev + 1);
            }
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setIsLoading(false);
        }
    }, [currentPage, permission, getAllUsersTasks, getAllTasks, getNotCompletedTasksCount]);


    useEffect(() => {
        fetchTasks(true);
    }, [isFetched]);
    useEffect(() => {
        if (!dropdownWorkspaces.length) {
            getWorkspacesForDropdown();
        }
    }, [])

    // Close hover menu when sidebar closes
    useEffect(() => {
        if (!sidebarOpen) {
            setSelectedItem("");
            setActiveTooltip(null);
            clearHideTimer();
        }
    }, [sidebarOpen])

    // Add this new function to refresh incomplete task count
    const refreshIncompleteTaskCount = useCallback(async () => {
        try {
            // @ts-ignore
            const countRes = await getNotCompletedTasksCount();
            const apiCount = countRes?.payload?.data?.count;
            if (typeof apiCount === "number") {
                setTotalIncompleteTasksCount(apiCount);
            }
        } catch (error) {
            console.error('Error refreshing incomplete task count:', error);
        }
    }, [getNotCompletedTasksCount]);

    useEffect(() => {
        const socket = SocketService.connect();
        return () => {
            socket?.offAny();
        };
    }, []);

    useEffect(() => {
        const handleTaskCreated = (payload: any) => {
            fetchTasks(true);
        };

        const handleTaskUpdated = (payload: any) => {
            fetchTasks(true);
            refreshIncompleteTaskCount();
        };

        const handleTaskDeleted = (payload: any) => {
            if (payload?._id) {
                setTasks(prevTasks => prevTasks.filter((task: any) => task._id !== payload._id));
            }
            refreshIncompleteTaskCount();
        };

        const handleTasksBulkCreated = (payload: any) => {
            fetchTasks(true);
        };

        const handleTasksBulkDeleted = (payload: any) => {
            fetchTasks(true);
        };

        SocketService.on("task-created", handleTaskCreated);
        SocketService.on("task-updated", handleTaskUpdated);
        SocketService.on("task-deleted", handleTaskDeleted);
        SocketService.on("tasks-bulk-created", handleTasksBulkCreated);
        SocketService.on("tasks-bulk-deleted", handleTasksBulkDeleted);

        return () => {
            SocketService.off("task-created", handleTaskCreated);
            SocketService.off("task-updated", handleTaskUpdated);
            SocketService.off("task-deleted", handleTaskDeleted);
            SocketService.off("tasks-bulk-created", handleTasksBulkCreated);
            SocketService.off("tasks-bulk-deleted", handleTasksBulkDeleted);
        };
    }, [fetchTasks, refreshIncompleteTaskCount]);

    return (
        < >


            {/* Sidebar */}
            <aside
                className={`${Styles.sidebar} ${sidebarOpen ? Styles.open : Styles.closed}`}
            >
                {sidebarOpen ? (
                    <>
                        <div className={Styles.sidebarHeader}>
                            <span className={Styles.sidebarTitle}>{user?.business.name || 'stretegic'}</span>
                        </div>

                        <div className={Styles.sidebarActions}>
                            {checkCreateNewBtnPermissionByRole === "hide" ? null : checkCreateNewBtnPermissionByRole === "lock" ? (
                                <button className={`${Styles.createButton} ${Styles.disabled}`} disabled>
                                    <FiPlus />
                                    Create New
                                    <FaLock className="c-gray" style={{ fontSize: '14px' }} />
                                </button>
                            ) : (
                                <button
                                    className={Styles.createButton}
                                    onClick={() => navigate("/create-new")}
                                >
                                    <FiPlus />
                                    Create New
                                </button>
                            )}

                            {checkUploadBtnPermissionByRole === "hide" ? null : checkUploadBtnPermissionByRole === "lock" ? (
                                <button className={`${Styles.uploadButton} ${Styles.disabled}`} disabled>
                                    <AiOutlineUpload />
                                    Upload a File
                                    <FaLock className="c-gray" style={{ fontSize: '14px' }} />
                                </button>
                            ) : (
                                <button
                                    className={Styles.uploadButton}
                                    onClick={() => setShowUploadModal(!ShowUploadModal)}
                                >
                                    <AiOutlineUpload />
                                    Upload a File
                                </button>
                            )}

                            {subdomain === "gds" || subdomain === "stg" || window.location.hostname === "localhost" ? (checkUploadDataButtonPermission === "hide" ? null : checkUploadDataButtonPermission === "lock" ? (
                                <button className={`${Styles.uploadPacsButton} ${Styles.disabled}`} disabled>
                                    Upload PACS
                                    <FaLock className="c-gray" style={{ fontSize: '14px' }} />
                                </button>
                            ) : (
                                <button
                                    className={Styles.uploadPacsButton}
                                    onClick={() => setShowDataUpload(true)}
                                >
                                    Upload PACS
                                </button>
                            )) : null}
                        </div>

                        {/* EXPANDED NAVIGATION - Using Old AppModules Logic */}
                        <nav className={Styles.sidebarNav}>
                            {navigation?.map((menu) => {
                                const checkPermissionByRole = checkpermissionFunction(permission, menu?.modifier, user?.role_code);
                                if (checkPermissionByRole === "hide") return null;

                                return (
                                    <React.Fragment key={menu?.id}>
                                        <div
                                            className={`${Styles.AppModulesDropDownMain} ${menu?.id === selectedItem ? Styles.active : Styles.hide
                                                } ${checkPermissionByRole === "lock" ? Styles.disabled : ""}`}
                                            onClick={() => {
                                                if (checkPermissionByRole !== "lock") {
                                                    setSelectedItem(selectedItem === menu?.id ? "" : menu?.id);
                                                }
                                            }}
                                        >
                                            <div className={Styles.ModuleImageMain}>
                                                <img
                                                    src={menu?.icon}
                                                    alt={menu?.id}
                                                    className={`${Styles.iconImg} ${checkPermissionByRole === "lock" ? Styles.disabledIcon : ""
                                                        }`}
                                                />
                                            </div>
                                            <div className={Styles.ModuleNameMain}>
                                                <div className={`${Styles.ModuleName} ${checkPermissionByRole === "lock" ? Styles.disabledText : ""}`}>
                                                    {menu?.title}
                                                </div>
                                                <div className={Styles.IconContainer}>
                                                    {checkPermissionByRole === "lock" && (
                                                        <IconButton
                                                            icon={<FiLock className={`${Styles.lockIcon} f16 c-gray`} />}
                                                            content="Upgrade to get access"
                                                            customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                                            tooltipPlacement="auto"
                                                        />
                                                    )}
                                                    {checkPermissionByRole !== "lock" && (
                                                        <img
                                                            src="https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/downIcon.svg"
                                                            alt="down"
                                                            className={`${Styles.caretIcon}`}
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {menu?.children && selectedItem === menu?.id && (
                                            <div className={Styles.ModulesMenuMain}>
                                                {menu?.children?.map((child) => {
                                                    const resolvedModifier = resolveModifier(permission, child?.modifier);
                                                    const checkPermissionByRole = checkpermissionFunction(permission, resolvedModifier, user?.role_code);
                                                    if (checkPermissionByRole === "hide") return null;
                                                    const { title, link, id } = checkPermission(child);
                                                    const hasSubChildren = child?.children?.some((subChild) =>
                                                        checkpermissionFunction(permission, subChild?.modifier, user?.role_code) !==
                                                        "hide"
                                                    );

                                                    if (checkPermissionByRole === "lock") {
                                                        return (
                                                            <div
                                                                key={child.id}
                                                                id="cursor-not-allowed"
                                                                className="SubModuleName d-flex justify-content-between c-gray"
                                                            >
                                                                {title}
                                                                <IconButton
                                                                    icon={<FiLock className={`${Styles.lockIcon} mx-2 f15 c-gray`} />}
                                                                    content="Upgrade to get access"
                                                                    customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                                                    tooltipPlacement="auto"
                                                                />
                                                            </div>
                                                        )
                                                    }

                                                    return (
                                                        <div
                                                            key={id}
                                                            onMouseEnter={() => handleMouseEnter(id)}
                                                            onMouseLeave={() => handleMouseLeave(id)}
                                                        >
                                                            {hasSubChildren ? (
                                                                <OverlayTrigger
                                                                    show={activeTooltip === id}
                                                                    placement="right"
                                                                    trigger={isMobile ? [] : ["hover", "focus"]}
                                                                    onToggle={isMobile ? (next) => setActiveTooltip(next ? id : null) : undefined}
                                                                    overlay={
                                                                        <Tooltip className="Navigation" onClick={(e) => {e.stopPropagation();}}>
                                                                            {child?.children?.map((subChild) => {
                                                                                const checkPermissionByRole = checkpermissionFunction(
                                                                                    permission,
                                                                                    subChild?.modifier,
                                                                                    user?.role_code
                                                                                );
                                                                                if (checkPermissionByRole === "hide") return null;

                                                                                const { title, link } = checkPermission(subChild);
                                                                                if (checkPermissionByRole === "lock") {
                                                                                    return (
                                                                                        <div
                                                                                            key={subChild.id}
                                                                                            id="cursor-not-allowed"
                                                                                            className="SubModuleName d-flex justify-content-between c-gray"
                                                                                        >
                                                                                            {title}
                                                                                            <IconButton
                                                                                                icon={
                                                                                                    <FiLock
                                                                                                        className={`${Styles.lockIcon} mx-2 f15 c-gray`}
                                                                                                    />
                                                                                                }
                                                                                                content="Upgrade to get access"
                                                                                                customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                                                                                tooltipPlacement="auto"
                                                                                            />
                                                                                        </div>
                                                                                    );
                                                                                }
                                                                                return (
                                                                                    <Link
                                                                                        key={subChild?.id}
                                                                                        to={link === "/apdashboard" ? "/" : link}
                                                                                        prefetch="intent"
                                                                                        onClick={(e) => {
                                                                                            e.stopPropagation();
                                                                                            setActiveTooltip(null); 
                                                                                            if (link === "/apdashboard") {
                                                                                            }
                                                                                        }}
                                                                                    >
                                                                                        <div className="SubModuleName">
                                                                                            {title}
                                                                                        </div>
                                                                                    </Link>
                                                                                );
                                                                            })}
                                                                        </Tooltip>
                                                                    }
                                                                >
                                                                    <div
                                                                        className={Styles.ModulesMenuName}
                                                                        onTouchStart={(e) => handleTouchStart(id, e)}
                                                                        onClick={(e) => {
                                                                            if (isMobile) {
                                                                                e.stopPropagation();
                                                                                e.preventDefault();
                                                                            }
                                                                        }}
                                                                    >
                                                                        {title}
                                                                    </div>
                                                                </OverlayTrigger>
                                                            ) : (
                                                                <Link
                                                                    to={link === "/feedback" ? "/" : link}
                                                                    prefetch="intent"
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        setSelectedItem(menu?.id);

                                                                        if (link === "/feedback") {
                                                                        }
                                                                    }}
                                                                >
                                                                    <div className={Styles.ModulesMenuName}>
                                                                        {title}
                                                                    </div>
                                                                </Link>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </React.Fragment>
                                );
                            })}
                        </nav>

                        {/* Draggable Tasks/Inbox */}
                        <div
                            ref={panelRef}
                            className={Styles.draggablePanel}
                            style={{ height: `${panelHeight}px` }}
                        >
                            <div onMouseDown={handleMouseDown} className={Styles.dragHandle} />

                            {panelHeight > 20 && (
                                <div className={Styles.panelContent}>
                                    <div className={Styles.panelTabs}>
                                        {(checkTaskPermissionByRole === "show" && checkPerformanceGoalsPermission !== "lock") ? (
                                            <button className={`${Styles.tabButton} ${activeTab === 'tasks' ? Styles.active : Styles.inactive}`} onClick={() => setActiveTab('tasks')}>
                                                <div className={Styles.tabIconWrapper}>
                                                    <img src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/taskIcon.png" alt="Tasks" className={Styles.tabIcon} />
                                                    {incompleteTasksCount > 0 && (
                                                        <span className={Styles.tabBadge}>{incompleteTasksCount}</span>
                                                    )}
                                                </div>
                                                Tasks
                                            </button>
                                        ) : (checkTaskPermissionByRole === "lock" || checkPerformanceGoalsPermission === "lock") ? (
                                            <button className={`${Styles.tabButton} ${Styles.inactive}`} style={{ cursor: 'not-allowed' }}>
                                                <img src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/taskIcon.png" alt="Tasks" className={Styles.tabIcon} style={{ opacity: 0.5 }} />
                                                <span style={{ color: 'var(--gray)' }}>Tasks</span>
                                                <IconButton
                                                    icon={<FaLock className="ms-1 c-gray" style={{ fontSize: '12px' }} />}
                                                    content="Upgrade to get access"
                                                    customClass="cultureditbtn lockGlobalBtn p-0 bg-transparent border-0"
                                                    tooltipPlacement="top"
                                                />
                                            </button>
                                        ) : null}
                                        <button className={`${Styles.tabButton} ${activeTab === 'inbox' ? Styles.active : Styles.inactive}`} onClick={() => setActiveTab('inbox')}>
                                            <div className={Styles.tabIconWrapper}>
                                                <img src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/inboxIcon.png" alt="Inbox" className={Styles.tabIcon} />

                                                {totalInboxUnread > 0 && (
                                                    <span className={Styles.tabBadge}>{totalInboxUnread}</span>
                                                )}
                                            </div>
                                            Inbox

                                        </button>
                                    </div>
                                    <div className={Styles.tabContent}>
                                        {activeTab === 'tasks' ?
                                            (checkTaskPermissionByRole === "show" && checkPerformanceGoalsPermission !== "lock") ? (
                                                <TasksTab
                                                    tasks={Tasks}
                                                    hasMore={hasMore}
                                                    fetchTasks={() => fetchTasks(false)}
                                                    isLoading={isLoading}
                                                    noTaskError={noTaskError}
                                                    currentPage={currentPage}
                                                />
                                            ) : null
                                            : <InboxTab />}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'tasks' && checkTaskPermissionByRole === "show" && checkPerformanceGoalsPermission !== "lock" && (
                                <div className={Styles.panelFooter}>
                                    <button className={Styles.footerButton} onClick={() => navigate("/tasks")}>Check All Tasks</button>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    /* Collapsed (desktop only) */
                    <div className={Styles.collapsedSidebar}>
                        <TooltipCustom
                            content={user?.business.name || 'stretegic'}
                            icon={
                                <div className={Styles.collapsedLogo}>C</div>
                            }
                            customClass=""
                            key="CollapsedLogo-ToolTip"
                        />
                        {checkCreateNewBtnPermissionByRole === "hide" ? null : checkCreateNewBtnPermissionByRole === "lock" ? (
                            <TooltipCustom
                                content="Create New"
                                icon={
                                    <div className={`${Styles.collapsedButton} ${Styles.primary}`}>
                                        <IconButton
                                            icon={<FaLock className="c-gray" style={{ fontSize: '14px' }} />}
                                            content="Upgrade to get access"
                                            customClass="cultureditbtn lockGlobalBtn p-0 bg-transparent border-0"
                                            tooltipPlacement="top"
                                        />
                                    </div>
                                }
                                customClass=""
                                key="Create-ToolTip"
                            />
                        ) : (
                            <TooltipCustom
                                content="Create New"
                                icon={
                                    <button
                                        className={`${Styles.collapsedButton} ${Styles.primary}`}
                                        onClick={() => navigate("/create-new")}
                                        style={{
                                            backgroundColor: 'var(--primary)',
                                            border: '1px solid var(--primary)'
                                        }}
                                    >+</button>
                                }
                                customClass=""
                                key="Create-ToolTip"
                            />
                        )}
                        {checkUploadBtnPermissionByRole === "hide" ? null : checkUploadBtnPermissionByRole === "lock" ? (
                            <TooltipCustom
                                content="Upload a File"
                                icon={
                                    <div className={`${Styles.collapsedButton} ${Styles.secondary}`}>
                                        <IconButton
                                            icon={<FaLock className="c-gray" style={{ fontSize: '14px' }} />}
                                            content="Upgrade to get access"
                                            customClass="cultureditbtn lockGlobalBtn p-0 bg-transparent border-0"
                                            tooltipPlacement="top"
                                        />
                                    </div>
                                }
                                customClass=""
                                key="Upload-ToolTip"
                            />
                        ) : (
                            <TooltipCustom
                                content="Upload a File"
                                icon={
                                    <button
                                        className={`${Styles.collapsedButton} ${Styles.secondary}`}
                                        onClick={() => setShowUploadModal(!ShowUploadModal)}
                                    >↑</button>
                                }
                                customClass=""
                                key="Upload-ToolTip"
                            />
                        )}
                        {subdomain === "gds" || subdomain === "stg" || window.location.hostname === "localhost" ? (checkUploadDataButtonPermission === "hide" ? null : checkUploadDataButtonPermission === "lock" ? (
                            <TooltipCustom
                                content="Upload PACS"
                                icon={
                                    <div className={`${Styles.collapsedButton} ${Styles.secondary}`}>
                                        <IconButton
                                            icon={<FaLock className="c-gray" style={{ fontSize: '14px' }} />}
                                            content="Upgrade to get access"
                                            customClass="cultureditbtn lockGlobalBtn p-0 bg-transparent border-0"
                                            tooltipPlacement="top"
                                        />
                                    </div>
                                }
                                customClass=""
                                key="UploadPACS-ToolTip"
                            />
                        ) : (
                            <TooltipCustom
                                content="Upload PACS"
                                icon={
                                    <button
                                        className={`${Styles.collapsedButton} ${Styles.secondary}`}
                                        onClick={() => setShowDataUpload(true)}
                                    >
                                        <IoCloudUploadSharp />
                                    </button>
                                }
                                customClass=""
                                key="UploadPACS-ToolTip"
                            />
                        )) : null}

                        {/* COLLAPSED NAV ICONS */}
                        {navigation?.map((menu: any) => {
                            const checkPermissionByRole = checkpermissionFunction(permission, menu?.modifier, user?.role_code);
                            if (checkPermissionByRole === "hide") return null;

                            return (
                                <div
                                    key={menu?.id}
                                    className={Styles.HoverBoundary}
                                    onMouseEnter={(e) => {
                                        const rect = e.currentTarget.getBoundingClientRect();
                                        setHoverBoxPosition({
                                            top: rect.top,
                                            left: rect.right + 10
                                        });
                                        openMenu(menu?.id);
                                    }}
                                    onMouseLeave={() => scheduleHide(menu?.id)}
                                >
                                    <button
                                        className={`${Styles.collapsedButton} ${Styles.secondary}`}
                                        onClick={() => {
                                            if (checkPermissionByRole !== "lock") {
                                                setSelectedItem(selectedItem === menu?.id ? "" : menu?.id);
                                            }
                                        }}
                                        style={{
                                            opacity: checkPermissionByRole === "lock" ? 0.6 : 1,
                                            cursor: checkPermissionByRole === "lock" ? "not-allowed" : "pointer",
                                            backgroundColor: 'transparent',
                                            border: '1px solid transparent'
                                        }}
                                        title={menu?.title}
                                    >
                                        <img
                                            src={menu?.icon}
                                            alt={menu?.id}
                                            style={{
                                                width: '16px',
                                                height: '16px',
                                                objectFit: 'contain',
                                                filter: 'invert(0%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(0%) contrast(100%)'
                                            }}
                                        />
                                    </button>

                                    {/* Hover Box with Children (Collapsed) */}
                                    {menu?.children && selectedItem === menu?.id && (
                                        <div
                                            ref={hoverBoxRef}
                                            className={Styles.ModulesMenuMainWrapper}
                                            style={{
                                                position: 'fixed',
                                                left: `${hoverBoxPosition.left}px`,
                                                top: `${hoverBoxPosition.top}px`,
                                                zIndex: 2147483647
                                            }}
                                            onMouseEnter={() => openMenu(menu?.id)}
                                            onMouseLeave={(e) => {
                                                const relatedTarget = e.relatedTarget as HTMLElement;
                                                if (relatedTarget && hoverBoxRef.current && hoverBoxRef.current.contains(relatedTarget)) {
                                                    return;
                                                }
                                                scheduleHide(menu?.id);
                                            }}
                                        >
                                            <div className={Styles.ModuleNameMain}>
                                                <div className={Styles.ModuleName}>{menu?.title}</div>
                                            </div>

                                            {menu?.children?.map((child: any) => {
                                                const resolvedModifier = resolveModifier(permission, child?.modifier);
                                                const childPerm = checkpermissionFunction(permission, resolvedModifier, user?.role_code);
                                                if (childPerm === "hide") return null;
                                                const { title, link, id } = checkPermission(child);
                                                const hasSubChildren = child?.children?.some((subChild: any) =>
                                                    checkpermissionFunction(permission, subChild?.modifier, user?.role_code) !== "hide"
                                                );

                                                if (childPerm === "lock") {
                                                    return (
                                                        <div
                                                            key={child.id}
                                                            id="cursor-not-allowed"
                                                            className="SubModuleName d-flex justify-content-between c-gray"
                                                        >
                                                            {title}
                                                            <IconButton
                                                                icon={<FiLock className={`${Styles.lockIcon} mx-2 f15 c-gray`} />}
                                                                content="Upgrade to get access"
                                                                customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                                                tooltipPlacement="auto"
                                                            />
                                                        </div>
                                                    );
                                                }

                                                return (
                                                    <div
                                                        key={id}
                                                        onMouseEnter={() => {
                                                            // When hovering on any menu item, keep the hover box open
                                                            // but only close tooltip if this item doesn't have children
                                                            clearHideTimer();
                                                            if (!hasSubChildren) {
                                                                if (tooltipTimeout.current) {
                                                                    clearTimeout(tooltipTimeout.current);
                                                                    tooltipTimeout.current = null;
                                                                }
                                                                setActiveTooltip(null);
                                                            }
                                                        }}
                                                    >
                                                        {hasSubChildren ? (
                                                            <OverlayTrigger
                                                                show={activeTooltip === id}
                                                                placement="right"
                                                                trigger={isMobile ? [] : ["hover", "focus"]}
                                                                onToggle={isMobile ? (next) => setActiveTooltip(next ? id : null) : undefined}
                                                                overlay={
                                                                    <Tooltip
                                                                        className="Navigation mx-3"
                                                                        onMouseEnter={() => handleMouseEnterTooltip(id)}
                                                                        onMouseLeave={() => handleMouseLeaveTooltip(menu?.id)}
                                                                    >
                                                                        {child?.children?.map((subChild: any) => {
                                                                            const perm = checkpermissionFunction(
                                                                                permission,
                                                                                subChild?.modifier,
                                                                                user?.role_code
                                                                            );
                                                                            if (perm === "hide") return null;

                                                                            const { title, link } = checkPermission(subChild);
                                                                            if (perm === "lock") {
                                                                                return (
                                                                                    <div
                                                                                        key={subChild.id}
                                                                                        id="cursor-not-allowed"
                                                                                        className="SubModuleName d-flex justify-content-between c-gray"
                                                                                    >
                                                                                        {title}
                                                                                        <IconButton
                                                                                            icon={<FiLock className={`${Styles.lockIcon} mx-2 f15 c-gray`} />}
                                                                                            content="Upgrade to get access"
                                                                                            customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                                                                            tooltipPlacement="auto"
                                                                                        />
                                                                                    </div>
                                                                                );
                                                                            }
                                                                            return (
                                                                                <Link
                                                                                    key={subChild?.id}
                                                                                    to={link === "/apdashboard" ? "/" : link}
                                                                                    prefetch="intent"
                                                                                    onClick={(e) => {
                                                                                        e.stopPropagation();
                                                                                    }}
                                                                                    onMouseEnter={() => handleMouseEnterTooltip(id)}
                                                                                    onMouseLeave={() => handleMouseLeaveTooltip(menu?.id)}
                                                                                >
                                                                                    <div className="SubModuleName">
                                                                                        {title}
                                                                                    </div>
                                                                                </Link>
                                                                            );
                                                                        })}
                                                                    </Tooltip>
                                                                }
                                                            >
                                                                <div
                                                                    className={Styles.ModulesMenuName}
                                                                    onMouseEnter={() => handleMouseEnterTooltip(id)}
                                                                    onMouseLeave={() => handleMouseLeaveTooltip(menu?.id)}
                                                                    onTouchStart={(e) => handleTouchStart(id, e)}
                                                                >
                                                                    {title}
                                                                </div>
                                                            </OverlayTrigger>
                                                        ) : (
                                                            <Link
                                                                to={link === "/feedback" ? "/" : link}
                                                                prefetch="intent"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setSelectedItem(menu?.id);
                                                                }}
                                                            >
                                                                <div className={Styles.ModulesMenuName}>
                                                                    {title}
                                                                </div>
                                                            </Link>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        {/* TASKS */}
                        {(checkTaskPermissionByRole === "show" && checkPerformanceGoalsPermission !== "lock") && (
                            <div
                                className={Styles.HoverBoundary}
                                onMouseEnter={e => {
                                    const rect = e.currentTarget.getBoundingClientRect();
                                    setHoverBoxPosition({
                                        top: rect.top,
                                        left: rect.right + 10
                                    });
                                    openMenu('TASKS_DUMMY');
                                }}
                                onMouseLeave={() => scheduleHide('TASKS_DUMMY')}
                            >
                            <button
                                className={`${Styles.collapsedButton} ${Styles.secondary}`}
                                aria-label="Tasks"
                                style={{
                                    backgroundColor: 'transparent',
                                    border: '1px solid transparent',
                                    position: 'relative'
                                }}
                            >
                                <img
                                    src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/taskIcon.png"
                                    alt="Tasks"
                                    style={{
                                        width: '16px',
                                        height: '16px',
                                        objectFit: 'contain',
                                        filter: 'invert(0%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(0%) contrast(100%)'
                                    }}
                                />
                                {incompleteTasksCount > 0 && (
                                    <span className={Styles.iconBadge}>{incompleteTasksCount}</span>
                                )}
                            </button>
                            {selectedItem === 'TASKS_DUMMY' && (
                                <div
                                    ref={hoverBoxRef}
                                    className={Styles.TasksHoverBox}
                                    style={{
                                        position: 'fixed',
                                        left: `${hoverBoxPosition.left}px`,
                                        top: `${hoverBoxPosition.top}px`,
                                        zIndex: 2147483647
                                    }}
                                    onMouseEnter={() => openMenu('TASKS_DUMMY')}
                                    onMouseLeave={() => scheduleHide('TASKS_DUMMY')}
                                >
                                    <div className={Styles.TasksHoverBoxHeader}>
                                        <div className={Styles.TasksHoverBoxTitle}>Tasks</div>
                                    </div>
                                    <div className={Styles.TasksHoverBoxContent}>
                                        <TasksTab
                                            tasks={Tasks}
                                            hasMore={hasMore}
                                            fetchTasks={() => fetchTasks(false)}
                                            isLoading={isLoading}
                                            noTaskError={noTaskError}
                                            currentPage={currentPage}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                        )}

                        {/* INBOX */}
                        <div
                            className={Styles.HoverBoundary}
                            onMouseEnter={e => {
                                const rect = e.currentTarget.getBoundingClientRect();
                                setHoverBoxPosition({
                                    top: rect.top,
                                    left: rect.right + 10
                                });
                                openMenu('INBOX_DUMMY');
                            }}
                            onMouseLeave={() => scheduleHide('INBOX_DUMMY')}
                        >
                            <button
                                className={`${Styles.collapsedButton} ${Styles.secondary}`}
                                aria-label="Inbox"
                                style={{
                                    backgroundColor: 'transparent',
                                    border: '1px solid transparent',
                                    position: 'relative'
                                }}
                            >
                                <img
                                    src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/inboxIcon.png"
                                    alt="Inbox"
                                    style={{
                                        width: '16px',
                                        height: '16px',
                                        objectFit: 'contain',
                                        filter: 'invert(0%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(0%) contrast(100%)'
                                    }}
                                />
                                {totalInboxUnread > 0 && (
                                    <span className={Styles.iconBadge}>{totalInboxUnread}</span>
                                )}
                            </button>
                            {selectedItem === 'INBOX_DUMMY' && (
                                <div
                                    ref={hoverBoxRef}
                                    className={Styles.InboxHoverBox}
                                    style={{
                                        position: 'fixed',
                                        left: `${hoverBoxPosition.left}px`,
                                        top: `${hoverBoxPosition.top}px`,
                                        zIndex: 2147483647
                                    }}
                                    onMouseEnter={() => openMenu('INBOX_DUMMY')}
                                    onMouseLeave={() => scheduleHide('INBOX_DUMMY')}
                                >
                                    <div className={Styles.InboxHoverBoxHeader}>
                                        <div className={Styles.InboxHoverBoxTitle}>Inbox</div>
                                    </div>
                                    <div className={Styles.InboxHoverBoxContent}>
                                        <InboxTab />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </aside>



            {/* Upload Modals */}
            <UploadFileToSpaceModal
                show={ShowUploadModal}
                setShow={setShowUploadModal}
                varient="messagesScreenFileUploader"
            />
            <UploadFileToVendorData
                fileType="PACS"
                show={showDataUpload}
                setShow={setShowDataUpload}
                varient="messagesScreenFileUploader"
                setFileAttachments={setFileAttachments}
                clearAttachmentModal={clearAttachmentModal}
                setClearAttachmentModal={setClearAttachmentModal}
                currentFilter="All"
            />
        </>
    );
}
