// ** Redux Imports
import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import Service from "src/Services/chat.service";

// ** Types Imports
import { IChat, IDirectChatInfoData, IDirectChatReplyMessageReference, IDirectChatUserLastSeen, IDirectMessage, IDirectMessagesList, IWSChatDataList, IWSChatReplyMessageReference, IWSChatUserLastSeen, IWSMessage } from "src/types/chat";
import { RootState } from "src/store";

import lodashFindIndex from 'lodash/findIndex'
import lodashGet from 'lodash/get'
import lodashSome from 'lodash/some'
import lodashSortBy from 'lodash/sortBy'
import lodashUniqBy from 'lodash/uniqBy'
import { ChatMessagesFetchingStatus } from "src/enums/messageEnum";
import { toast } from "react-toastify";


interface IDirectChatMessage {
  [chatId: string]: IDirectMessage[]; // Maps chatId to an array of messages
}
interface IWsChatMessage {
  [chatId: string]: IWSMessage[]; // Maps chatId to an array of messages
}
interface IDirectChatInfo {
  [chatId: string]: IDirectChatInfoData;
}

interface IDirectChatReplyMessageReferenceData {
  [chatId: string]: IDirectChatReplyMessageReference; // Maps chatId to an array of messages
}

interface IDirectChatLastSeenData {
  [chatId: string]: IDirectChatUserLastSeen; // Maps chatId to an array of messages
}
interface IWSDirectChatLastSeenData {
  [chatId: string]: IWSChatUserLastSeen; // Maps chatId to an array of messages
}
interface IDirectChatScrollToMessageIdData {
  [chatId: string]: {
    messageId: string;
  };
}

interface InitialState {
  messages: IChat[] | [];
  message: IChat[];
  total: number;
  status: "pending" | "error" | "success" | "idle";
  directConversationSideBar: IDirectMessagesList[],
  directChatMessage: IDirectChatMessage,
  WsChatMessage: IWsChatMessage,
  WsChatFetchInfo: IDirectChatInfo,
  directChatFetchInfo: IDirectChatInfo,
  directChatReplyMessageReferenceData: IDirectChatReplyMessageReferenceData,
  directChatLastSeenData: IDirectChatLastSeenData
  WsChatLastSeenData: IWSDirectChatLastSeenData
  scrollToChatMessageId: IDirectChatScrollToMessageIdData,
  wsConversationSideBar: IWSChatDataList[],
  newMessagesIDList:string[]
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}

interface IDirectMessageListAppend {
  data: IDirectMessage[];
  chatId: string,
  ammendLocation: "asc" | "desc"
}

const toMillis = (value: any) => {
  if (value == null) return value;
  if (typeof value === "number") return value < 1e12 ? value * 1000 : value;
  if (typeof value?.toMillis === "function") return value.toMillis();
  if (typeof value?.seconds === "number") {
    const nanos = typeof value?.nanoseconds === "number" ? value.nanoseconds : 0;
    return value.seconds * 1000 + Math.floor(nanos / 1e6);
  }
  return value;
};

const normalizeWsMessage = (msg: IWSMessage): IWSMessage => {
  const createdAt = toMillis((msg as any)?.createdAt);
  const updatedAt = toMillis((msg as any)?.updatedAt);
  return {
    ...msg,
    createdAt: createdAt ?? (msg as any)?.createdAt,
    updatedAt: updatedAt ?? (msg as any)?.updatedAt,
  };
};

const getWsSortKey = (msg: IWSMessage) => {
  const order = (msg as any)?.clientOrder;
  if (typeof order === "number") return order;
  const createdAt = toMillis((msg as any)?.createdAt);
  if (typeof createdAt === "number") return createdAt;
  const clientCreatedAt = (msg as any)?.clientCreatedAt;
  if (typeof clientCreatedAt === "number") return clientCreatedAt;
  return 0;
};

