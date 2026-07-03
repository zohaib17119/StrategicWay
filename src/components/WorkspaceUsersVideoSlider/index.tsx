import { useEffect, useRef, useState } from 'react'
import Styles from './styles.module.scss'
import { toggleUsersVideoSlider } from "src/store/apps/LayoutActions";
import { useDispatch, useSelector } from 'react-redux'
import WorkspacePeerVideo from 'src/components/WorkspacePeerVideo'
import { use100Ms } from 'src/hooks/use100Ms';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import WorkspaceShareScreenVideo from 'src/components/WorkspaceShareScreenVideo';
import { Tooltip, OverlayTrigger } from "react-bootstrap";
import { RiLogoutBoxRLine } from "react-icons/ri";
import { IoAppsSharp, IoHomeOutline } from "react-icons/io5";
import { PiUsersThree } from "react-icons/pi";
import { HiChevronUp, HiChevronDown } from 'react-icons/hi'
import { RootState, useAppSelector } from 'src/store';
import { handleRemoveWorkspaceRoom } from 'src/store/apps/workspace';
import { useAuth } from 'src/hooks/useAuth';
import { IoMdArrowBack } from 'react-icons/io';

const WorkspaceUsersVideoSlider = ({ style, peers }: { style?: any, peers: any[] }) => {
    const [params] = useSearchParams()
    const timerRef = useRef(null);
    const dispatch = useDispatch();
    const navigate = useNavigate()
    const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
    const { permission } = useAuth();
    const { LocalPeer, leaveRoom } = use100Ms()
    const { isLocalVideoEnabled, screenSharing } = use100Ms(LocalPeer)
    const { IsOpenUsersVideoSlider } = useSelector((state: any) => state.LayoutActions)
    const location = useLocation();
    const [workSpaceJoinedRoomId, setWorkSpaceJoinedRoomId] = useState(null);
    const showBackBtn = location?.pathname !== "/campaign/workspace-list";

    const [showPopup, setShowPopup] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleClick = () => {
        dispatch(toggleUsersVideoSlider());
    };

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

    useEffect(() => {
        if (screenSharing?.videoRef) {
            const duration = 1000;
            const interval = 1000;
            const steps = duration / interval;
            let currentStep = 0;

            timerRef.current = setInterval(() => {
                setProgress((prevProgress) => {
                    currentStep += 1;
                    if (currentStep < steps) {
                        return (currentStep / steps) * 100;
                    } else {
                        clearInterval(timerRef.current);
                        setShowPopup(true);
                        setTimeout(() => {
                            setShowPopup(false);
                        }, 10000);
                        return 100;
                    }
                });
            }, interval);
        }
        return () => clearInterval(timerRef.current);
    }, [screenSharing?.videoRef]);

    const TooltipOverlay = ({ id, children, title }) => (
        <OverlayTrigger overlay={<Tooltip id={id}>{title}</Tooltip>}>
            <a href="#">{children}</a>
        </OverlayTrigger>
    );
    return (
        <div className={Styles.WorkspaceBottomNavMainWrapper} style={style}>
            {/* {showPopup && screenSharing?.videoRef ? (
                <div style={{ top: "-230px", right: "10px", borderRadius: "20px" }} className='position-absolute'>
                    <WorkspaceShareScreenVideo dismissPopup={setShowPopup} progressBar={progress} miniLayout={true} displayText={true} width='360px' height='200px' key={LocalPeer.id} peer={LocalPeer} />
                </div>
            ) : null} */}
            <div className={Styles.ArrowButtonMain}>
                <button className={Styles.ArrowButton} onClick={handleClick}>{IsOpenUsersVideoSlider ? <HiChevronDown /> : <HiChevronUp />}</button>
            </div>
            <div className={`${Styles.WorkspaceMenuIconMain}`}>
                <span className='f14 graphik-medium'>
                    Workspace - {workspace?.name}
                </span>
                <div className='d-flex align-items-center mx-4'>
                    <PiUsersThree className='me-2 f20' />
                    <div className='f14 graphik-reg'>
                        {/* {workspace?.workspacesession?.participants?.length || 0} */}
                        {peers?.length || 0}
                        {workspace?.workspacesession?.participants?.length > 1 ? ' participants' : ' participant'}
                    </div>
                </div>

                <div className='dflexCenter gap-2'>
                    <TooltipOverlay title="View All" id="t-1">
                        <button onClick={() => navigate(`/workspacesfile/webcams?id=${workSpaceJoinedRoomId}`)}>
                            <IoAppsSharp className='f20' />
                        </button>
                    </TooltipOverlay>
                    {showBackBtn && (
                        <TooltipOverlay title="Back to my Workspace" id="back-tooltip">
                            <button className={Styles.actionBtn} onClick={() => navigate(`/workspacesfile/workspacefiles?id=${workSpaceJoinedRoomId}`)}>
                                <IoHomeOutline />
                            </button>
                        </TooltipOverlay>
                    )}
                    <TooltipOverlay title="Leave Workspace" id="t-2">
                        <button onClick={handleLeaveWorkspace}>
                            <RiLogoutBoxRLine className='f20' />
                        </button>
                    </TooltipOverlay>
                </div>
            </div>
            <div className={`${Styles.WorkspaceVideolist_main} ${IsOpenUsersVideoSlider ? Styles.show : ''} gap-1`}>
                <div className={`${Styles.WorkspaceVideoSlider_list} ${IsOpenUsersVideoSlider ? Styles.show : ''} gap-1 pb-3`}>
                    {/* {isLocalVideoEnabled ?
                        <div className={`${Styles.meetUserBox}`}>
                            <WorkspacePeerVideo key={LocalPeer?.id} peer={LocalPeer} />
                        </div>
                        : null} */}
                    {/* {screenSharing.videoRef ?
                        <WorkspaceShareScreenVideo bottomPeer={false} displayText={true} width='250px' height='120px' key={LocalPeer.id} peer={LocalPeer} />
                        : null} */}
                    {peers.map((peer) => {
                        return (
                            <>
                                <div className={`${Styles.meetUserBox}`}>
                                    <WorkspacePeerVideo key={peer?.id} peer={peer} />
                                    <div className={`${Styles.meetUserName}`} >{peer?.name}  </div>
                                </div>

                                <WorkspaceShareScreenVideo bottomPeer={false} displayText={true} width='250px' height='120px' key={peer?.id} peer={peer} />
                            </>
                        )
                    })}
                </div>
            </div>
        </div>

    )
}

export default WorkspaceUsersVideoSlider