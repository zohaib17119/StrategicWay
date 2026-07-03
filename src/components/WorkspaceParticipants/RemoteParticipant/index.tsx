import  { useEffect, useRef, useState } from 'react'
import { HiOutlineMicrophone } from 'react-icons/hi'
import globalStyles from 'src/global.module.scss'
import Styles from '../styles.module.scss'
import { FiVolume2, FiVolumeX } from 'react-icons/fi'
import { use100Ms } from 'src/hooks/use100Ms'
import { handleWorkpaceVideoSharing, handleWorkpaceScreenSharing, handleScreenSharingUser, handleScreenSharingRef } from 'src/store/apps/workspace'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from 'src/store'
import { HMSPeer } from '@100mslive/react-sdk'
import { BsMicMuteFill } from "react-icons/bs";
import RenderAvatar from 'src/components/common/RenderAvatar'
import { modifyRoleNames } from 'src/business/Workspace'

const RemoteParticpant = ({ peer, peerIndex, changeMemberRole = null }: { peer: HMSPeer, peerIndex: number, changeMemberRole: (newRole: string, memberId: string) => void }) => {
    const dispatch = useDispatch()
    const screenSharingUser = useSelector((state: RootState) => state.Workspace.screenSharingUser)
    const [SelectedUser, setSelectedUser] = useState(null);
    const ref = useRef(null);
    const [hovered, setHovered] = useState(false);

    const {
        LocalPeer,
        isRemoteAudioEnabled,
        isRemoteVideoEnabled,
        toggleRemoteAudio,
        toggleRemoteVideo,
        changePeerRole,
        removePeer,
        toggleRecording,
        peerAudioLevel,
        screenSharing
    } = use100Ms(peer)

    const handleChangeRole = async (role: "speaker" | "contributor" | "host" | "listener" | "viewer" | "cohost", peer: HMSPeer) => {
        let userId = JSON.parse(peer?.metadata?.replaceAll(`'`, `"`))?.userId
        let newRole = modifyRoleNames(role)
        if (newRole === 'listeners') {
            toggleRemoteAudio();
        }

        const success = await changePeerRole(role, peer.id);
        if (success && changeMemberRole) {
            changeMemberRole(newRole, userId);
        }
    }

    useEffect(() => {
        dispatch(handleWorkpaceVideoSharing(isRemoteVideoEnabled))
    }, [isRemoteVideoEnabled])

    useEffect(() => {
        dispatch(handleWorkpaceScreenSharing(screenSharing.videoRef ? true : false))
        dispatch(handleScreenSharingUser(screenSharing?.videoRef ? peer : null))
        // Only set ref when this peer is sharing; only clear when this peer was the sharer and stopped (prevents other peers from clearing and causing fullscreen flicker)
        if (screenSharing?.videoRef) {
            dispatch(handleScreenSharingRef(screenSharing.videoRef))
        } else {
            const sharingUser = screenSharingUser as { id?: string } | null
            if (sharingUser != null && typeof sharingUser.id === 'string' && sharingUser.id === peer?.id) {
                dispatch(handleScreenSharingRef(null))
            }
        }
    }, [screenSharing.videoRef, screenSharingUser, peer?.id])

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
                setSelectedUser(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    return (
        <div ref={ref} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
            key={peer.id} className={`cursor-pointer ${Styles.workspaceUserMain} ${!isRemoteAudioEnabled ? Styles.workspaceMutedUser : ""} ${peerAudioLevel > 30 ? Styles.workspaceSpeakingUser : ''}`}>
            <div onClick={() => { SelectedUser === peer.id ? setSelectedUser(null) : setSelectedUser(peer.id) }}>
                <div className={`${Styles.userAvatarMain}  dflexCenter text-center`}>
                      {peer?.metadata?.length && JSON.parse(peer?.metadata?.replaceAll(`'`, `"`))?.profilePicUrl ?
                        <img fetchPriority="high" decoding="async"loading="lazy" src={JSON.parse(peer?.metadata?.replaceAll(`'`, `"`))?.profilePicUrl} alt="user" />
                        :
                        <RenderAvatar
                            name={`${peer?.name}`}
                            varaint="round"
                            size="x-small-2"
                            customClass="avatar-cover"
                        />
                    }
                    {
                        peerAudioLevel > 30 ?
                            <span className={Styles.microphoneIcon}>
                                <HiOutlineMicrophone />
                            </span>
                            : ""
                    }
                    {
                        (
                            !isRemoteAudioEnabled ? (<span className={Styles.muted_microphoneIcon}>
                                <BsMicMuteFill />
                            </span>) : ""
                        )
                    }
                </div>
            </div>
            <div className={`${globalStyles.cardboxshadowqa} ${Styles.otherUserControlsDropdown}
     ${SelectedUser === peer.id && (LocalPeer.roleName === "host" || LocalPeer.roleName === "cohost") ? Styles.show : ''} `}>
                <ul>
                    {
                        <>
                            <li className="c-primary">
                                {peer?.name}{" "}
                            </li>
                        </>
                    }
                </ul>
                {(
                    // Host can mute anyone except host & listeners
                    (LocalPeer.roleName === "host" && peer.roleName !== "host" && peer.roleName !== "listener")

                    ||

                    // Cohost can mute non-host, non-cohost, non-listener
                    (LocalPeer.roleName === "cohost" &&
                        peer.roleName !== "host" &&
                        peer.roleName !== "cohost" &&
                        peer.roleName !== "listener")
                ) ? (
                    <div>
                        <p className='graphik-reg-i'>User Volume</p>
                        <div className='dflexCenter gap-2 my-1'>
                            <span
                                className={`${Styles.volumeIcon} ${!isRemoteAudioEnabled ? Styles.volumeCloseIcon : Styles.volumeOnIcon
                                    } dflexCenter`}
                                onClick={toggleRemoteAudio}
                            >
                                {!isRemoteAudioEnabled ? <FiVolumeX /> : <FiVolume2 />}
                            </span>
                            <input
                                className={`${!isRemoteAudioEnabled ? Styles.volumeCloseInput : Styles.volumeOnInput} cursor-pointer`}
                                type="range"
                                min="0"
                                max="1"
                                step="0.1"
                            />
                        </div>
                    </div>
                ) : null}
                {/* <ul>
                    {(LocalPeer.roleName === "host") && (peer.roleName !== 'host' && peer.roleName !== "cohost") && <li onClick={() => handleChangeRole("cohost", peer)}>Change to Host</li>}
                    {(LocalPeer.roleName === "host" || LocalPeer.roleName === "cohost") && (peer.roleName !== 'host' && peer.roleName !== "cohost") && <li onClick={() => handleChangeRole("contributor", peer)}> {peer.roleName !== "contributor" && "Change to Contributor"} </li>}
                    {(LocalPeer.roleName === "host" || LocalPeer.roleName === "cohost") && (peer.roleName !== 'host') && peer.roleName !== "cohost" && (peer.roleName !== "contributor") && <li onClick={() => handleChangeRole(peer.roleName === "speaker" ? "listener" : "speaker", peer)}>Change to {peer.roleName === "speaker" ? "Listener" : "Speaker"} </li>}
                    {(LocalPeer.roleName === "host" || LocalPeer.roleName === "cohost") && (peer.roleName !== 'host') && (peer.roleName === "contributor") && <li onClick={() => handleChangeRole(peer.roleName === "contributor" ? "listener" : "speaker", peer)}>Change to {peer.roleName === "contributor" ? "Listener" : "Speaker"} </li>}
                    {(LocalPeer.roleName === "host" || LocalPeer.roleName === "cohost") && peer.roleName !== "host" && !(LocalPeer.roleName === "cohost" && peer.roleName === "cohost") && ( <li onClick={() => removePeer(peer.id, "You have been removed from the workspace by the admin")}>Remove from workspace</li>)}
                </ul> */}
                <ul>
                    {/* Host can promote anyone who is not host to cohost */}
                    {LocalPeer.roleName === "host" && peer.roleName !== "host" && peer.roleName !== "cohost" && (
                        <li onClick={() => handleChangeRole("cohost", peer)}>
                            Change to Host
                        </li>
                    )}

                    {/* Host OR Cohost can change contributor↔speaker/listener, but NOT change cohost unless host */}
                    {(LocalPeer.roleName === "host" ||
                        (LocalPeer.roleName === "cohost" && peer.roleName !== "cohost")) &&
                        peer.roleName !== "host" && (
                            <>
                                {peer.roleName !== "contributor" && (
                                    <li onClick={() => handleChangeRole("contributor", peer)}>
                                        Change to Contributor
                                    </li>
                                )}

                                <li
                                    onClick={() =>
                                        handleChangeRole(
                                            peer.roleName === "speaker" ? "listener" : "speaker",
                                            peer
                                        )
                                    }
                                >
                                    Change to {peer.roleName === "speaker" ? "Listener" : "Speaker"}
                                </li>
                            </>
                        )}

                    {/* Remove from workspace (Host can remove anyone except Host; Cohost cannot remove Cohost) */}
                    {(LocalPeer.roleName === "host" ||
                        (LocalPeer.roleName === "cohost" && peer.roleName !== "cohost")) &&
                        peer.roleName !== "host" && (
                            <li
                                onClick={() =>
                                    removePeer(
                                        peer.id,
                                        "You have been removed from the workspace by the admin"
                                    )
                                }
                            >
                                Remove from workspace
                            </li>
                        )}
                </ul>

            </div>

            {hovered && (
                <span className={`${Styles.UserNameOnTooltip}`}>
                    {peer?.name}
                </span>
            )}
        </div>
    )
}

export default RemoteParticpant