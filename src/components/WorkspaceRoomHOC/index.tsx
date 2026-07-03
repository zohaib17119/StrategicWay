import { useEffect } from 'react'
import { toast } from "react-toastify"
import { Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useWorkspace } from 'src/hooks/form/useWorkspace'
import { use100Ms } from 'src/hooks/use100Ms'
import { HMSNotificationTypes } from "@100mslive/react-sdk"
import { IUser } from 'src/types/auth'
import { RootState, useAppDispatch, useAppSelector } from 'src/store'
import { handleRemoveWorkspaceRoom } from 'src/store/apps/workspace'
import { useAuth } from 'src/hooks/useAuth'
import WorkSpaceCustomToast from 'src/components/WorkSpaceCustomToast'

const WorkSpaceRoomHOC = () => {

    const navigate = useNavigate()
    const location = useLocation();
    const dispatch = useAppDispatch();
    const { joinRoom, getWorkspaceById } = useWorkspace();
    
    const workspace = useAppSelector((state : RootState) => state.Workspace.workspace);
    const workspaceRoomToken = useAppSelector((state : RootState) => state.Workspace.workspaceRoomToken);
    const workspaceStorageRoomId = useAppSelector((state : RootState) => state.Workspace.workspaceStorageRoomId);

    const [param] = useSearchParams()
    const urlWorkspaceId = param.get("id") || param.get("workspace_id");
    const workspaceId = urlWorkspaceId || workspaceStorageRoomId || null
    const { user } = useAuth();

    const { joinCall, isConnected, leaveRoom, notification, LocalPeer } = use100Ms();
    
    const getUserWorkspaceRole = (user: IUser) => {
        if (user?._id === workspace?.host) return 'host'

        const participant = workspace.workspacesession.participants.find(elem => elem._id === user._id)
        //for bennet thresher only
        if (user.business.domain === "btcpa.stretegic.app" && (user.role_code === "SALES_&_MARKETING_TEAM" || user.role_code === "ADMIN")) {
            if (!participant?.participantType) {
                return "cohost"
            } else {
                return participant.participantType
            }
        }
        //normal flow
        if (!participant?.participantType) {
            toast.error("Member not invited")
            navigate("/campaign/workspace-list")
            return null
        } else {
            return participant.participantType
        }


    }

    const join100msRoom = async () => {
        // Only join with video disabled by default to prevent camera permission request
        await joinCall(user?.firstName + " " + user?.lastName, workspaceRoomToken, { profilePicUrl: user.profilePicUrl, userId: user._id }, false)
    }
    //second to run 
    useEffect(() => {
        if (!location?.pathname.startsWith("/workspacesfile") && !workspaceStorageRoomId) return //if token is not present in localstorage and workspace section is not open ( route wise )
        if (!workspace?._id) return
        let role = getUserWorkspaceRole(user)
        if (!role) return
        // this API is for getting token.
        joinRoom({ roomId: workspace.hmsroomId, role: role })
    }, [workspace?._id])
    //third to run
    useEffect(() => {
        if (!workspaceRoomToken || isConnected) return
        join100msRoom()
    }, [workspaceRoomToken])

    // Single place for all workspace notification toasts — runs once per notification (no peers in deps)
    useEffect(() => {
        if (!notification) return;

        const parseMetadata = (raw: string | undefined) => {
            if (!raw) return {};
            try {
                return JSON.parse(raw.replaceAll?.("'", '"') ?? raw) || {};
            } catch {
                return {};
            }
        };

        switch (notification.type) {
            case HMSNotificationTypes.REMOVED_FROM_ROOM: {
                const isWorkspaceRoute = location?.pathname.startsWith("/workspacesfile") || location?.pathname.startsWith("/matchupfile");
                toast.error(notification?.data?.reason || "You were removed from this workspace.");
                if (isConnected) leaveRoom();
                dispatch(handleRemoveWorkspaceRoom());
                if (isWorkspaceRoute) navigate('/campaign/workspace-list');
                break;
            }
            case HMSNotificationTypes.PEER_JOINED: {
                const meta = parseMetadata(notification?.data?.metadata);
                toast.info(
                    <WorkSpaceCustomToast
                        image={meta?.profilePicUrl}
                        name={notification?.data?.name}
                        message="Joined the room"
                        onClose={() => toast.dismiss()}
                    />,
                    { position: "bottom-right", autoClose: 4000, icon: false }
                );
                break;
            }
            case HMSNotificationTypes.PEER_LEFT: {
                const meta = parseMetadata(notification?.data?.metadata);
                toast.error(
                    <WorkSpaceCustomToast
                        image={meta?.profilePicUrl}
                        name={notification?.data?.name}
                        message="Left the room"
                        onClose={() => toast.dismiss()}
                    />,
                    { position: "bottom-right", autoClose: 4000, icon: false }
                );
                break;
            }
            case HMSNotificationTypes.CHANGE_TRACK_STATE_REQUEST: {
                const { requestedBy, track, enabled } = notification.data || {};
                if (!requestedBy || !track || requestedBy.id === LocalPeer?.id) break;
                const meta = parseMetadata(requestedBy?.metadata);
                const image = meta?.profilePicUrl;
                const fname = requestedBy?.name || "Someone";
                if (enabled) {
                    toast.error(
                        <WorkSpaceCustomToast image={image} name={fname} message="Unmuted you" onClose={() => toast.dismiss()} />,
                        { position: "bottom-right", autoClose: 4000, icon: false }
                    );
                } else {
                    toast.info(
                        <WorkSpaceCustomToast image={image} name={fname} message="Muted you" onClose={() => toast.dismiss()} />,
                        { position: "bottom-right", autoClose: 4000, icon: false }
                    );
                }
                break;
            }
            default:
                break;
        }
    }, [notification])

    //first to run 
    // Use explicit dependencies to ensure it triggers when workspaceStorageRoomId changes after redirect
    // This is important for Microsoft login redirect scenario where workspaceStorageRoomId is restored from localStorage
    useEffect(() => {
        const currentWorkspaceId = urlWorkspaceId || workspaceStorageRoomId || null;
        if (!currentWorkspaceId || currentWorkspaceId === "null") {
            // If no workspace and we're on `/workspacesfile`, redirect to workspace list
            if (location?.pathname.startsWith("/workspacesfile")) {
                navigate('/campaign/workspace-list');
            }
            return; // Stop here — no valid workspace available
        }
        getWorkspaceById(currentWorkspaceId)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [urlWorkspaceId, workspaceStorageRoomId])

    // Check if workspace is deleted whenever workspace changes
    useEffect(() => {
        if(!workspace || !location?.pathname.startsWith("/workspacesfile")) return;
        if (workspace?.isDeleted) {
            toast.error("Workspace not found. It may have been deleted, moved, or you no longer have access.");
            dispatch(handleRemoveWorkspaceRoom());
            if(isConnected) leaveRoom();
            navigate('/campaign/workspace-list');
        }
    }, [workspace?.isDeleted]);

    return <Outlet />
}

export default WorkSpaceRoomHOC