const getDirectSortKey = (msg: IDirectMessage) => {
  const createdAt = toMillis((msg as any)?.createdAt);
  const clientCreatedAt = (msg as any)?.clientCreatedAt;
  const order = (msg as any)?.clientOrder;
  const baseTime = typeof createdAt === "number"
    ? createdAt
    : (typeof clientCreatedAt === "number" ? clientCreatedAt : 0);
  if (typeof order === "number" && baseTime) {
    return baseTime + order / 1000;
  }
  if (typeof createdAt === "number") return createdAt;
  if (typeof clientCreatedAt === "number") return clientCreatedAt;
  return 0;
};

function updateDirectChatList(arr, newObj: IDirectMessagesList) {
  const index = lodashFindIndex(arr, { id: newObj.id });

  // Object exists: Replace it and move it to index 0
  if (index !== -1) {
    arr.splice(index, 1); // Remove the existing object
    arr.unshift(newObj); // Add the new object at the beginning
  } else {
    // Object doesn't exist: Add it at index 1
    arr.splice(1, 0, newObj);
  }
  return arr;
}

function checkIfRendered(state, chatId, messageId) {
  // Get the array of messages for this chatId from the Redux state
  const messages = lodashGet(state.directChatMessage, chatId, []);

  // Check if the messageId exists in the messages array
  return lodashSome(messages, { id: messageId });
}


