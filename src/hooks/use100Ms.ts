// usePeerLogic.ts
import React, { useEffect, useRef, useState } from "react";
import {
  HMSPeer,
  useVideo,
  useHMSStore,
  selectLocalPeer,
  useAVToggle,
  useRemoteAVToggle,
  useHMSNotifications,
  HMSNotificationTypes,
  useHMSActions,
  selectPeers,
  selectIsConnectedToRoom,
  useScreenShare,
  selectPeersScreenSharing,
  selectAuxiliaryTracksByPeerID,
  selectRoomID,
  useRecordingStreaming,
  selectHLSState,
  selectPeerAudioByID,
  useDevices,
  DeviceType,
  HMSLogLevel,
  selectSpeakers,
  selectDominantSpeaker,
} from "@100mslive/react-sdk";

export function use100Ms(peer?: HMSPeer) {
  const { videoRef } = useVideo({
    trackId: peer?.videoTrack,
  });

  const LocalPeer = useHMSStore(selectLocalPeer);
  const notification = useHMSNotifications();
  const hmsActions = useHMSActions();
  const roomId = useHMSStore(selectRoomID);
  const peers = useHMSStore(selectPeers);
  const isConnected = useHMSStore(selectIsConnectedToRoom);
  const [isLoading, setIsLoading] = useState(false);
  const { isRecordingOn, isHLSRunning, isStreamingOn } =
    useRecordingStreaming();
  const hlsState = useHMSStore(selectHLSState);

  hmsActions.setLogLevel(HMSLogLevel.INFO); // nothing will be logged by our sdk

  const localAudioLevel = useHMSStore(selectPeerAudioByID(LocalPeer?.id));
  const peerAudioLevel = useHMSStore(selectPeerAudioByID(peer?.id));

  const { updateDevice } = useDevices();
  const switchDeviceWithRetry = React.useCallback(
    async (deviceType: DeviceType, deviceId: string) => {
      const trySwitch = async () => {
        await updateDevice({
          deviceId,
          deviceType,
        });
      };

      try {
        await trySwitch();
      } catch (firstError) {
        // Some browsers/sdk states drop first attempt while tracks re-negotiate.
        await new Promise((resolve) => setTimeout(resolve, 150));
        try {
          await trySwitch();
        } catch (secondError) {
          console.error("Failed to switch media device", {
            deviceType,
            deviceId,
            firstError,
            secondError,
          });
        }
      }
    },
    [updateDevice]
  );

  // Call the updateDevice function like below to update the videoInput device. Similarly for audio input and output pass corresponding deviceId and DeviceType
  const updateVideoDevice = React.useCallback(
    async (deviceId: string) => {
      await switchDeviceWithRetry(DeviceType.videoInput, deviceId);
    },
    [switchDeviceWithRetry]
  );
  const updateAudioDevice = React.useCallback(
    async (deviceId: string) => {
      await switchDeviceWithRetry(DeviceType.audioInput, deviceId);
    },
    [switchDeviceWithRetry]
  );
  const updateOutputDevice = React.useCallback(
    async (deviceId: string) => {
      await switchDeviceWithRetry(DeviceType.audioOutput, deviceId);
    },
    [switchDeviceWithRetry]
  );

  const applyWorkspaceMediaConfig = React.useCallback(async () => {
    try {
      const configString = localStorage.getItem("workspaceMediaConfig");
      if (!configString) return;
      const config = JSON.parse(configString);

      const devices = await navigator.mediaDevices.enumerateDevices();
      const microphones = devices.filter((device) => device.kind === "audioinput");
      const cameras = devices.filter((device) => device.kind === "videoinput");
      const speakers = devices.filter((device) => device.kind === "audiooutput");

      const resolveDevice = (
        saved: { deviceId?: string; name?: string } | null | undefined,
        available: MediaDeviceInfo[],
        defaultName: string
      ) => {
        const matched = available.find((device) => device.deviceId === saved?.deviceId);
        const fallback = available[0];
        const selected = matched || fallback;
        if (!selected?.deviceId) return null;
        return {
          deviceId: selected.deviceId,
          name: selected.label || saved?.name || defaultName
        };
      };

      const resolvedMic = resolveDevice(config?.mic, microphones, "Default Microphone");
      const resolvedCamera = resolveDevice(config?.camera, cameras, "Default Camera");
      const resolvedSpeaker = resolveDevice(config?.speaker, speakers, "Default Speaker");

      if (resolvedMic?.deviceId) {
        await updateAudioDevice(resolvedMic.deviceId);
      }
      if (resolvedCamera?.deviceId) {
        await updateVideoDevice(resolvedCamera.deviceId);
      }
      if (resolvedSpeaker?.deviceId) {
        await updateOutputDevice(resolvedSpeaker.deviceId);
      }

      const normalizedConfig: {
        mic?: { name: string; deviceId: string };
        camera?: { name: string; deviceId: string };
        speaker?: { name: string; deviceId: string };
      } = {};

      if (resolvedMic) normalizedConfig.mic = resolvedMic;
      if (resolvedCamera) normalizedConfig.camera = resolvedCamera;
      if (resolvedSpeaker) normalizedConfig.speaker = resolvedSpeaker;

      if (Object.keys(normalizedConfig).length) {
        localStorage.setItem("workspaceMediaConfig", JSON.stringify(normalizedConfig));
      } else {
        localStorage.removeItem("workspaceMediaConfig");
      }
    } catch (error) {
      console.error("Failed to apply saved workspace media config", error);
    }
  }, [updateAudioDevice, updateVideoDevice, updateOutputDevice]);

  const isApplyingMediaConfigRef = useRef(false);

  const toggleRecording = async () => {
    try {
      setIsLoading(true);
      if (isRecordingOn) {
        await hmsActions.stopRTMPAndRecording();
        setIsLoading(false);
      } else {
        await hmsActions.startRTMPOrRecording({
          record: true,
        });
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      console.log("error", error);
    }
  };

  // For joining call (join room)
  const joinCall = async (
    name: string,
    authToken: string,
    metaData: object = {},
    enableVideo: boolean = false
  ) => {
    setIsLoading(true);
    try {
      await hmsActions.join({
        userName: name,
        authToken: authToken,
        metaData: JSON.stringify(metaData).replaceAll(`"`, `'`),
        settings: {
          isAudioMuted: true,
          isVideoMuted: !enableVideo, // Only enable video if explicitly requested
        },
      });
      await applyWorkspaceMediaConfig();
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.log("error", error);
    }
  };
  // For ending call (end room)
  const endCall = async () => {
    const reason = "Host ended the room"; // Reason to end the room
    const lock = true; // whether to Lock room to prevent future joins
    setIsLoading(true);
    try {
      await hmsActions.endRoom(lock, reason);
    } catch (error) {
      console.log("Error: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Local audio/video actions
  const {
    isLocalAudioEnabled,
    isLocalVideoEnabled,
    toggleAudio: toggleLocalAudio,
    toggleVideo: toggleLocalVideo,
  } = useAVToggle();

  // Remote audio/video actions
  const {
    isAudioEnabled: isRemoteAudioEnabled,
    isVideoEnabled: isRemoteVideoEnabled,
    toggleAudio: toggleRemoteAudio,
    toggleVideo: toggleRemoteVideo,
  } = useRemoteAVToggle(peer?.audioTrack, peer?.videoTrack);

  // Screen share settings
  const { amIScreenSharing } = useScreenShare();

  // to get the HMSPeer object of all the peers screensharing
  const presenters = useHMSStore(selectPeersScreenSharing);

  // Toggle Screen sharing
  const setScreenShareEnabled = async (share: boolean) => {
    setIsLoading(true);
    try {
      await hmsActions.setScreenShareEnabled(share);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.log("error", error);
    }
  };

  // Screen Tracks
  const auxilaryTrack = useHMSStore(selectAuxiliaryTracksByPeerID(peer?.id));
  let screenTrack;
  screenTrack = useVideo({
    trackId:
      auxilaryTrack?.[0]?.type == "video" &&
        auxilaryTrack[0]?.source == "screen"
        ? auxilaryTrack?.[0]?.id
        : undefined,
  });

  useEffect(() => {
    if (!notification) {
      return;
    }

    switch (notification.type) {
      // For Single Track Remote Mute
      case HMSNotificationTypes.CHANGE_TRACK_STATE_REQUEST:
        const { requestedBy, track, enabled } = notification.data;
        // Unmute Request
        if (enabled) {
          // Ask for consent using dialog or any other appropriate UI
          hmsActions.setEnabledTrack(track.id, enabled);
        } else {
          // Mute Request
          // Show toast to user
        }
        break;
    }
  }, [notification]);

  // Handler to Change Peer roles
  const changePeerRole = async (
    newPeerRole: "speaker" | "host" | "listener" | "viewer" | "cohost" | "contributor",
    peerId: string,
    force: boolean = true
  ) => {
    setIsLoading(true);
    try {
      await hmsActions.changeRoleOfPeer(peerId, newPeerRole, force);
      setIsLoading(false);
      return true
    } catch (error) {
      setIsLoading(false);
      console.log("error", error);
      return false;
    }
  };

  const leaveRoom = async () => {
    await hmsActions.leave();
  };

  // handler to remove peer
  const removePeer = async (peerId: string, reason: string) => {
    setIsLoading(true);
    try {
      await hmsActions.removePeer(peerId, reason);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.log("error", error);
    }
  };

  // Live streaming functionalities start here
  const starStreaming = async () => {
    try {
      // For this to work, destinations in your template needs to be configured in dashboard
      await hmsActions.startHLSStreaming();
    } catch (err) {
      console.error("failed to start hls", err);
    }
  };

  const stopStreaming = async () => {
    try {
      // For this to work, destinations in your template needs to be configured in dashboard
      await hmsActions.stopHLSStreaming();
    } catch (err) {
      console.error("failed to stop hls", err);
    }
  };

  // Keep room devices in sync in realtime when hardware changes (plug/unplug)
  useEffect(() => {
    if (!isConnected) return;
    const mediaDevices =
      typeof navigator !== "undefined" ? navigator.mediaDevices : undefined;
    if (!mediaDevices || typeof mediaDevices.addEventListener !== "function") {
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    const applyConfigSafely = async () => {
      if (isApplyingMediaConfigRef.current) return;
      isApplyingMediaConfigRef.current = true;
      try {
        await applyWorkspaceMediaConfig();
      } finally {
        isApplyingMediaConfigRef.current = false;
      }
    };

    const handleDeviceChange = () => {
      // debounce rapid consecutive devicechange events from OS/browser
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        void applyConfigSafely();
      }, 250);
    };

    mediaDevices.addEventListener("devicechange", handleDeviceChange);
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      mediaDevices.removeEventListener("devicechange", handleDeviceChange);
    };
  }, [isConnected, applyWorkspaceMediaConfig]);


  const allSpeakers = useHMSStore(selectSpeakers);
  const dominantSpeaker = useHMSStore(selectDominantSpeaker);
  // Create a list of peer IDs for allSpeakers (may be objects, get their id)
  const allSpeakerIds = Object.keys(allSpeakers ?? {})
  // Find dominant speaker id
  const dominantSpeakerId = dominantSpeaker?.id;

  // Prepare sortedPeers for rendering order
  const sortedPeers = React.useMemo(() => {
    if (!peers || peers?.length === 0) return [];

    // Helper map for quick id lookup
    const peersById = Object.fromEntries(peers.map(p => [p.id, p]));

    const usedIds = new Set();

    let sorted = [];

    // Always put LocalPeer first if present
    if (LocalPeer && peersById[LocalPeer.id]) {
      sorted.push(peersById[LocalPeer.id]);
      usedIds.add(LocalPeer.id);
    }

    // 1. Dominant speaker, if present and in the room and not LocalPeer
    if (dominantSpeakerId && peersById[dominantSpeakerId] && dominantSpeakerId !== LocalPeer?.id) {
      sorted.push(peersById[dominantSpeakerId]);
      usedIds.add(dominantSpeakerId);
    }

    // 2. Allspeakers, skip if already added
    allSpeakerIds.forEach(id => {
      if (!usedIds.has(id) && peersById[id]) {
        sorted.push(peersById[id]);
        usedIds.add(id);
      }
    });

    // 3. Remaining peers (not already added)
    peers.forEach(peer => {
      if (!usedIds.has(peer.id)) {
        sorted.push(peer);
      }
    });

    // return sorted;

    // Remove duplicate users
    return Object.values(
      sorted?.reduce((acc, peer) => {
        if (!acc[peer?.customerUserId]) {
          acc[peer?.customerUserId] = peer;
        }
        return acc;
      }, {})
    );
  }, [peers, allSpeakerIds.join(","), dominantSpeakerId, LocalPeer]);

  return {
    videoRef,
    isLocalAudioEnabled,
    isLocalVideoEnabled,
    toggleLocalAudio,
    toggleLocalVideo,
    isRemoteAudioEnabled,
    isRemoteVideoEnabled,
    toggleRemoteAudio,
    toggleRemoteVideo,
    changePeerRole,
    LocalPeer,
    joinCall,
    endCall,
    peers: sortedPeers,
    isConnected,
    notification,
    removePeer,
    setScreenShareEnabled,
    amIScreenSharing,
    presenters,
    useVideo,
    hmsActions,
    screenSharing: {
      videoRef:
        auxilaryTrack?.[0]?.type == "video" &&
          auxilaryTrack[0]?.source == "screen" &&
          auxilaryTrack?.[0]?.id
          ? screenTrack?.videoRef
          : undefined,
      peerData: peer,
    },
    roomId,
    isRecordingOn,
    toggleRecording,
    isLoading,
    starStreaming,
    stopStreaming,
    isHLSRunning,
    isStreamingOn,
    hlsState,
    localAudioLevel,
    peerAudioLevel,
    leaveRoom,
    updateVideoDevice,
    updateAudioDevice,
    updateOutputDevice,
    applyWorkspaceMediaConfig,
    allSpeakers,
    dominantSpeaker,
    duplicatePeers: peers
  };
}
