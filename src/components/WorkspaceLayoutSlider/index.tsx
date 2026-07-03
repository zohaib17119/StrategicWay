import React, { useEffect, useState, useRef } from 'react'
import Styles from './styles.module.scss'
import { HiChevronUp, HiChevronDown } from 'react-icons/hi'
import { RiLogoutBoxRLine } from 'react-icons/ri'
import { IoAppsSharp, IoHomeOutline } from 'react-icons/io5'
import { PiUsersThree } from 'react-icons/pi'
import { Tooltip, OverlayTrigger } from 'react-bootstrap'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { RootState, useAppSelector } from 'src/store'
import { use100Ms } from 'src/hooks/use100Ms'
import UserCard from './UserCard'
import ScreenShare from './ScreenShare'
import { handleRemoveWorkspaceRoom } from 'src/store/apps/workspace';
import { useDispatch } from 'react-redux'
import { useLocation, useNavigate } from 'react-router'
import { useAuth } from 'src/hooks/useAuth'
import { IoMdArrowBack } from 'react-icons/io'


const WorkspaceLayoutSlider = ({ peers }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate()
    const location = useLocation();
    const { permission } = useAuth();
    const { leaveRoom } = use100Ms()
    const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
    const [workSpaceJoinedRoomId, setWorkSpaceJoinedRoomId] = useState(null);
    const [isExpanded, setIsExpanded] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const sliderRef = useRef(null)
    const showBackBtn = location?.pathname !== "/campaign/workspace-list";

    const toggleHeight = () => {
        setIsExpanded(!isExpanded)
    }


    const tooltipText = isExpanded ? 'Collapse Panel' : 'Expand Panel'

    const TooltipOverlay = ({ id, children, title }) => (
        <OverlayTrigger overlay={<Tooltip id={id}>{title}</Tooltip>}>
            <span>{children}</span>
        </OverlayTrigger>
    )
    const handleLeaveWorkspace = () => {
        leaveRoom()
        dispatch(handleRemoveWorkspaceRoom());
        if (location?.pathname?.includes('workspacesfile')) {
            navigate("/campaign/workspace-list");
        }
    }
    useEffect(() => {
        const storedRoom = localStorage.getItem("workspaceRoom");
        if (storedRoom) {
            try {
                const currentRoom = JSON.parse(storedRoom)?.workspaceId;
                if (currentRoom) {
                    setWorkSpaceJoinedRoomId(currentRoom);
                }
            } catch (error) {
                console.log(error, "getting error in view all");
            }
        }
    }, []);

    // Check if mobile screen
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => {
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    // Click outside to close on mobile
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isMobile && isExpanded && sliderRef.current && !sliderRef.current.contains(event.target)) {
                setIsExpanded(false);
            }
        };

        if (isMobile && isExpanded) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMobile, isExpanded]);

    return (
        <div ref={sliderRef} className={`${Styles.workspaceLayoutSlider} ${isExpanded ? Styles.expanded : Styles.collapsed}`}>
            {/* Dropdown Button */}
            <div className={Styles.dropdownButton}>
                <OverlayTrigger
                    placement="top"
                    overlay={<Tooltip id="toggle-tooltip">{tooltipText}</Tooltip>}
                >
                    <button
                        onClick={toggleHeight}
                        className={Styles.toggleBtn}
                        title={tooltipText}
                    >
                        {isExpanded ? <HiChevronDown /> : <HiChevronUp />}
                    </button>
                </OverlayTrigger>
            </div>

            {/* Header */}
            <div className={Styles.header}>
                {/* Right Side Elements - Always visible */}
                <div className={Styles.rightContent}>
                    <div className={Styles.workspaceInfo}>
                        <span className={Styles.workspaceName}>Workspace - {workspace?.name}</span>
                    </div>

                    <div className={Styles.participantsInfo}>
                        <PiUsersThree className={Styles.participantsIcon} />
                        <span className={Styles.participantsText}>
                            {peers?.length || 0}
                            {workspace?.workspacesession?.participants?.length > 1 ? ' participants' : ' participant'}
                        </span>
                    </div>

                    <div className={Styles.actionButtons}>
                        <TooltipOverlay title="View All" id="apps-tooltip">
                            <button className={Styles.actionBtn} onClick={() => navigate(`/workspacesfile/webcams?id=${workSpaceJoinedRoomId}`)}>
                                <IoAppsSharp />
                            </button>
                        </TooltipOverlay>
                        {showBackBtn && (
                        <TooltipOverlay title="Back to my Workspace" id="back-tooltip">
                                <button className={Styles.actionBtn} onClick={() => navigate(`/workspacesfile/workspacefiles?id=${workSpaceJoinedRoomId}`)}>
                                    <IoHomeOutline />
                                </button>
                            </TooltipOverlay>
                        )}
                        <TooltipOverlay title="Leave Workspace" id="logout-tooltip">
                            <button className={Styles.actionBtn} onClick={handleLeaveWorkspace}>
                                <RiLogoutBoxRLine />
                            </button>
                        </TooltipOverlay>
                    </div>
                </div>
            </div>

            {/* Content - Only show when expanded */}
            {isExpanded && (
                <div className={Styles.content}>
                    <div className={Styles.contentArea}>
                        <Swiper
                            modules={[]}
                            spaceBetween={15}
                            slidesPerView={6}
                            breakpoints={{
                                320: {
                                    slidesPerView: 2,
                                    spaceBetween: 10
                                },
                                360: {
                                    slidesPerView: 2,
                                    spaceBetween: 12
                                },
                                400: {
                                    slidesPerView: 2,
                                    spaceBetween: 12
                                },
                                480: {
                                    slidesPerView: 2,
                                    spaceBetween: 14
                                },
                                576: {
                                    slidesPerView: 3,
                                    spaceBetween: 10
                                },
                                600: {
                                    slidesPerView: 3,
                                    spaceBetween: 12
                                },
                                768: {
                                    slidesPerView: 4,
                                    spaceBetween: 12
                                },
                                800: {
                                    slidesPerView: 4,
                                    spaceBetween: 14
                                },
                                900: {
                                    slidesPerView: 4,
                                    spaceBetween: 15
                                },
                                992: {
                                    slidesPerView: 5,
                                    spaceBetween: 15
                                },
                                1024: {
                                    slidesPerView: 5,
                                    spaceBetween: 16
                                },
                                1200: {
                                    slidesPerView: 6,
                                    spaceBetween: 12
                                },
                                1400: {
                                    slidesPerView: 6,
                                    spaceBetween: 14
                                }
                            }}
                            className={Styles.swiperContainer}
                        >
                            {peers.map((peer, index) => {
                                return (
                                    <>
                                        <SwiperSlide key={`camera-${index}`} className={Styles.swiperSlide}>
                                            <div className={Styles.slideBox}>
                                                <UserCard peer={peer} />
                                            </div>
                                        </SwiperSlide>
                                    </>
                                )
                            })}
                        </Swiper>
                    </div>
                </div>
            )}
        </div >
    )
}

export default WorkspaceLayoutSlider