/* eslint-disable @typescript-eslint/no-explicit-any */

// ** Redux Imports
import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

import Service from "src/Services/workspace.service";

// ** Types Imports
import {
  IWorkspaceDropdown,
  IWorkspace,
  IWorkspaceFile,
  IWorkspaceFileUpload,
  IPoll,
  IBrandAssets,
  IWorkspaceAgenda,
  AnnotationComment,
  IWorkspacePollParams,
  IWSChatData,
} from "src/types/workspace";

interface InitialState {
  dropdownWorkspaces: IWorkspaceDropdown[];
  workspaces: IWorkspace[];
  workspace: IWorkspace;
  selectedWorkspace: IWorkspace;
  workspaceFolders: any;
  workspaceFiles: IWorkspaceFile[];
  polls: IPoll[] | [];
  folderPolls: IPoll[] | [];
  pollsData: IPoll;
  pollIsEnded: boolean;
  workspace_file: IWorkspaceFile;
  brand_assets: IBrandAssets[];
  comments: AnnotationComment[];
  agenda: IWorkspaceAgenda;
  recentViewedFiles: any,
  recentUpdatedFiles: any,
  total: number;
  status: "pending" | "error" | "success" | "idle";
  menuStatus: "pending" | "error" | "success" | "idle";
  recentTabStatus: "pending" | "error" | "success" | "idle";
  filesTabStatus: "pending" | "error" | "success" | "idle";
  foldersStatus: "pending" | "error" | "success" | "idle";
  annotationCommentStatus: "pending" | "error" | "success" | "idle";
  brandAssetStatus: "pending" | "error" | "success" | "idle";
  commentStatus: "pending" | "error" | "success" | "idle";
  highlightCommentId?: string;
  sportsPlayData?: any;
  workspaceRoomToken: string;
  workspaceStorageRoomId: string;    // this is coming from local storage incase of page refresh
  toggleVideoSharing: boolean;
  toggleScreenSharing: boolean;
  screenSharingUser: {};
  screenSharingRef: any;
  currentChatWSDataLoadingStatus: "pending" | "error" | "success" | "idle",
  currentChatWSData: IWSChatData;
  handleAllWorkspaceStatus: "pending" | "error" | "success" | "idle",
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}

export const fetchAction = createAsyncThunk(
  "workspace/fetch",
  async (
    { id, params }: { id: string; params?: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handlefoldersStatus("pending"));
    try {
      const response = await Service.getById(id, params);
      dispatch(slice.actions.handlefoldersStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handlefoldersStatus("error"));
      return error.response.data;
    }
  }
);

export const fetchChatWSAction = createAsyncThunk(
  "currentChatWS/fetch",
  async (
    { id }: { id: string }, { dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleChatWsDataLoadingStatus("pending"));
    try {
      const response = await Service.getWsChatDataById(id);
      dispatch(slice.actions.handleChatWsDataLoadingStatus("success"));
      return response.data.data;
    } catch (error: any) {
      toast.error('Unable to fetch workspace data for chat');
      dispatch(slice.actions.handleChatWsDataLoadingStatus("error"));
      return error.response.data;
    }
  }
);

export const fetchAllAction = createAsyncThunk(
  "workspace/fetchAll",
  async (query: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleAllWorkspaceStatus("pending"));
    try {
      const response = await Service.getAllWorkspaces(query);
      dispatch(slice.actions.handleAllWorkspaceStatus("success"));
      return response.data.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleAllWorkspaceStatus("error"));
      return error.response.data;
    }
  }
);

export const fetchAllActionForDropdown = createAsyncThunk(
  "workspace/dropdown/fetchAll",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleMenuStatus("pending"));

    try {
      const response = await Service.getAllForDropdown();
      dispatch(slice.actions.handleMenuStatus("success"));

      dispatch(slice.actions.handleDropdownWorkspace(response?.data?.data?.result));
      return response.data.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleMenuStatus("error"));

      return error.response.data;
    }
  }
);

