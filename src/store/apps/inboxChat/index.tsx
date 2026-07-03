import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import InboxChatServices from "../../../Services/inbox-chat.service";

interface GlobalState {
  inboxUsers: any[];
  inboxChats: any[];
  groupChats: any[];
  inboxMessages: [];
  groupInfo: any;
  userInfoForDirectChat: any;
  totalChats: 0;
  attachChatListListener: boolean;
  status: "pending" | "error" | "success" | "idle";
  folderStatus: "pending" | "error" | "success" | "idle";
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}

export const getInboxChats = createAsyncThunk(
  "user_inbox_chats",
  async (params: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleAllInboxChats(params));
  }
);
export const emptyInboxChats = createAsyncThunk(
  "user_group_chats",
  async (params: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleEmptyInboxChats([]));
  }
);
export const getChatGroups = createAsyncThunk(
  "user_group_chats",
  async (params: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleChatGroups(params));
  }
);
export const emptyChatGroups = createAsyncThunk(
  "user_group_chats",
  async (params: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleEmptyChatGroups([]));
  }
);
export const getCurrentUserChat = createAsyncThunk(
  "current_user_chat",
  async (params: any, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await InboxChatServices.getCurrentInboxChats(
        params?.params,
        params?.pagination
      );
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);
export const getCurrentGroupInfo = createAsyncThunk(
  "current_group_info",
  async (params: any, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await InboxChatServices.getCurrentGroupInfo(params);
      dispatch(slice.actions.handleStatus("success"));
      return response?.data?.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);
export const saveCurrentGroupInfo = createAsyncThunk(
  "save_current_group_info",
  async (payload: any, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleCurrentGroupInboxDetails(payload));
  }
);
export const getMyWorkspaces = createAsyncThunk(
  "current_workspaces",
  async (params: any, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await InboxChatServices.getMyWorkspaces();
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);
export const getCurrentWorkspaceGroupMembersInfo = createAsyncThunk(
  "current_workspace_group_members_info",
  async (params: any, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response =
        await InboxChatServices.getCurrentWorkspaceGroupMembersInfo(params);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);
export const getCurrentWorkspaceFolderInfo = createAsyncThunk(
  "current_workspace_folder_info",
  async (params: any, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatusForFolders("pending"));
    try {
      const response = await InboxChatServices.getCurrentWorkspaceFolderInfo(
        params
      );
      dispatch(slice.actions.handleStatusForFolders("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatusForFolders("error"));
    }
  }
);
export const getCurrentSubSpaceGroupMembersInfo = createAsyncThunk(
  "current_subspace_group_members_info",
  async (params: any, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response =
        await InboxChatServices.getCurrentSubSpaceGroupMembersInfo(params);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);
// ** Add message
export const addMessageOfChat = createAsyncThunk(
  "inbox_message_add",
  async (
    data: { [key: string]: number | string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await InboxChatServices.add(data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);
// ** Edit message
export const editMessageOfChat = createAsyncThunk(
  "inbox_message_edit",
  async (
    data: { [key: string]: number | string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await InboxChatServices.edit(data?.payload, data?.id);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);
// ** Toggle message like
export const addLikeToMessageInChat = createAsyncThunk(
  "inbox_message_like",
  async (
    data: { [key: string]: number | string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await InboxChatServices.toggleLike(data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);
// Create Subspace
export const createSubspaceAction = createAsyncThunk(
  "createSubspaceAction",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await InboxChatServices.createSubspace(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response?.data?.message);
      return response?.data?.data;
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Update Subspace
export const updateSubspaceAction = createAsyncThunk(
  "updateSubspaceAction",
  async (payload: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await InboxChatServices.editSubspace(payload);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Delete Subspace
export const deleteSubspaceAction = createAsyncThunk(
  "deleteSubspaceAction",
  async (params: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await InboxChatServices.deleteSubspace(params?.id);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Firebase direct chat save userInfo of selected user
export const saveUserForOneToOneChat = createAsyncThunk(
  "saveUserForOneToOneChat",
  async (userInfo: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleCurrentInboxDirectChatUserDetails(userInfo));
  }
);
// Firebase direct chat save userInfo of selected user
export const saveInfoForChatListListener = createAsyncThunk(
  "saveInfoForChatListListener",
  async (params: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleConnectionInfoForFirebaseListener(params));
  }
);

export const slice = createSlice({
  name: "inboxChat",
  initialState: {
    inboxUsers: [],
    inboxChats: [],
    groupChats: [],
    inboxMessages: [],
    groupInfo: {},
    userInfoForDirectChat: {},
    totalChats: 0,
    attachChatListListener: false,
  } as GlobalState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
    handleStatusForFolders: (state, action) => {
      state.folderStatus = action.payload;
    },
    handleInboxUsers: (state, action) => {
      return {
        ...state,
        inboxUsers: action.payload,
      };
    },
    handleAllInboxChats: (state, action) => {
      let newUpdatedChatList = [];
      if (!state.inboxChats || state.inboxChats.length === 0) {
        // If the current chat list is empty, return the new chat list as is
        newUpdatedChatList = [...action.payload];
      } else {
        // Process each new chat in the received chat list
        const updatedChatList = [...state.inboxChats];

        action.payload.forEach((newChat) => {
          const index = updatedChatList.findIndex(
            (chat) => chat.id === newChat.id
          );

          if (index !== -1) {
            // If the chat already exists in the current chat list, move it to the top
            updatedChatList.splice(index, 1);
          }
          // Add the new chat to the beginning of the list
          updatedChatList.unshift(newChat);
        });

        newUpdatedChatList = updatedChatList.sort(
          (a, b) => b.updatedAt - a.updatedAt
        );
      }
      return {
        ...state,
        inboxChats: newUpdatedChatList,
      };
    },
    handleEmptyInboxChats: (state,action)=>{
      return {
        ...state,
        inboxChats: []
      }
    },
    handleChatGroups: (state, action) => {
      let newUpdatedChatList = [];
      if (!state.groupChats || state.groupChats.length === 0) {
        // If the current chat list is empty, return the new chat list as is
        newUpdatedChatList = [...action.payload];
      } else {
        // Process each new chat in the received chat list
        const updatedChatList = [...state.groupChats];

        action.payload.forEach((newChat) => {
          const index = updatedChatList.findIndex(
            (chat) => chat.id === newChat.id
          );

          if (index !== -1) {
            // If the chat already exists in the current chat list, move it to the top
            updatedChatList.splice(index, 1);
          }
          // Add the new chat to the beginning of the list
          updatedChatList.unshift(newChat);
        });

        newUpdatedChatList = updatedChatList.sort(
          (a, b) => b.updatedAt - a.updatedAt
        );
      }
      return {
        ...state,
        groupChats: newUpdatedChatList,
      };
    },
    handleEmptyChatGroups: (state,action)=>{
      return {
        ...state,
        groupChats: []
      }
    },
    handleCurrentInboxChats: (state, action) => {
      return {
        ...state,
        inboxMessages: action.payload.chatInbox,
        totalChats: action.payload.totalChats,
      };
    },
    handleCurrentGroupInboxDetails: (state, action) => {
      return {
        ...state,
        groupInfo: action.payload,
      };
    },
    handleCurrentInboxDirectChatUserDetails: (state, action) => {
      return {
        ...state,
        userInfoForDirectChat: action.payload,
      };
    },
    handleConnectionInfoForFirebaseListener: (state, action) => {
      return {
        ...state,
        attachChatListListener: action.payload,
      };
    },
  },
});

export default slice.reducer;
