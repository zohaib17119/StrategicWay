export const scrollToBottom = (chatRef) => {
  if (chatRef.current) {
    const lastMessage = chatRef.current.lastChild;
    chatRef.current.scrollTop = chatRef.current.scrollHeight;
    if (lastMessage) {
      lastMessage.scrollIntoView({ behavior: "smooth" });
    }
  }
};
export const getWorkspaceSortedMembers = async (
  inboxUsers,
  workspaceInfo,
  getUserById
) => {
  const currentPresentUsers = [...inboxUsers];
  const currentWorkspaceDetail = { ...workspaceInfo };
  let result = await currentWorkspaceDetail?.membersId?.map(
    async (memberId, index) => {
      const findUserInLocal = inboxUsers?.filter(
        (user) => user?._id == memberId
      );
      if (findUserInLocal?.length == 0) {
        let userDetails = await getUserById(memberId, true);
        currentWorkspaceDetail["membersId"][index] = userDetails;
        currentPresentUsers?.push(userDetails);
      } else {
        currentWorkspaceDetail["membersId"][index] = findUserInLocal[0];
      }
    }
  );
  await Promise.all(result);
  return { currentWorkspaceDetail, currentPresentUsers };
};
export const getSubspaceSortedMembers = async (
  getSpaceDetail,
  params,
  inboxUsers,
  getUserById,
  user
) => {
  const subspaceInfo = await getSpaceDetail(params?.id, "subspace");
  if (subspaceInfo?.length > 0) {
    const cloneSubSpaceInfo = subspaceInfo[0];
    const currentPresentUsers = [...inboxUsers];
    const isUserIsGroupAdmin =
      cloneSubSpaceInfo?.admins?.filter((memberId) => memberId == user?._id)
        ?.length > 0
        ? true
        : false;
    let result = await cloneSubSpaceInfo?.membersId?.map(
      async (memberId, index) => {
        const findUserInLocal = inboxUsers?.filter(
          (user) => user?._id == memberId
        );
        if (findUserInLocal?.length == 0) {
          let userDetails = await getUserById(memberId, true);
          cloneSubSpaceInfo["membersId"][index] = userDetails;
          currentPresentUsers?.push(userDetails);
        } else {
          cloneSubSpaceInfo["membersId"][index] = findUserInLocal[0];
        }
      }
    );
    await Promise.all(result);
    return { cloneSubSpaceInfo, isUserIsGroupAdmin, currentPresentUsers };
  } else {
    return {
      cloneSubSpaceInfo: null,
      isUserIsGroupAdmin: false,
      currentPresentUsers: [],
    };
  }
};
export const getWorkspaceRemainingUsersWithId = async (
  getWorkspaceGroupMembersInfoById,
  location,
  cloneSubSpaceInfo
) => {
  const workspaceMembers = await getWorkspaceGroupMembersInfoById(
    location?.state?.workspaceId
  );
  let subspaceMembers = [],
    currentPresentMembers = [];
  if (workspaceMembers?.users?.length > 0) {
    let result = await workspaceMembers?.users?.map((subspace, index) => {
      let checkIsMemberPresentInCurrentParticipants =
        cloneSubSpaceInfo?.membersId?.filter(
          (participant) => participant?._id == subspace?._id
        );
      if (checkIsMemberPresentInCurrentParticipants?.length == 0) {
        subspaceMembers.push(subspace);
      } else {
        currentPresentMembers.push(
          checkIsMemberPresentInCurrentParticipants[0]?._id
        );
      }
    });
    await Promise.all(result);
    return { subspaceMembers, currentPresentMembers };
  } else {
    return { subspaceMembers, currentPresentMembers };
  }
};
export const createQueryForChatList = (
  collection,
  fireStore,
  query,
  where,
  orderBy,
  limit,
  lastDocument,
  startAfter,
  userId,
  chatType
) => {
  const collectionRef = collection(fireStore, "chat");
  let queries = query(
    collectionRef,
    where("membersId", "array-contains", userId),
    where("type", "==", chatType),
    orderBy("updatedAt", "desc"),
    limit(10)
  );
  if (lastDocument) {
    queries = query(
      collectionRef,
      where("membersId", "array-contains", userId),
      where("type", "==", chatType ? chatType : "direct"),
      orderBy("updatedAt", "desc"),
      startAfter(lastDocument),
      limit(10)
    );
  }
  return queries;
};
export const createQueryForMessages = (
  collection,
  fireStore,
  collectionReference,
  query,
  where,
  whereLookUp,
  whereLookUpValue,
  orderBy,
  limit,
  lastDocument,
  startAfter
) => {
  const collectionRef = collection(fireStore, collectionReference);
  let queries = query(
    collectionRef,
    where(whereLookUp, "==", whereLookUpValue),
    orderBy("createdAt", "desc"),
    limit(10)
  );
  if (lastDocument) {
    queries = query(
      collectionRef,
      where(whereLookUp, "==", whereLookUpValue),
      orderBy("createdAt", "desc"),
      startAfter(lastDocument),
      limit(10)
    );
  }
  return queries;
};