export const fetchAction = createAsyncThunk(
  "message/fetch",
  async (id: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getById(id);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

export const loadOlderWsChatMessages = createAsyncThunk(
  "loadOldWsMessage/get",
  async (
    oldWsMessages: IWSMessage[],
  ) => {
    try {
      if (oldWsMessages.length) {
        return oldWsMessages.reverse()
      }
    } catch (error: any) {
    }
  }
);

export const loadOlderDirectChatMessages = createAsyncThunk(
  "loadOldMessage/get",
  async (
    oldDirectMessages: IDirectMessage[],
  ) => {
    try {
      if (oldDirectMessages.length) {
        return oldDirectMessages.reverse()
      }
    } catch (error: any) {
    }
  }
);

export const setUserDirectChatLastSeenMessages = createAsyncThunk(
  "direct-chat-last-seen/get",
  async (
    lastSeenObj: IDirectChatUserLastSeen,
  ) => {
   return lastSeenObj;
  }
);

export const setUserWsChatLastSeenMessages = createAsyncThunk(
  "ws-chat-last-seen/get",
  async (
    lastSeenObj: any,
  ) => {
   return lastSeenObj;
  }
);

export const setUserDirectChatLastSeenMessageZero = createAsyncThunk(
  "direct-chat-last-seen-zero/get",
  async (
    chatId: string,
  ) => {
    if(chatId){
      return chatId;
    }
  }
);
export const setUserWsChatLastSeenMessageZero = createAsyncThunk(
  "ws-chat-last-seen-zero/get",
  async (
    chatId: string,
  ) => {
    if(chatId){
      return chatId;
    }
  }
);

export const incrementDirectChatUnSeenMessageCountNumber = createAsyncThunk(
  "direct-chat-last-increment/get",
  async (
    chatId: string,
  ) => {
   return chatId;
  }
);

export const incrementWsChatUnSeenMessageCountNumber = createAsyncThunk(
  "ws-chat-last-increment/get",
  async (
    data: any
  ) => {
const {chatId, messageid } = data
   return data;
  }
);

export const fetchAllAction = createAsyncThunk("message/fetchAll", async () => {
  const response = await Service.getAll();
  return response.data;
});

// ** Add message
export const addAction = createAsyncThunk(
  "message/add",
  async (
    data: { [key: string]: number | string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.add(data);
      toast.success("message Created Successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Add message reply
export const addReplyAction = createAsyncThunk(
  "reply/add",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.addReply(id, data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Add message reply like
export const addReplyLikeAction = createAsyncThunk(
  "like/add",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.addReplyLike(id, data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** update sidebar message
export const updateDirectMessageSideBar = createAsyncThunk(
  "updateSideBarDirectMessage/get",
  async (
    directChat: IDirectMessagesList,
    { getState, dispatch }: Redux
  ) => {
    try {
      if (directChat) {
        const currentState = getState() as RootState
        const currentSideBarList = currentState.Chat.directConversationSideBar
        return updateDirectChatList([...currentSideBarList], directChat)
      }
    } catch (error: any) {
    }
  }
);

// ** sidebar 
export const setDirectChatReplyMessageReference = createAsyncThunk(
  "setDirectChatReplyMessageReference/set",
  async (
    directChatReplyMessageReferenceData: IDirectChatReplyMessageReference,
  ) => {
        return directChatReplyMessageReferenceData
  }
);

export const setWSChatReplyMessageReference = createAsyncThunk(
  "setWSChatReplyMessageReference/set",
  async (
    WSChatReplyMessageReferenceData: IWSChatReplyMessageReference,
  ) => {
        return WSChatReplyMessageReferenceData
  }
);

export const emptyDirectChatReplyMessageReference = createAsyncThunk(
  "emptyDirectChatReplyMessageReference/set",
  async (
    chatId: string,
  ) => {
        return chatId
  }
);

export const emptyWSChatReplyMessageReference = createAsyncThunk(
  "emptyWSChatReplyMessageReference/set",
  async (
    chatId: string,
  ) => {
        return chatId
  }
);

// ** update direct message list
export const updateDirectMessageList = createAsyncThunk(
  "updateDirectMessageList/add",
  async (
    directChat: IDirectMessageListAppend
  ) => {
    return directChat
  }
);


export const slice = createSlice({
  name: "message",
  initialState: {
    messages: [],
    message: {},
    total: 0,
    directConversationSideBar: [],
    directChatMessage: {},
    WsChatMessage: {},
    directChatFetchInfo: {},
    WsChatFetchInfo: {},
    directChatReplyMessageReferenceData: {},
    directChatLastSeenData: {},
    WsChatLastSeenData: {},
    scrollToChatMessageId: {},
    
    wsConversationSideBar: [],
    newMessagesIDList : []
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
    scrollToChatMessageId: (state, action) => {
      const payload = action.payload as {chatId: string, messageId: string}
      state.scrollToChatMessageId[payload.chatId] = {
        messageId: payload.messageId,
      };
    },
    updateLastSeenAt: (state, action) => {
      const { chatId, timestamp } = action.payload;
      state.directChatLastSeenData[chatId] = {
        ...state.directChatLastSeenData[chatId],
        lastSeenAt: timestamp,
      };
    },
    updateWsLastSeenAt: (state, action) => {
      const { chatId, timestamp } = action.payload;
      state.WsChatLastSeenData[chatId] = {
        ...state.WsChatLastSeenData[chatId],
        lastSeenAt: timestamp,
      };
    },

    setDirectChatInfoOldFetched: (state, action) => {
      const { chatId, status } : {
        chatId: string,
        status: ChatMessagesFetchingStatus
      } = action.payload;
      state.directChatFetchInfo[chatId].previousMessageFetchingStatus = status;
    },
    setWsChatInfoOldFetched: (state, action) => {
      const { chatId, status } : {
        chatId: string,
        status: ChatMessagesFetchingStatus
      } = action.payload;
      if(state.WsChatFetchInfo[chatId]){
        state.WsChatFetchInfo[chatId].previousMessageFetchingStatus = status;
      }
    },

    setDirectChatInfoNewFetched: (state, action) => {
      const { chatId, status } : {
        chatId: string,
        status: ChatMessagesFetchingStatus
      } = action.payload ;
      state.directChatFetchInfo[chatId].newMessagesFetchingStatus = status;
    },

    setDirectChatInfoInitialFetchStatusTrue: (state, action) => {
      const chatId = action.payload;
      if(!state.directChatFetchInfo[chatId]){
        // @ts-ignore initialize object
        state.directChatFetchInfo[chatId] = {}
      }
      state.directChatFetchInfo[chatId].isInitialMessagesFetched = true;
    },
    setWsChatInfoInitialFetchStatusTrue: (state, action) => {
      const chatId = action.payload;
      if(!state.WsChatFetchInfo[chatId]){
        // @ts-ignore initialize object
        state.WsChatFetchInfo[chatId] = {}
      }
      state.WsChatFetchInfo[chatId].isInitialMessagesFetched = true;
    },

    // runs when a new message is received via listner
    setDirectMessageInSideBarAndMessages: (state, action) => {
      const messageData = action.payload as IDirectMessagesList;
      if(!messageData) return
      
      // message in sidebar update
      state.directConversationSideBar = updateDirectChatList([...state.directConversationSideBar], messageData)

      const sentMessage = messageData.lastSentMessage;
      const isMessageFreshlyCreated = sentMessage.id === sentMessage.messageHash;
      const chatId = messageData.id;

      const messages = lodashGet(state.directChatMessage, chatId, []);
      if(isMessageFreshlyCreated){
        messages.push(sentMessage);
        const uniqMessages = lodashUniqBy(messages, 'id');
        state.directChatMessage[chatId] = lodashSortBy(uniqMessages, (m) => getDirectSortKey(m));
        return
      }
      
      // is edited message rendered
      const isMessageRendered = lodashSome(state.directChatMessage[chatId], { id: sentMessage.id })

      if(isMessageRendered) {
        // replace one edited message inside the array with new message
        const existingMessageIndex = lodashFindIndex(messages, { id: sentMessage.id });

        if (existingMessageIndex !== -1) {
          // Replace the existing (edited) message with the new version
          messages[existingMessageIndex] = sentMessage;
          // Remove any duplicates and sort by createdAt
          const uniqMessages = lodashUniqBy(messages, 'id');
          state.directChatMessage[chatId] = lodashSortBy(uniqMessages, (m) => getDirectSortKey(m));
        }
      }
    },

    // runs one time when all the side bar messages are fetched 
    setAllDirectMessageSideBar: (state, action)=>{

      const directConversationSideBarList : IDirectMessagesList[] = action.payload || [];
      state.directConversationSideBar = directConversationSideBarList;

      for (let i = 0; i < directConversationSideBarList.length; i++) {
        const lastSentMessage = directConversationSideBarList[i].lastSentMessage;
        if (lastSentMessage && lastSentMessage.id === lastSentMessage.messageHash) {
          const { chatId } = lastSentMessage;
 
          // Check if the chatId already exists in directChatMessage
          if (state.directChatMessage[chatId]) {
            // If it exists, push the new message to the existing array
            state.directChatMessage[chatId].push(lastSentMessage);
          } else {
            // If it doesn't exist, create a new array with the new message
            state.directChatMessage[chatId] = [lastSentMessage];
          }
        }
      }
    },

    // add older messages to direct chat 
    addMessagesToDirectChat:  (state, action) => {
      const {chatId, messages, addPosition } : {
        chatId: string,
        messages: IDirectMessage[],
        addPosition: 'start' | 'end'
      } = action.payload
      
      // Ensure there's an array for this chatId
      state.directChatMessage[chatId] = state.directChatMessage[chatId] || [];

      // Merge messages based on the addPosition
      const mergedArray = addPosition === 'start'
        ? [...messages, ...state.directChatMessage[chatId]]
        : [...state.directChatMessage[chatId], ...messages];
        
      // Remove duplicate messages by unique id and sort by createdAt
      const uniqueMessages = lodashSortBy(
        lodashUniqBy(mergedArray, "id"),
        (m) => getDirectSortKey(m)
      );
        
      state.directChatMessage[chatId] = uniqueMessages;
  },
  updateMessagesToDirectChat:  (state, action) => {
      const {chatId, latestMessage } = action.payload
      let messages =  state.directChatMessage[chatId] || [];
      const indexofupdated = messages?.findIndex((i) => i.id === latestMessage.id);
      if(indexofupdated !== -1){
        messages[indexofupdated] = { ...latestMessage }
        const mergedArray =  [...messages]
        const uniqueMessages = lodashSortBy(
          lodashUniqBy(mergedArray, "id"),
          (m) => getDirectSortKey(m)
        );
        state.directChatMessage[chatId] = uniqueMessages;
      }
  },
  // new
  addMessagesToWsChat:  (state, action) => {
      const {chatId, messages, addPosition } : {
        chatId: string,
        messages: IWSMessage[],
        addPosition: 'start' | 'end'
      } = action.payload
      
      // Ensure there's an array for this chatId
      state.WsChatMessage[chatId] = state.WsChatMessage[chatId] || [];
        
      // Merge messages based on the addPosition
      const normalized = messages.map(normalizeWsMessage);
      const mergedArray = addPosition === 'start'
        ? [...normalized, ...state.WsChatMessage[chatId]]
        : [...state.WsChatMessage[chatId], ...normalized];
        
      // Remove duplicate messages by unique id and sort by createdAt
      const uniqueMessages = lodashSortBy(
        lodashUniqBy(mergedArray, "id"),
        (m) => getWsSortKey(m)
      );
        
      state.WsChatMessage[chatId] = uniqueMessages;
  },
  updateMessagesToWsChat:  (state, action) => {
      const {chatId, latestMessage } = action.payload
      const normalizedLatest = normalizeWsMessage(latestMessage);
      
      // Ensure there's an array for this chatId
      let messages =  state.WsChatMessage[chatId] || [];
          const indexofupdated = messages?.findIndex((i) => i.id === normalizedLatest.id);
          if(indexofupdated !== -1){

            messages[indexofupdated] = {...normalizedLatest}
            const mergedArray =  [...messages]
            const uniqueMessages = lodashSortBy(
              lodashUniqBy(mergedArray, "id"),
              (m) => getWsSortKey(m)
            );
            state.WsChatMessage[chatId] = uniqueMessages;
          }

      // Merge messages based on the addPosition
        
      // Remove duplicate messages by unique id and sort by createdAt
        
  },
  // new

  // workspace chat
  setAllWorkspaceSideBar: (state, action) => {
      const workspaceConversationSideBarList = action.payload as IWSChatDataList[];
      const mergedArray = [ ...state.wsConversationSideBar,  ...workspaceConversationSideBarList ];
      const sortedArray = lodashSortBy(lodashUniqBy(mergedArray, "_id"), "createdAt") || [];
      state.wsConversationSideBar = sortedArray.reverse();

    },

    updateSingleWorkspaceSideBar: (state, action) => {
      const { id, lastMessageText, createdAt,lastMessage } = action.payload;
      const index = state.wsConversationSideBar.findIndex(item => item._id === id);
    
      // Update the record if it exists
      if (index !== -1) {
        // With Redux Toolkit's Immer, you can directly mutate the state.
        state.wsConversationSideBar[index].lastMessageText = lastMessageText;
        state.wsConversationSideBar[index].createdAt = createdAt;
      }
    
      state.wsConversationSideBar = state.wsConversationSideBar
        .slice() // if you want to create a new array
        .sort((a, b) => b.createdAt - a.createdAt);

      const isMessageFreshlyCreated = lastMessage.id === lastMessage.messageHash;
      const chatId = lastMessage.chatId;

      const messages = lodashGet(state.WsChatMessage, chatId, []);
      if(isMessageFreshlyCreated){
        messages.push(lastMessage);
        const uniqMessages = lodashUniqBy(messages, 'id');
        state.WsChatMessage[chatId] = lodashSortBy(uniqMessages, 'createdAt');
        return
      }
      
      // is edited message rendered
      const isMessageRendered = lodashSome(state.WsChatMessage[chatId], { id: lastMessage.id })

      if(isMessageRendered) {
        // replace one edited message inside the array with new message
        const existingMessageIndex = lodashFindIndex(messages, { id: lastMessage.id });

        if (existingMessageIndex !== -1) {
          // Replace the existing (edited) message with the new version
          messages[existingMessageIndex] = lastMessage;
          // Remove any duplicates and sort by createdAt
          const uniqMessages = lodashUniqBy(messages, 'id');
          state.WsChatMessage[chatId] = lodashSortBy(uniqMessages, 'createdAt');
        }
      }
    }

  },
  
  extraReducers: (builder) => {
    builder.addCase(fetchAllAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.messages = data.entities || [];
      state.total = data.entities.length || 0;
    });
    builder.addCase(fetchAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.message = data.entities || {};
    });
    
    builder.addCase(updateDirectMessageSideBar.fulfilled, (state, action) => {
      if (action.payload) {
        state.directConversationSideBar = action.payload || [];
    
        // Get the last sent message from the first item in the payload
        const lastSentMessage: IDirectMessage = action.payload[0]?.lastSentMessage;
    
        if (lastSentMessage) {
          const { chatId, id, messageHash } = lastSentMessage;
    
          // Get the array of messages for this chatId
          const messages = lodashGet(state.directChatMessage, chatId, []);
    
          // Find the index of the existing message by messageId
          const existingMessageIndex = lodashFindIndex(messages, { id });
    
          // Check if the message is freshly created
          const isFreshlyCreated = id === messageHash;
    
          if (existingMessageIndex !== -1) {
            const existingMessage = messages[existingMessageIndex];
    
            // Check if the messageHash has changed and the message is currently rendered
            const isRendered = checkIfRendered(state, chatId, id);  // Replace with your actual check
    
            if (existingMessage.messageHash !== messageHash && isRendered) {
              // If the messageHash is different and the message is rendered, update the message
              messages[existingMessageIndex] = lastSentMessage;
            }
          } else if (isFreshlyCreated) {
            // If the message doesn't exist and it's freshly created, insert it
            messages.push(lastSentMessage);
          }

          const uniqMessages = lodashUniqBy(messages, 'id');
    
          // Sort the messages by createdAt
          state.directChatMessage[chatId] = lodashSortBy(uniqMessages, (m) => getDirectSortKey(m));
        }
      }
    });

    builder.addCase(loadOlderWsChatMessages.fulfilled, (state, action) => {    
      if (action.payload) {
        const dataToAddInStart = action.payload as IWSMessage[]
        const chatId = dataToAddInStart[0].chatId
        // Ensure `state.directChatMessage[chatId]` exists, or initialize it as an array if not
        if (!state.WsChatMessage[chatId]) {
          state.WsChatMessage[chatId] = [];
        }

        const normalized = dataToAddInStart.map(normalizeWsMessage);
        const mergedArray = [...normalized, ...state.WsChatMessage[chatId]]

        // Remove duplicate messages by unique id
        const uniqueMessages = lodashUniqBy(mergedArray, "id");

        state.WsChatMessage[chatId] =  lodashSortBy(
          uniqueMessages,
          (m) => getWsSortKey(m)
        );
      }
    });
    builder.addCase(loadOlderDirectChatMessages.fulfilled, (state, action) => {    
      if (action.payload) {
        const dataToAddInStart = action.payload as IDirectMessage[]
        const chatId = dataToAddInStart[0].chatId
        // Ensure `state.directChatMessage[chatId]` exists, or initialize it as an array if not
        if (!state.directChatMessage[chatId]) {
          state.directChatMessage[chatId] = [];
        }

        const mergedArray = [...dataToAddInStart, ...state.directChatMessage[chatId]]

        // Remove duplicate messages by unique id
        const uniqueMessages = lodashUniqBy(mergedArray, "id");

        state.directChatMessage[chatId] =  lodashSortBy(uniqueMessages, (m) => getDirectSortKey(m));
      }
    });

    builder.addCase(setDirectChatReplyMessageReference.fulfilled, (state, action) => {
      const directChatReplyMessageReferenceData = action.payload as IDirectChatReplyMessageReference;
      state.directChatReplyMessageReferenceData[directChatReplyMessageReferenceData.chatId] = {...directChatReplyMessageReferenceData};
    });

    builder.addCase(emptyDirectChatReplyMessageReference.fulfilled, (state, action) => {
      const chatId = action.payload as string;
      //@ts-ignore ignore the error
      state.directChatReplyMessageReferenceData[chatId]= {};
    });

    builder.addCase(setUserDirectChatLastSeenMessages.fulfilled, (state, action) => {
      const lastSeenObj = action.payload as IDirectChatUserLastSeen;
      state.directChatLastSeenData[lastSeenObj.chatId]= {...lastSeenObj};
    });
   
    builder.addCase(setUserWsChatLastSeenMessages.fulfilled, (state, action) => {
      const lastSeenObj = action.payload as any;
       state.WsChatLastSeenData = {
        ...state.WsChatLastSeenData,
        [lastSeenObj?.chatId]: { ...lastSeenObj }
      };
    });

    builder.addCase(setUserDirectChatLastSeenMessageZero.fulfilled, (state, action) => {
      const chatId = action.payload as string;
      state.directChatLastSeenData[chatId].unSeenCount = 0;
    });
    builder.addCase(setUserWsChatLastSeenMessageZero.fulfilled, (state, action) => {
      const chatId = action.payload as string;
      if(state.WsChatLastSeenData[chatId]?.unSeenCount){
        state.WsChatLastSeenData[chatId].unSeenCount = 0;
      }
    });

    builder.addCase(incrementDirectChatUnSeenMessageCountNumber.fulfilled, (state, action) => {
      const chatId = action.payload as string;
      state.directChatLastSeenData[chatId].unSeenCount = state?.directChatLastSeenData[chatId]?.unSeenCount + 1;

    });
   
    builder.addCase(incrementWsChatUnSeenMessageCountNumber.fulfilled, (state, action) => {
      const {chatId, messageid} = action.payload;
      let lastdata = {
        ...state.WsChatLastSeenData,
       [chatId] :  {...state?.WsChatLastSeenData[chatId],unSeenCount : state?.WsChatLastSeenData[chatId]?.unSeenCount  ? state?.WsChatLastSeenData[chatId]?.unSeenCount + 1 : 1  }
      }
      if(!state?.newMessagesIDList?.includes(messageid)){
        state.WsChatLastSeenData = lastdata;
        state.newMessagesIDList = [...state.newMessagesIDList,messageid];
      }

    });

    builder.addCase(updateDirectMessageList.fulfilled, (state, action) => {
      const data = action.payload as IDirectMessageListAppend;


      // 1) Merge existing array with the new array
      const mergedArray = [
        ...state.directChatMessage[data.chatId],
        ...data.data,
      ];
    
      const dedupedMap = new Map();
      for (const msg of mergedArray) {
        dedupedMap.set(msg.id, msg); 
        // If `msg.id` already exists, it gets replaced
        // with the most recent occurrence
      }
    
      // 3) Convert Map back to an array
      const uniqueArray = Array.from(dedupedMap.values());
    
      // If `createdAt` is numeric, ascending might look like:
      uniqueArray.sort((a, b) => a.createdAt - b.createdAt);
    
      // 5) Update state
      // state.directChatMessage[data.chatId] = uniqueArray;
      state.directChatMessage[data.chatId] = lodashSortBy(uniqueArray, (m) => getDirectSortKey(m));
    });

  },
});

export default slice.reducer;

export const  {
  scrollToChatMessageId,
  updateLastSeenAt,
  updateWsLastSeenAt,
  setDirectChatInfoOldFetched,
  setWsChatInfoOldFetched,
  setDirectChatInfoNewFetched,
  setDirectChatInfoInitialFetchStatusTrue,
  setWsChatInfoInitialFetchStatusTrue,
  setDirectMessageInSideBarAndMessages,
  setAllDirectMessageSideBar,
  addMessagesToDirectChat,
  updateMessagesToDirectChat,
  addMessagesToWsChat,
  updateMessagesToWsChat,
  setAllWorkspaceSideBar,
  updateSingleWorkspaceSideBar
} = slice.actions
