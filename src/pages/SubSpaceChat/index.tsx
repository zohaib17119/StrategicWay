import React, { lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import _ from 'lodash';
import EmojiPicker from 'emoji-picker-react';
const ConfirmationModal = lazy(
  () => import('src/components/Modals/ConfirmationModal')
);
import AddMemberSubspaceModal from 'src/components/AddMemberSubspaceModal';
import Heading from 'src/components/common/Heading';
import InboxInfo from './components/InboxInfo';
import SubSpaceMessagesContentView from "./components/SubSpaceMessagesContentView";
import { RootState, useAppSelector } from 'src/store';
import { useInboxChat } from 'src/hooks/form/useInboxChat';
import { useWorkspace } from 'src/hooks/form/useWorkspace';
import { useProfile } from 'src/hooks/form/useProfile';
import {
  scrollToBottom,
  getWorkspaceSortedMembers,
  getSubspaceSortedMembers,
  getWorkspaceRemainingUsersWithId,
} from 'src/business/Chat';
import global from 'src/global.module.scss';
import Styles from './styles.module.scss';
import { InputBox } from './components/inputBox';
import {
  ISubSpaceChatList,
  ISubSpaceMessage,
  IWSChatReplyMessageReference,
} from 'src/types/chat';
import { useMessages } from 'src/hooks/form/useMessages';
import { FirebaseServiceInstance } from 'src/Services/firebase.service';
import {
  IWSChatInfo,
} from 'src/types/workspace';
import { fetchWsChatDataByWSId } from 'src/Services/workspace.service';
import { ISubspaceParticipant } from 'src/types/inboxChat';
import { useAuth } from 'src/hooks/useAuth';
import EditMessageModal from 'src/pages/WSChat/components/WSChatMessage/EditMessageModal';

const Message = () => {
  const initialState = {
    title: 'Task Name',
    participantIds: [],
    assigneeId: null,
    description: 'Enter Task Description',
    dueDate: new Date(),
    percentage: 0,
    percentageDescription: '',
  };
  const {
    getWorkspaceGroupMembersInfoById,
    getSpaceDetail,
    removeMemberFromSubspace,
    deleteSubSpace,
    messageDeleteHandler,
    SPMsgSendHandler,
  } = useInboxChat();

  const { inboxUsers } = useAppSelector((state) => state.inboxChat);
  const [wsData, setWsData] = useState<IWSChatInfo | null>(null);

  const location = useLocation();
  const params = useParams();

  const subspaceId = params?.subspaceId;
  const workspaceId = params?.workspaceId;
  const [subSpaceInfo, setSubSpaceInfo] = useState<ISubSpaceChatList>(null);
  const [subspaceMembers, setSubspaceMembers] = useState<
    ISubspaceParticipant[]
  >([]);

  const [searcMemeber, setSearcMemeber] = useState('');

  const navigate = useNavigate();
  const { getUserById } = useProfile(null);
  const { user } = useAuth();



  const {
    collection,
    firestore,
    onSnapshot,
    where,
    orderBy,
    query,
    limit,
    getDocs,
    startAfter,
  } = FirebaseServiceInstance;
  const {
    getWorkspacesForDropdown,
    getWorkspaceById,
  } = useWorkspace();

  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);

  const chatRef = useRef(null);
  let messageInputRef = useRef(null);
  const inputContainer = useRef(null);
  const toUserId: string = location?.state?.to || '';
  const { user: CurrentUser } = useAuth()

  let unsubscribe: any;
  const [unReadMessageCount, setUnReadMessageCount] = useState(
    location?.state?.unReadMessageCount || 0
  );
  const [isChatExist, setIsChatExist] = useState(false);
  const [selectedOption, setSelectedOption] = useState('message');
  const [toggleAddTeamMember, setToggleAddTeamMember] = useState(false);
  const [toggleConfirmation, setToggleConfirmation] = useState(false);
  const [toggleConfirmationPreference, setToggleConfirmationPreference] =
    useState(null);
  const [groupChatMembers, setGroupChatMembers] = useState(null);
  const [isGroupAdmin, setIsGroupAdmin] = useState(false);
  const [chatInboxInfo, setChatInboxInfo] = useState(location?.state?.info);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [currentInboxUser, setCurrentInboxUser] = useState(null);
  const [uploadAttachments, setUploadAttachments] = useState([]);
  const [uploadedAttachments, setUploadedAttachments] = useState([]);

  const [chatMessages, setChatMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [preferenceEditReplyMessage, setPreferenceEditReplyMessage] =
    useState('');
  const [inputTextOfMessage, setInputTextOfMessage] = useState('');
  const [hasMoreInboxItems, setHasMoreInboxItems] = useState(true);
  const [remainingUsersFromWorkspace, setRemainingUsersFromWorkspace] =
    useState([]);
  const [currentSubspaceParticipantsId, setCurrentSubspaceParticipantsId] =
    useState([]);
  const [disableFormIfSubmit, setDisableFormIfSubmit] = useState(false);
  const [chatMateId, setChatMateId] = useState('');
  const [show, setShow] = useState(false);
  const [chooseTask, setChooseTask] = useState({ ...initialState });
  const [searchedMessage, setSearchedMessage] = useState<any | null>(null)
  const [editClicked, setEditClicked] = useState<any | null>(null)
  const [editMessage, setEditMessage] = useState<any | null>(null)
  const [localMessages, setLocalMessages] = useState<ISubSpaceMessage[]>([])

  const [totalMessages, setTotalMessages] = useState(0);
  const emojiPickerRef = useRef(null);
  const [replyMessage, setReplyMessage] =
    useState<IWSChatReplyMessageReference | null>(null);

  useEffect(() => {
    if (!workspaceId || wsData?.workspaceId == workspaceId) return;

    async function fetchWs(workspaceId) {
      const data = await fetchWsChatDataByWSId(workspaceId);
      setWsData(data);
    }

    fetchWs(workspaceId);

    return () => {
      setWsData(null);
    };
  }, [workspaceId]);

  // set Subspace Members
  // subSpace last seen
  const currentUserId: string = CurrentUser._id
  const businessId: string = CurrentUser.businessId
  
      const { emptyWSChatMessageReference, fetchSubSpaceById, handleDeleteSubMessage, setSubSpaceTyping, handleEditSubMessageText, SubSpaceChatLastSeenSetHandler } =
    useMessages(currentUserId);

  useEffect(() => {
    if (!workspaceId) return;
    SubSpaceChatLastSeenSetHandler(currentUserId, businessId, workspaceId,subspaceId,  true);
    const handleBeforeUnload = () => {
      SubSpaceChatLastSeenSetHandler(currentUserId, businessId, workspaceId, subspaceId, false);
    };
    // When tab goes background (switch tab or minimize)
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
      SubSpaceChatLastSeenSetHandler(currentUserId, businessId, workspaceId,  subspaceId,false,);
    } else if (document.visibilityState === "visible") {
      SubSpaceChatLastSeenSetHandler(currentUserId, businessId, workspaceId, subspaceId, true,);
    }
  };
  // When window loses focus
  const handleBlur = () => {
    SubSpaceChatLastSeenSetHandler(currentUserId, businessId, workspaceId, subspaceId,false);
  };
  // Add listeners
  window.addEventListener("beforeunload", handleBeforeUnload);
  document.addEventListener("visibilitychange", handleVisibilityChange);
  window.addEventListener("blur", handleBlur);
  // Cleanup when component unmounts OR workspaceId changes
  return () => {
    SubSpaceChatLastSeenSetHandler(currentUserId, businessId, workspaceId, subspaceId,false);
    window.removeEventListener("beforeunload", handleBeforeUnload);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
    window.removeEventListener("blur", handleBlur);
  };
}, [workspaceId]);
// subSpace last seen

  useEffect(() => {
    if (
      !subspaceId ||
      !wsData ||
      !subSpaceInfo ||
      wsData?.workspaceId !== workspaceId
    )
      return;

    const subspaceMemberds = [
      ...new Map(
        wsData?.participants
          .filter((wsParticipant) =>
            subSpaceInfo?.participants?.includes(wsParticipant?._id)
          )
          .map((participant) => [participant._id, participant]) // Ensures uniqueness by `_id`
      ).values(),
    ] as ISubspaceParticipant[];
    setSubspaceMembers(subspaceMemberds);
  }, [subspaceId, wsData, subSpaceInfo, workspaceId]);

  const toggleMembersAccordian = () => {
    if (selectedOption == 'message') {
      setSelectedOption('teamMember');
    } else {
      setSelectedOption('message');
    }
  };

  const onReplyEditPress = (selectedMessage, selectionType) => {
    if (selectionType == 'edit') {
      messageInputRef.current.value = selectedMessage?.text;
      messageInputRef?.current?.focus();
    }
    setUploadedAttachments(selectedMessage?.attachments);
    setSelectedMessage(selectedMessage);
    setPreferenceEditReplyMessage(selectionType);
  };
  const onMessageDelete = async (selectedMessageForDeletion) => {
    await messageDeleteHandler(selectedMessageForDeletion, null);
  };
  const fetchWorkspaceDetail = async (id) => {
    const getCurrentWorkspaceInfo = await getSpaceDetail(id, 'workspace');
    if (getCurrentWorkspaceInfo?.length > 0) {
      setCurrentInboxUser(getCurrentWorkspaceInfo[0]);
    } else {
      setCurrentInboxUser({});
    }
    if (location?.state?.info == 'groupChat') {
      getWorkspaceMembersInfo(getCurrentWorkspaceInfo[0]);
    }
  };
  const getWorkspaceMembersInfo = async (workspaceInfo) => {
    const { currentWorkspaceDetail, currentPresentUsers } =
      await getWorkspaceSortedMembers(inboxUsers, workspaceInfo, getUserById);
    setGroupChatMembers(currentWorkspaceDetail);
  };
  const getSubSpaceGroupMembers = async () => {
    const { cloneSubSpaceInfo, isUserIsGroupAdmin, currentPresentUsers } =
      await getSubspaceSortedMembers(
        getSpaceDetail,
        params,
        inboxUsers,
        getUserById,
        user
      );
    setIsGroupAdmin(isUserIsGroupAdmin);
    setGroupChatMembers(cloneSubSpaceInfo);
    await getWorkspaceRemainingMembersForSubspace(cloneSubSpaceInfo);
  };
  const getWorkspaceRemainingMembersForSubspace = async (cloneSubSpaceInfo) => {
    const { subspaceMembers, currentPresentMembers } =
      await getWorkspaceRemainingUsersWithId(
        getWorkspaceGroupMembersInfoById,
        location,
        cloneSubSpaceInfo
      );
    setRemainingUsersFromWorkspace(subspaceMembers);
    setCurrentSubspaceParticipantsId(currentPresentMembers);
  };
  const toggleConfirmationPopup = () => {
    setToggleConfirmation(!toggleConfirmation);
  };
  const setConfirmationPopupPrescribe = (
    confirmationPopupFor,
    member,
    index
  ) => {
    if (confirmationPopupFor == 'subspace') {
      let preferences = {
        type: confirmationPopupFor,
        member,
        index,
      };
      setToggleConfirmationPreference(preferences);
    } else {
      let preferences = {
        type: confirmationPopupFor,
      };
      setToggleConfirmationPreference(preferences);
    }
  };
  const resetFields = () => {
    setSelectedOption('message');
    setCurrentInboxUser(null);
    setChatMessages([]);
    setHasMoreInboxItems(true);
    setIsChatExist(false);
    if (messageInputRef.current) {
      messageInputRef.current.value = '';
    }
    setUnReadMessageCount(location?.state?.unReadMessageCount || 0);
    setTotalMessages(0);
  };
  const proceedRemoveMemberFromSubspace = async () => {
    toggleConfirmationPopup();
    await removeMemberFromSubspace(
      groupChatMembers,
      toggleConfirmationPreference,
      currentInboxUser,
      setGroupChatMembers
    );
  };
  const proceedDeleteSubspace = async () => {
    toggleConfirmationPopup();
    await deleteSubSpace(currentInboxUser);
  };
  const fetchDirectInboxUser = async () => {
    const findCurrentUser = inboxUsers?.filter((user) => user?._id == toUserId);
    if (findCurrentUser?.length > 0) {
      setCurrentInboxUser(findCurrentUser[0]);
    } else {
      let userDetails = await getUserById(toUserId, true);
      setCurrentInboxUser(userDetails);
    }
  };
  const onPressSearchMessage = useCallback((searchedMessageprop: any) => {
    setSearchedMessage(searchedMessageprop)
  }, []);
  const onAddToTaskPress = (selectedMessage) => {
    setShow(!show);
    setChooseTask((previousState) => ({
      ...previousState,
      ['title']: selectedMessage?.text,
    }));
  };

  // make this useCallback function
  const redirectToParentWS = useCallback(() => {
    navigate(`/messages/workspaces/${workspaceId}`, {
      state: {
        info: 'groupChat',
        workspaceId,
      },
    });
  }, [workspaceId]);

  useEffect(() => {
    fetchWorkspaceDetail(location?.state?.workspaceId);
  }, []);

  useEffect(() => {
    resetFields();
    setChatInboxInfo(location?.state?.info);
    setTimeout(() => {
      if (location?.state?.info == 'chat') {
        fetchDirectInboxUser();
      } else if (location?.state?.info == 'groupChat') {
        fetchWorkspaceDetail(location?.state?.workspaceId);
      } else if (location?.state?.info == 'subSpaceChat') {
        fetchWorkspaceDetail(location?.state?.workspaceId);
        getSubSpaceGroupMembers();
      }
      getWorkspacesForDropdown();
      setTimeout(() => {
        scrollToBottom(chatRef);
      }, 500);
    }, 850);
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [params?.id]);

  useEffect(() => {
    if (location.state?.createSubSpacePayload as ISubSpaceChatList | null) {
      setSubSpaceInfo(location.state?.createSubSpacePayload);
    } else if (workspaceId && subspaceId) {
      fetchSubSpaceById(workspaceId, subspaceId)
        .then((subSpaceDetail) => {
          setSubSpaceInfo(subSpaceDetail);
        })
        .catch((error) => {
          console.error(error, 'Subspace Detail');
        });
    }
  }, [location.state?.createSubSpacePayload, workspaceId, subspaceId]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target)
      ) {
        setShowEmojiPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);
  useEffect(() => {
    autoResize();
    inputContainerResize();
  }),
    [inputTextOfMessage];

  const autoResize = () => {
    const textarea = messageInputRef.current;
    if (textarea) {
      textarea.style.height = '40px';
      const newHeight = textarea.scrollHeight;
      textarea.style.height = newHeight + 'px';
    }
  };
  const inputContainerResize = () => {
    const inputField = inputContainer.current;
    if (inputField) {
      inputField.style.height = 'auto';
      inputField.style.height = inputField.scrollHeight + 'px';
    }
  };

  useEffect(() => {
    if (totalMessages == 0) {
      setTotalMessages(
        Object.keys(chatMessages).reduce(
          (acc, date) => acc + chatMessages[date].length,
          0
        )
      );
    }
  }, [chatMessages]);

  // updated wschat code

  const chatId: string = params?.id;


  const setWSMessageChatMessageReference = (
    replyMessageRef: IWSChatReplyMessageReference | null
  ) => {
    if (!replyMessageRef) {
      setReplyMessage(null);
    } else {
      const messageReference = {
        senderId: replyMessageRef.senderId,
        text: replyMessageRef.text,
        msgCreatedAtTime: replyMessageRef.msgCreatedAtTime,
        attachments: replyMessageRef.attachments,
        chatId: replyMessageRef.chatId,
        messageId: replyMessageRef.messageId,
      };

      setReplyMessage(messageReference);
    }
  };

  useEffect(() => {
    getWorkspaceById(workspaceId);
  }, [workspaceId]);


  const workspaceusers =
    workspace?.workspacesession?.participants?.map((user) => user._id) || [];
  const isCurrentUserInWorkspace = workspaceusers.includes(currentUserId);

  const fetchMessages = async () => {
    const workspaceRef = collection(
      firestore,
      `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces`
    );
    const chatQuery = query(
      workspaceRef,
      where('id', '==', subspaceId),
      limit(1)
    );
    const querySnapshot = await getDocs(chatQuery);
    if (querySnapshot.empty) console.log('Subspace not found');
    querySnapshot.forEach((doc) => console.log(doc.data(), 'Fetched Data'));
  };

  useEffect(() => {
    if (!workspaceId) return;
    fetchMessages();
  }, [workspaceId]);

  const handleSearchAction = async () => {
  }
  useEffect(() => {
    if (!workspaceId || !subspaceId || !currentUserId) return;

    SubSpaceChatLastSeenSetHandler(currentUserId, businessId, workspaceId, subspaceId, true);

    const handleBeforeUnload = () => {
      SubSpaceChatLastSeenSetHandler(currentUserId, businessId, workspaceId, subspaceId, false);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        SubSpaceChatLastSeenSetHandler(currentUserId, businessId, workspaceId, subspaceId, false);
      } else if (document.visibilityState === "visible") {
        SubSpaceChatLastSeenSetHandler(currentUserId, businessId, workspaceId, subspaceId, true);
      }
    };

    const handleBlur = () => {
      SubSpaceChatLastSeenSetHandler(currentUserId, businessId, workspaceId, subspaceId, false);
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleBlur);

    return () => {
      SubSpaceChatLastSeenSetHandler(currentUserId, businessId, workspaceId, subspaceId, false);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleBlur);
    };
  }, [workspaceId, subspaceId, currentUserId, businessId]);
  const setTypingStatus = useCallback((isTyping: boolean) => {
    if (!workspaceId || !subspaceId) return;
    setSubSpaceTyping(workspaceId, subspaceId, currentUserId, isTyping);
  }, [workspaceId, subspaceId, currentUserId]);

  const handleLocalMessage = useCallback((message: ISubSpaceMessage) => {
    setLocalMessages((prev) => {
      const next = [...prev, message];
      return _.uniqBy(next, "id");
    });
  }, []);

  const handleLocalMessageUpdate = useCallback((message: ISubSpaceMessage) => {
    setLocalMessages((prev) => prev.map((msg) => (msg.id === message.id ? { ...msg, ...message } : msg)));
  }, []);

  return (
    <>
      <Row className='mt-md-3 px-2'>
        <Col md={12}>
          <Heading
            label="Messages"
            variant="heading1"
            customClasses="adjustThemarginTop"
          />
        </Col>

      </Row>
      <div
        className={`${global.scrollbarNone} ${Styles.adjustHeight} ${Styles.adjustSpaceMobile} overflow-y-auto`}
      >
        <div className={Styles.messagesHead}>
          <Row className={Styles.msgHeadcontent}>

            <InboxInfo
              redirectToParentWS={redirectToParentWS}
              subspaceInfo={subSpaceInfo}
              user={user}
              subspaceMembers={subspaceMembers}
              wsData={wsData}
              selectedOption={selectedOption}
              toggleMembersAccordian={toggleMembersAccordian}
              setSearcMemeber={setSearcMemeber}
              handleSearchAction={handleSearchAction}
              onPressSearchMessage={onPressSearchMessage}
            />

          </Row>
        </div>

        <SubSpaceMessagesContentView
          spaceMembers={subspaceMembers}
          businessId={businessId}
          subspaceId={subspaceId}
          workspaceId={workspaceId}

          checkIsFileAttached={uploadAttachments?.length > 0 ? true : false}
          info={chatInboxInfo}
          selectedOption={selectedOption}
          messages={chatMessages}
          totalMessages={totalMessages}
          hasMoreMessages={hasMoreInboxItems}
          isMessagesExist={isChatExist}
          messagesRef={chatRef}
          status={status}
          unReadMessageCount={unReadMessageCount}
          setUnReadMessageCount={setUnReadMessageCount}
          user={user}
          disableFormIfSubmit={disableFormIfSubmit}
          onReplyEditPress={onReplyEditPress}
          handleDelete={handleDeleteSubMessage}
          currentSpaceInfo={chatInboxInfo}
          toggleConfirmationPopup={toggleConfirmationPopup}
          onAddToTaskPress={onAddToTaskPress}
          setConfirmationPopupPrescribe={setConfirmationPopupPrescribe}
          setWSMessageChatMessageReference={setWSMessageChatMessageReference}
          searcMemeber={searcMemeber}

          searchedMessage={searchedMessage}
          setSearchedMessage={setSearchedMessage}
          setEditClicked={setEditClicked}
          setEditMessage={setEditMessage}
          optimisticMessages={localMessages}
        />

      </div>

      <InputBox
        subspaceId={subspaceId}
        workspaceId={workspaceId}
        chatMateId={chatMateId}
        currentUserId={currentUserId}
        businessId={businessId}
        emptyDirectMessageChatMessageReference={emptyWSChatMessageReference}
        SPtMsgSendHandler={SPMsgSendHandler}
        replyMessage={replyMessage}
        setReplyMessage={setReplyMessage}
        editClicked={editClicked}
        setTypingStatus={setTypingStatus}
        onLocalMessage={handleLocalMessage}
        onLocalMessageUpdate={handleLocalMessageUpdate}
      />

      <Row style={{ position: 'relative', bottom: '0px' }}>
        <Col className={Styles.chatReplyWrapper}>
          {showEmojiPicker && (
            <div ref={emojiPickerRef} className={Styles.emojiPicker}>
              <EmojiPicker
                onEmojiClick={(emoji) => {
                  if (messageInputRef.current) {
                    messageInputRef.current.value =
                      messageInputRef.current.value + emoji?.emoji;
                  }
                }}
              />
            </div>
          )}
        </Col>
      </Row>

      <AddMemberSubspaceModal
        show={toggleAddTeamMember}
        setShow={setToggleAddTeamMember}
        chatId={params?.id}
        workspaceId={location?.state?.workspaceId}
        workspaceInfo={currentInboxUser}
        currentWorkspaceUsers={remainingUsersFromWorkspace}
        currentSubspaceParticipantsId={currentSubspaceParticipantsId}
      />

      <ConfirmationModal
        show={toggleConfirmation}
        onHide={toggleConfirmationPopup}
        okLabel={'OK'}
        cancelLabel={'Cancel'}
        title={'Confirmation!'}
        confirmation={
          toggleConfirmationPreference?.type == 'subspace'
            ? 'Are you sure you want to remove this member?'
            : toggleConfirmationPreference?.type == 'deleteSubspace'
              ? 'Are you sure you want to remove this subspace?'
              : ''
        }
        cancel={toggleConfirmationPopup}
        proceed={() => {
          if (toggleConfirmationPreference?.type == 'subspace') {
            proceedRemoveMemberFromSubspace();
          } else if (toggleConfirmationPreference?.type == 'deleteSubspace') {
            proceedDeleteSubspace();
          }
        }}
      />
      <EditMessageModal
        editMessage={editMessage}
        setEditMessage={setEditMessage}
        handleEditWSMessageText={(chatId, messageId, newText, businessId) => {
          if (!editMessage) return;
          handleEditSubMessageText(editMessage?.workspaceId, editMessage?.subspaceId, messageId, newText, businessId);
        }}
      />

    </>
  );
};

export default React.memo(Message);