// ** Add workspace
export const addAction = createAsyncThunk(
  "workspace/add",
  async (
    data: { [key: string]: number | string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.add(data);
      toast.success("Workspace Created Successfully!");
      dispatch(slice.actions.handleStatus("success"));
      dispatch(fetchAllActionForDropdown({}));
      return response.data;

    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Join workspace (Get Auth Token)
export const joinRoomGetToken = createAsyncThunk(
  "workspace/join",
  async (
    data: { roomId: string; role: string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.join(data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Cannot Join Room!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Update workspace
export const updateAction = createAsyncThunk(
  "workspace/update",
  async (
    data: { [key: string]: number | string }, { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.update(data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** create workspace Folder
export const createFolderAction = createAsyncThunk(
  "workspace_folder/add",
  async (
    data: { [key: string]: number | string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.createFolder(data);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(fetchAction({ id: getState().Workspace.workspace._id }));
      toast.success(response.data.message || "Folder Created Successfully!");
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** update workspace Folder
export const updateFolderAction = createAsyncThunk(
  "workspace_folder/update",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.updateFolder(id, data);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(fetchAction({ id: getState().Workspace.workspace._id }));
      toast.success("Folder Renamed Successfully!");
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** delete workspace Folder
export const deleteFolderAction = createAsyncThunk(
  "workspace_folder/delete",
  async (id: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.deleteFolder(id);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(fetchAction({ id: getState().Workspace.workspace._id }));
      toast.success(response.data.message);
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** delete workspace 
export const deleteWorkspaceAction = createAsyncThunk(
  "workspace/delete",
  async (id: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.delete(id);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
      dispatch(fetchAllActionForDropdown({}));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);



// ** Favourite Folder
export const favouriteFolderAction = createAsyncThunk(
  "workspace_folder/favourite",
  async (
    data: { [key: string]: number | string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.favouriteFolder(data);
      dispatch(fetchAction({ id: getState().Workspace.workspace._id }));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** get workspace File By Id

export const fetchFileAction = createAsyncThunk(
  "workspace_file/fetch",
  async (id: string, { dispatch, getState }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getFileById(id);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

export const fetchFilesByWorkspaceIdAction = createAsyncThunk(
  "workspace_file_by_workspace_id/fetch",
  async (data: { id: string, page?: number, limit?: number, query: string }, { dispatch, getState }: Redux) => {
    dispatch(slice.actions.handleFilesTabStatus("pending"));
    try {
      const response = await Service.getFilesByWorkspaceId(data);
      dispatch(slice.actions.handleFilesTabStatus("success"));
      return response.data.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleFilesTabStatus("error"));
      return error.response.data;
    }
  }
);

// ** delete workspace File By Id

export const deleteFileAction = createAsyncThunk(
  "workspace_file/delete",
  async (id: string, { dispatch, getState }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.deleteFileById(id);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(
        GetRecentViewsFilesByWorkspaceIdAction({
          workspaceId: getState().Workspace.workspace._id,
          searchText: '',
        })
      );

      dispatch(fetchAction({ id: getState().Workspace.workspace._id }));
      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);
// ** update workspace File By Id

export const updateFileAction = createAsyncThunk(
  "workspace_file/update",
  async (
    { id, data }: { id: string; data: { name: string } },
    { dispatch, getState }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.updateFileById(id, data);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(fetchAction({ id: getState().Workspace.workspace._id }));
      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** SportsPlay

export const sportsPlayAction = createAsyncThunk(
  "sportsPlayAction",
  async (
  ) => {
    try {
      const response = await Service.getAllSportsPlay();
      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

export const saveSportsPlayAction = createAsyncThunk(
  "saveSportsPlayAction",
  async (data: { meta: any, playId: string, strategyName: string, strategyDescription: string }, { getState, dispatch }: Redux) => {
    try {
      const response = await Service.saveSportsPlay(data);
      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

// ** add Sports File Action
export const addSportsFileAction = createAsyncThunk(
  'Sportsfile/add',
  async (data: { name: string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
      const response = await Service.addSportsFile(data);
      toast.success("Play created successfully")
      dispatch(slice.actions.handleStatus('success'))
      dispatch(fetchAction({ id: response.data.data.workspaceId }));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!")
      dispatch(slice.actions.handleStatus('error'))
    }
  }
)

// ** upload workspace File
export const uploadFileAction = createAsyncThunk(
  "workspace_file/add",
  async (
    { workspace_name, workspace_id, folder_name, file }: IWorkspaceFileUpload,
    { getState, dispatch }: Redux
  ) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await Service.uploadFile(
        workspace_name,
        workspace_id,
        folder_name,
        formData
      );
      return response.data.data.file;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Add campaign files to workspace (POST /workspace/campaign/files)
export const addCampaignFilesToWorkspaceAction = createAsyncThunk(
  "workspace/campaign/files/add",
  async (
    body: {
      socialStrategyCampaignId: string;
      files: Array<{ name: string; size: number; type: string; url: string }>;
    },
    { rejectWithValue }: { rejectWithValue: any }
  ) => {
    try {
      const response = await Service.addCampaignFilesToWorkspace(body);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || error);
    }
  }
);

//// add File Data After Uploading file to S3
export const addFileDataAction = createAsyncThunk(
  "workspace_file_data/add",
  async (
    data: { [key: string]: number | string | boolean },
    { getState, dispatch }: Redux
  ) => {
    try {
      const isNavigate = data?.isNavigate;
      delete data?.isNavigate;
      const response = await Service.addFileData(data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Favourite File
export const favouriteFileAction = createAsyncThunk(
  "workspace_file_favourite/add",
  async (id: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.favouriteFile(id);
      dispatch(fetchAction({ id: getState().Workspace.workspace._id }));
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** GET ALL Polls
export const fetchAllPollsAction = createAsyncThunk(
  "workspace_poll/fetchAllPolls",

  async (
    params: IWorkspacePollParams,
    { dispatch }: { dispatch: Dispatch }
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getAllPolls(params);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data.data;
    }
  }
);

// ** GET Polls By Id
export const fetchPollByIdAction = createAsyncThunk(
  "workspace_poll/fetchById",
  async (id: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getPollById(id);

      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data.data;
    }
  }
);

// ** ADD Polls
export const addPollAction = createAsyncThunk(
  "workspace_poll/add",
  async (
    data: { [key: string]: number | string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.addPoll(data);
      dispatch(slice.actions.handleStatus("success"));
      const currentFolderPolls = getState().Workspace.folderPolls || [];
      dispatch(handleSetWorkspacePollFolder([response.data.data, ...currentFolderPolls]));
      await dispatch(fetchAllPollsByWorkspaceId({ id: data.workspaceId }));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** ADD Polls Answer
export const addPollAnswerAction = createAsyncThunk(
  "workspace_poll_answer/add",
  async (
    data: { [key: string]: number | string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.addVoteToPoll(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success("Poll Answered Created Successfully!");
      return response;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data.data;
    }
  }
);

export const updatePollAnsAction = createAsyncThunk(
  "workspace_poll/update",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.updatePollAnsCount(id, data);
      toast.success("Workspace Created Successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);
export const endPoll = createAsyncThunk(
  "workspace_poll/end",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.endPoll(id, data);
      toast.success("Poll modified Successfully !");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;

    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);
// ***** BRAND ASSETS ACTIONS *****

export const fetchBrandAssetsAction = createAsyncThunk(
  "get_brand_assets/fetchAll",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleBrandStatus("pending"));
    try {
      const response = await Service.getBrandAssets();
      dispatch(slice.actions.handleBrandStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleBrandStatus("error"));
      return error.response.data;
    }
  }
);

export const fetchAllPollsByWorkspaceId = createAsyncThunk(
  "polls/fetchAllPollsByWorkspaceId",
  async (data: any, { getState, dispatch }: Redux) => {
    try {
      const response = await Service.getAllPollsByWorkspaceId(data);
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);



// ** Add Brand Assets **
export const addBrandAssetsAction = createAsyncThunk(
  "brand_assets/add",
  async (data: IBrandAssets, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.addBrandAssets(data);
      toast.success("Brand Asset added Successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

export const updateBrandAssetsAction = createAsyncThunk(
  "brand_assets/update",
  async (
    { id, data }: { id: string; data: IBrandAssets },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.updateBrandAssets(id, data);
      toast.success("Brand Asset updated Successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

export const deleteBrandAssetsAction = createAsyncThunk(
  "brand_assets/delete",
  async (id: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.deleteBrandAssets(id);
      toast.success("Brand Asset deleted Successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// // WORKSPACE FILE COMMENTS AACTIONS
export const fetchFileCommentsAction = createAsyncThunk(
  "comment/fetchAll",
  async (id: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleAnnotationCommentsStatus("pending"));
    try {
      const response = await Service.getFileComments(id);
      dispatch(slice.actions.handleAnnotationCommentsStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleAnnotationCommentsStatus("error"));
      return error.response.data;
    }
  }
);

// ** Add File Comments
export const addCommentAction = createAsyncThunk(
  "comment/add",
  async ({ data }: { data: any }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleAnnotationCommentsStatus("pending"));
    try {
      const response = await Service.addComment(data);
      dispatch(slice.actions.handleAnnotationCommentsStatus("success"));
      dispatch(fetchFileAction(getState().Workspace.workspace_file._id));
      dispatch(
        fetchFileCommentsAction(getState().Workspace.workspace_file._id)
      );
      toast.success("Annotation added successfully");
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleAnnotationCommentsStatus("error"));
      return error.response.data;
    }
  }
);

// ** delete File Comments
export const deleteCommentAction = createAsyncThunk(
  "comment/delete",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleAnnotationCommentsStatus("pending"));
    try {
      const response = await Service.deleteComment(id, data);
      dispatch(slice.actions.handleAnnotationCommentsStatus("success"));
      dispatch(fetchFileAction(getState().Workspace.workspace_file._id));
      dispatch(
        fetchFileCommentsAction(getState().Workspace.workspace_file._id)
      );
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleAnnotationCommentsStatus("error"));
      return error.response.data;
    }
  }
);

// ** update file comment **
export const updateAnnotationCommentAction = createAsyncThunk(
  "comment/update",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleAnnotationCommentsStatus("pending"));
    try {
      const response = await Service.updateAnnotationComment(id, data);
      dispatch(slice.actions.handleAnnotationCommentsStatus("success"));
      dispatch(fetchFileAction(getState().Workspace.workspace_file._id));
      dispatch(
        fetchFileCommentsAction(getState().Workspace.workspace_file._id)
      );
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleAnnotationCommentsStatus("error"));
      return error.response.data;
    }
  }
);

// ** Add File Comments Reply
export const addCommentReplyAction = createAsyncThunk(
  "comment_reply/add",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleAnnotationCommentsStatus("pending"));
    try {
      const response = await Service.addCommentReply(id, data);
      dispatch(slice.actions.handleAnnotationCommentsStatus("success"));
      dispatch(
        fetchFileCommentsAction(getState().Workspace.workspace_file._id)
      );
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleAnnotationCommentsStatus("error"));
      return error.response.data;
    }
  }
);

// ** Delete File Comments Reply
export const deleteCommentReplyAction = createAsyncThunk(
  "comment_reply/delete",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleAnnotationCommentsStatus("pending"));
    try {
      const response = await Service.deleteCommentReply(id, data);
      dispatch(slice.actions.handleAnnotationCommentsStatus("success"));
      dispatch(
        fetchFileCommentsAction(getState().Workspace.workspace_file._id)
      );
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleAnnotationCommentsStatus("error"));
      return error.response.data;
    }
  }
);

// ** Delete File Comments Reply
export const highlightAnnotationComment = createAsyncThunk(
  "highlight/comment",
  async ({ id }: { id: string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("success"));
    return id;
  }
);

// ** Add File Comments like
export const addCommentLikeAction = createAsyncThunk(
  "like/add",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleAnnotationCommentsStatus("pending"));
    try {
      const response = await Service.addCommentLike(id, data);
      dispatch(slice.actions.handleAnnotationCommentsStatus("success"));
      dispatch(
        fetchFileCommentsAction(getState().Workspace.workspace_file._id)
      );
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleAnnotationCommentsStatus("error"));
      return error.response.data;
    }
  }
);

/// Workspace Agenda API
export const fetchAgendaByWorkspaceIdAction = createAsyncThunk(
  "workspace_agenda/fetch",
  async (id: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getAgendaByWorkspaceId(id);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

export const updateWorkspaceAgendaAction = createAsyncThunk(
  "workspace_agenda/update",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.updateWorkspaceAgenda(id, data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** invite memeber workspace
export const inviteWorkspaceAction = createAsyncThunk(
  "workspacesession/invite",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.inviteWorkspaceMembers(id, data);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(fetchAction({ id: getState().Workspace.workspace._id }));
      toast.success(response.data.message);
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** change workpace memeber role 
export const changeWorkspaceMemberRole = createAsyncThunk(
  "workspacesession/change-role",
  async (
    { id, newRole, memberId }: { id: string; newRole: string, memberId: string },
    { getState, dispatch }: Redux
  ) => {
    try {
      const response = await Service.changeMemberRole(id, { newRole, memberId });
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);




// get agenda by workspace id for dropdown
export const fetchAgendaByWorkspaceIdForDropdownAction = createAsyncThunk(
  "workspacefile/workspace/agenda/fetch",
  async (data: { workspaceId: string, searchText?: string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getAgendaByWorkspaceIdForDropdwon(data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

export const GetRecentViewsFilesByWorkspaceIdAction = createAsyncThunk(
  "/workspacefileview/workspace/recentViwedFiles",
  async (data: { workspaceId: string; searchText: string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleRecentTabStatus("pending"));
    try {
      const response = await Service.GetRecentViewsFilesByWorkspaceId(data);
      dispatch(slice.actions.handleRecentTabStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleRecentTabStatus("error"));
      return error.response.data;
    }
  }
);

export const createRecentViewFileAction = createAsyncThunk(
  "/workspacefileview",
  async (body: any, { getState, dispatch }: Redux) => {
    try {
      const response = await Service.createRecentViewFile(body);
      if (body?.workspaceId) dispatch(GetRecentViewsFilesByWorkspaceIdAction(body));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
export const GetRecentUpdatedFilesByWorkspaceIdAction = createAsyncThunk(
  "/workspacefileview/workspace/recentUpdatedFiles",
  async (data: { workspaceId: string, searchText: string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleRecentTabStatus("pending"));
    try {
      const response = await Service.GetRecentUpdatedFilesByWorkspaceId(data);
      dispatch(slice.actions.handleRecentTabStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleRecentTabStatus("error"));
      return error.response.data;
    }
  }
);


export const slice = createSlice({
  name: "workspace",
  initialState: {
    dropdownWorkspaces: [],
    workspaces: [],
    workspace: {},
    workspaceFolders: [],
    workspaceFiles: [],
    polls: [],
    folderPolls: [], //polls to show in workspace folder
    workspace_file: {},
    brand_assets: [],
    comments: {},
    agenda: {},
    recentViewedFiles: [],
    recentUpdatedFiles: [],
    selectedWorkspace: {},
    total: 0,
    highlightCommentId: null,
    sportsPlayData: {},
    toggleVideoSharing: false,
    toggleScreenSharing: false,
    pollIsEnded: false,
    screenSharingUser: null,
    screenSharingRef: null,
    pollsData: null,
    // Room Token is no longer persisted to force a fresh join token each time
    workspaceRoomToken: "",
    workspaceStorageRoomId: localStorage.getItem("workspaceRoom")
      ? JSON.parse(localStorage.getItem("workspaceRoom")).workspaceId
      : "",   // this is coming from local storage incase of page refresh
    // WS chat messages
    currentChatWSDataLoadingStatus: 'idle',
    currentChatWSData: {}
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
    handleMenuStatus: (state, action) => {
      state.menuStatus = action.payload;
    },
    handleFilesTabStatus: (state, action) => {
      state.filesTabStatus = action.payload;
    },
    handleRecentTabStatus: (state, action) => {
      state.recentTabStatus = action.payload;
    },
    handleCommentStatus: (state, action) => {
      state.commentStatus = action.payload;
    },
    handlefoldersStatus: (state, action) => {
      state.foldersStatus = action.payload;
    },
    handleAnnotationCommentsStatus: (state, action) => {
      state.annotationCommentStatus = action.payload;
    },
    handleSetWorkspaceFolder: (state, action) => {
      return { ...state, workspaceFolders: action.payload };
    },
    handleSetWorkspacePollFolder: (state, action) => {
      return { ...state, folderPolls: action.payload };
    },
    handleEmptyWorkspace: (state) => {
      state.workspaceFolders = []
      // @ts-ignore
      state.workspace = {}
    },
    handleRemoveWorkspaceRoom: (state) => {
      localStorage.removeItem("workspaceRoom");
      return { ...state, workspace: null, workspaceRoomToken: "", workspaceFolders: [], workspaceFiles: [], workspaceStorageRoomId: "" };
    },
    setWorkspaceStorageRoomId: (state, action) => {
      return { ...state, workspaceStorageRoomId: action.payload };
    },
    handleWorkpaceVideoSharing: (state, action) => {
      return { ...state, toggleVideoSharing: action.payload };
    },
    handleWorkpaceScreenSharing: (state, action) => {
      return { ...state, toggleScreenSharing: action.payload };
    },
    handleScreenSharingUser: (state, action) => {
      return { ...state, screenSharingUser: action.payload };
    },
    handlePollsDataEmpty: (state) => {
      return { ...state, pollsData: null };
    },
    handlePollisEnded: (state, action) => {
      return { ...state, pollIsEnded: action.payload };
    },
    handleScreenSharingRef: (state, action) => {
      return { ...state, screenSharingRef: action.payload };
    },
    handleBrandStatus: (state, action) => {
      state.brandAssetStatus = action.payload;
    },
    handleDropdownWorkspace: (state, action) => {
      state.dropdownWorkspaces = action.payload;
    },
    handleChatWsDataLoadingStatus: (state, action) => {
      state.currentChatWSDataLoadingStatus = action.payload;
    },
    handleAllWorkspaceStatus: (state, action) => {
      state.handleAllWorkspaceStatus = action.payload;
    },

  },
  extraReducers: (builder) => {
    builder.addCase(fetchAllAction.fulfilled, (state, action) => {
      const { result, count } = action.payload;
      state.workspaces = result || [];
      state.total = count || 0;
    });
    builder.addCase(fetchFilesByWorkspaceIdAction.fulfilled, (state, action) => {
      const { result, count } = action.payload;
      state.workspaceFiles = result || [];
      state.total = count || 0;
    });
    builder.addCase(fetchAllActionForDropdown.fulfilled, (state, action) => {
      const { result, count } = action.payload;
      state.dropdownWorkspaces = result || [];
    });
    builder.addCase(fetchAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.workspace = data?.session?._id ? data.session : (data?.isDeleted ? data : {});
      state.workspaceFolders = data?.folders || [];
      state.comments = []
    });

    // Files Fetch Action
    builder.addCase(fetchFileAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.workspace_file = data || {};
    });

    // Polls Fetch Action
    builder.addCase(fetchAllPollsAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.polls = data.result || [];
      state.total = data.result.length || 0;
    });

    // Poll By Id Fetch Action
    builder.addCase(fetchPollByIdAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.pollsData = data || {};
    });

    builder.addCase(addPollAnswerAction.fulfilled, (state, action) => {
    });

    // BRAND ASSETS
    builder.addCase(fetchBrandAssetsAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.brand_assets = data.result || [];
      state.total = data.result.length || 0;
    });

    // Workspace Agenda
    builder.addCase(
      fetchAgendaByWorkspaceIdAction.fulfilled,
      (state, action) => {
        const { data } = action.payload;
        state.agenda = data.entities[0] || [];
      }
    );

    // Fetch File Annotations
    builder.addCase(fetchFileCommentsAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.comments = data?.annotations || [];
    });

    // Highlight Annotations
    builder.addCase(highlightAnnotationComment.fulfilled, (state, action) => {
      const payload = action.payload;
      state.highlightCommentId = payload;
    });
    //sportsPlayAction
    builder.addCase(sportsPlayAction.fulfilled, (state, action) => {
      const payload = action.payload?.data;
      state.sportsPlayData = payload;
    });

    // Join Workspace Get Auth Token
    builder.addCase(joinRoomGetToken.fulfilled, (state, action) => {
      const { data } = action.payload;
      const workspaceId = !state.selectedWorkspace._id
        ? state.workspace._id
        : state.selectedWorkspace._id;

      if (workspaceId) {
        localStorage.setItem(
          "workspaceRoom",
          JSON.stringify({ workspaceId })
        );
      }
      state.workspaceRoomToken = data.token;
    });
    // get agenda by workspace id for dropdown
    builder.addCase(fetchAgendaByWorkspaceIdForDropdownAction.fulfilled,
      (state, action) => {
        const { data } = action.payload;
        state.agenda = data || [];
      }
    );
    builder.addCase(GetRecentViewsFilesByWorkspaceIdAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.recentViewedFiles = data?.result?.files || [];
    });

    builder.addCase(GetRecentUpdatedFilesByWorkspaceIdAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.recentUpdatedFiles = data?.result || [];
    });

    builder.addCase(fetchAllPollsByWorkspaceId.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.folderPolls = data?.result || [];
    });
    // get current Chat Ws details
    builder.addCase(fetchChatWSAction.fulfilled, (state, action) => {
      const currentChatWSData = action.payload;
      state.currentChatWSData = currentChatWSData;
    });

  },
});

export const {
  handleWorkpaceVideoSharing,
  handleWorkpaceScreenSharing,
  handleRemoveWorkspaceRoom,
  handleSetWorkspaceFolder,
  handleSetWorkspacePollFolder,
  handleEmptyWorkspace,
  handleScreenSharingUser,
  handleScreenSharingRef,
  handlePollisEnded,
  handlePollsDataEmpty,
  setWorkspaceStorageRoomId
} = slice.actions;

export default slice.reducer;
