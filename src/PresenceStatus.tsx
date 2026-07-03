import { useEffect, useRef, useState } from "react"
import { useSelector } from "react-redux";
import { RootState } from "./store";
import { FirebaseServiceInstance } from "src/Services/firebase.service";
import cookies from "src/utils/cookies";
import { usePresence } from "./hooks/usePresence";
import { useMessages } from "./hooks/form/useMessages";
import { Outlet } from "react-router-dom";
import { useWorkspace } from "./hooks/form/useWorkspace";
import { IWSChatDataList, IWSChatList } from "./types";
import _ from "lodash";
import { setAllWorkspaceSideBar } from "./store/apps/chat";
import { setWsChatInfoInitialFetchStatusTrue } from "./store/apps/chat";
import { useDispatch } from "react-redux";
import { useAuth } from "./hooks/useAuth";
import { getSessionToken } from "./Services/http.service";

export const PresenceStatus = () => {
  const { user: currentUser } = useAuth()
  const dropdownWorkspaces = useSelector((state: RootState) => state.Workspace.dropdownWorkspaces);
  const currentUserId = currentUser?._id;
  const currentUserBusinessId = currentUser?.businessId;
  const token = useToken();
  const { setUserPresenceStatus } = usePresence();
  const dispatch = useDispatch();
  const isTriggered = useRef({
    wsDropDownApi: false
  });
  const { getWorkspacesForDropdown } = useWorkspace();

  const { initializeDirectMessagesListner, fetchWSLatestMessagesByWsIds, setRealTimeListnerForWSMessages, loadLatestWsChatMessagesFromFirestore } = useMessages(currentUserId)
  // const { getUserAllAssociations } = useUserAssociation()

  useEffect(() => {
    if (!currentUserId || !currentUserBusinessId || !token) {
      return;
    }
    FirebaseServiceInstance.makeUserOnline(token);

    setUserPresenceStatus({
      presenceId: currentUserId + '-' + currentUserBusinessId,
      status: "online",
      lastSeen: "",
      isSubscribedToPresence: true,
    });
    initializeDirectMessagesListner()

  }, [currentUserId, currentUserBusinessId, token]);


  useEffect(() => {

    if (!currentUserId || !currentUserBusinessId || !token) {
      return;
    }

    if (!dropdownWorkspaces || !dropdownWorkspaces.length) {
      if (!isTriggered.current.wsDropDownApi) {
        isTriggered.current.wsDropDownApi = true
        getWorkspacesForDropdown();
      }
      return
    }

    const unsubscribes: Array<() => void> = [];
    let cancelled = false;

    // 1) Extract the IDs from your workspaces
    const ids = dropdownWorkspaces.map((ws) => ws._id);

    // 2) Fetch last messages for those IDs
    fetchWSLatestMessagesByWsIds(ids)
      .then((result: IWSChatList[]) => {
        const lastMessageMap = _.keyBy(result, "id");

        const combinedData: IWSChatDataList[] = dropdownWorkspaces.map((workspace) => {
          const msgItem = lastMessageMap[workspace._id]; // or undefined if not found
          return {
            _id: workspace._id,
            name: workspace.name,
            photoUri: workspace.photoUri,
            lastMessageText: msgItem?.lastSentMessage?.text || "",
            createdAt: msgItem?.lastSentMessage?.createdAt || 0,
          };
        });

        const sortedArray = _.orderBy(combinedData, ["createdAt"], ["desc"]);

        dispatch(setAllWorkspaceSideBar(sortedArray))
        return sortedArray

      }).then(async (sortedArray: IWSChatDataList[]) => {
        if (cancelled) return;

        const wsIds = sortedArray.map((elem) => elem._id)
        const prefetchLimit = 8;
        await Promise.all(
          wsIds.map(async (wsId) => {
            try {
              const fetched = await loadLatestWsChatMessagesFromFirestore(wsId, prefetchLimit);
              if (fetched > 0) {
                dispatch(setWsChatInfoInitialFetchStatusTrue(wsId));
              }
            } catch (error) {
              console.error("Error prefetching workspace chat messages:", wsId, error);
            }
          })
        );

        if (cancelled) return;

        // attach listener in selected workspace Ids
        const chunks = _.chunk(wsIds, 30);
        chunks?.forEach((items) => {
          setRealTimeListnerForWSMessages(items).then((unsubscribe) => {
            if (cancelled) {
              // effect already cleaned up — detach immediately
              unsubscribe();
            } else {
              unsubscribes.push(unsubscribe);
            }
          })
        })
      })

    return (() => {
      cancelled = true;
      unsubscribes.forEach((unsub) => unsub());
    })

  }, [dropdownWorkspaces, currentUserId, currentUserBusinessId, token])

  return <Outlet></Outlet>
}


const useToken = () => {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const handleTokenChange = () => {
      const tokenFromCookies = cookies.get("accessToken");
      const tokenFromSession = getSessionToken();
      setToken(tokenFromCookies || tokenFromSession || null);
    };

    // Initial check
    handleTokenChange();

    // Subscribe to cookie changes if your cookie library supports it
    const interval = setInterval(handleTokenChange, 1000); // Check every second

    return () => {
      clearInterval(interval);
    };
  }, []);

  return token;
};