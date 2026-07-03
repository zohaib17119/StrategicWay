import { HMSPeer } from "@100mslive/react-sdk";
import { useConfiguration } from "src/hooks/useConfiguration";

export const handleFavouriteFiles = (workspaceFolders) => {
  let favFiles = [];
  workspaceFolders.forEach((folder) => {
    if (folder?.files?.length) {
      folder.files.forEach((file) => {
        if (!file?.fav) return;
        favFiles.push(file);
      });
    }
  });

  return favFiles;
};

export const handleParticipants = (
  arrangedPeers: any[],
  peerId: string,
  peers: HMSPeer[],
  isPinned: boolean
) => {
  let allPeers = [...arrangedPeers];
  let peer = peers.find((peer) => peer.id === peerId);
  let allPeerRole = allPeers.find(
    (element) =>
      element.rolename.toLowerCase() === peer.roleName.toLowerCase() + "s"
  );

  let nestedPeerIndex = allPeerRole.participants.findIndex(
    (el: any) => el.id === peerId
  );

  if (nestedPeerIndex !== -1 && isPinned) {
    const updatedNestedPeer = {
      ...allPeerRole.participants[nestedPeerIndex],
      isPinned: true,
    };
    allPeerRole.participants[nestedPeerIndex] = updatedNestedPeer;
  } else {
    // Remove isPinned property if not pinned
    delete allPeerRole.participants[nestedPeerIndex].isPinned;
  }

  let pinnedObjExist = allPeers.find((el) => el.rolename === "Pinned");

  if (!pinnedObjExist && isPinned) {
    // If "Pinned" role doesn't exist, create it
    allPeers.unshift({
      rolename: "Pinned",
      participants: [{ ...peer, isPinned: true }],
    });
  } else {
    if (pinnedObjExist) {
      let pinnedIndex = pinnedObjExist.participants.findIndex(
        (el: any) => el.id === peerId
      );

      if (pinnedIndex !== -1) {
        // Remove the participant from "Pinned" if it exists
        pinnedObjExist.participants.splice(pinnedIndex, 1);

        // Check if "Pinned" has no participants and remove it if needed
        if (pinnedObjExist.participants.length === 0) {
          allPeers = allPeers.filter((el) => el.rolename !== "Pinned");
        }
      }

      if (isPinned) {
        // Add to "Pinned" only if it should be pinned
        pinnedObjExist.participants.push({ ...peer, isPinned: true });
      }
    }
  }

  return allPeers;
};

export const arrangePeerAccordingToRole = (peers: HMSPeer[]) => {
  return Object.values(
    peers.reduce((result, peer) => {
      // Check if there is an object for the current role, if not create one
      if (!result[peer.roleName]) {
        const plurarName = peer.roleName + "s";
        result[peer.roleName] = {
          rolename: plurarName.charAt(0).toUpperCase() + plurarName.slice(1),
          participants: [],
        };
      }

      // Push the current peer to the participants array for the corresponding role
      result[peer.roleName].participants.push(peer);

      return result;
    }, {})
  );
};

export const handleSelectCanvasByTeam = (selectedSportsModule, canvasType) => {
  if (selectedSportsModule === "washington-wizards") {
    const { meta } = useConfiguration("workspace.sports.wizard");
    if (canvasType == "half-court") {
      const canvasImageUri = meta.halfCourt;
      return canvasImageUri;
    }
    if (canvasType == "full-court") {
      const canvasImageUri = meta.fullCourt;
      return canvasImageUri;
    }
  }
  if (selectedSportsModule === "atlanta-hawks") {
    const { meta } = useConfiguration("workspace.sports.hawks");
    if (canvasType == "half-court") {
      const canvasImageUri = meta.halfCourt;
      return canvasImageUri;
    }
    if (canvasType == "full-court") {
      const canvasImageUri = meta.fullCourt;
      return canvasImageUri;
    }
  }
  if (selectedSportsModule === "minnesota-timberwolves") {
    const { meta } = useConfiguration("workspace.sports.timberwolves");
    if (canvasType == "half-court") {
      const canvasImageUri = meta.halfCourt;
      return canvasImageUri;
    }
    if (canvasType == "full-court") {
      const canvasImageUri = meta.fullCourt;
      return canvasImageUri;
    }
  }
   if (selectedSportsModule === "philadelphia-phillies") {
    const { meta } = useConfiguration("workspace.sports.philadelphia.phillies");
    if (canvasType == "half-court") {
      const canvasImageUri = meta.halfCourt;
      return canvasImageUri;
    }
    if (canvasType == "full-court") {
      const canvasImageUri = meta.fullCourt;
      return canvasImageUri;
    }
  }
  if (selectedSportsModule === "la-clippers") {
    const { meta } = useConfiguration("workspace.sports.clippers");
    if (canvasType == "half-court") {
      const canvasImageUri = meta.halfCourt;
      return canvasImageUri;
    }
    if (canvasType == "full-court") {
      const canvasImageUri = meta.fullCourt;
      return canvasImageUri;
    }
  } else {
    return null;
  }
};

export const modifyRoleNames = (text: string) => {
  if (text === "speaker" || text === "listener") {
    return text + "s";
  }
  if (text === "cohost") {
    return "coHosts";
  }
  if (text === "contributor") {
    return "contributors";
  }
};
