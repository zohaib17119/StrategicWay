/* eslint-disable @typescript-eslint/no-explicit-any */

// ** Store Imports
import { useDispatch } from "react-redux";
// ** Types import
import { AppDispatch } from "../../store";

// ** Actions Imports
import {
  addAction,
  updateAction,
  fetchAllAction,
  fetchAction,
  createFolderAction,
  updateFolderAction,
  deleteFolderAction,
  favouriteFolderAction,
  fetchFileAction,
  addFileDataAction,
  favouriteFileAction,
  addPollAction,
  fetchAllPollsAction,
  fetchPollByIdAction,
  updatePollAnsAction,
  fetchBrandAssetsAction,
  addBrandAssetsAction,
  updateBrandAssetsAction,
  deleteBrandAssetsAction,
  addCommentAction,
  addCommentReplyAction,
  deleteCommentAction,
  deleteCommentReplyAction,
  addCommentLikeAction,
  fetchAgendaByWorkspaceIdAction,
  updateWorkspaceAgendaAction,
  fetchFileCommentsAction,
  updateAnnotationCommentAction,
  highlightAnnotationComment,
  deleteFileAction,
  updateFileAction,
  joinRoomGetToken,
  addPollAnswerAction,
  inviteWorkspaceAction,
  fetchAllActionForDropdown,
  fetchAgendaByWorkspaceIdForDropdownAction,
  deleteWorkspaceAction,
  fetchFilesByWorkspaceIdAction,
  GetRecentViewsFilesByWorkspaceIdAction,
  createRecentViewFileAction,
  GetRecentUpdatedFilesByWorkspaceIdAction,
  sportsPlayAction,
  addSportsFileAction,
  saveSportsPlayAction,
  changeWorkspaceMemberRole,
  fetchAllPollsByWorkspaceId,
  fetchChatWSAction,
  endPoll,
  handlePollisEnded,
  addCampaignFilesToWorkspaceAction,

} from "src/store/apps/workspace";
import { useFireStore } from "src/hooks/useFirestore";
import {
  IWorkspaceFileUpload,
  IBrandAssets,
  IWorkspacePollParams,
} from "src/types/workspace";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Conversation } from "src/types/inboxChat";
import { uploadToS3 } from "src/utils/s3";
import { WORKSPACE_TYPES } from "src/constants/workspace";

export const useWorkspace = () => {
  const [params] = useSearchParams();
  const { addDataInFireStore, updateDataInFireStore } = useFireStore();
  const folder_id = params.get("folder_id");
  const navigate = useNavigate();
  const location = useLocation()
  const workSpaceType = params.get('type') || WORKSPACE_TYPES.WORKSPACE;

  // ** Hook
  const dispatch = useDispatch<AppDispatch>();

  const getWorkspaces = async (query: any) => {
    dispatch(fetchAllAction(query));
  };



  // workspace/dropdown
  // // ** Fetch workspaces for events dropdown
  const getWorkspacesForDropdown = async () => {
    dispatch(fetchAllActionForDropdown(dispatch));
  };

  const getWorkspaceById = async (id: string, params?: { sortBy?: string, searchText?: string }) => {
    return dispatch(fetchAction({ id, params }));
  };

  const getCurrentChatWorkspaceById = async (id: string) => {
    return dispatch(fetchChatWSAction({ id }));
  };

  const addCampaignFilesToWorkspace = async (body: {
    socialStrategyCampaignId: string;
    files: Array<{ name: string; size: number; type: string; url: string }>;
  }) => {
    return dispatch(addCampaignFilesToWorkspaceAction(body));
  };

  const createWorkspace = async (data: any, backToCompaign: any) => {
    let redirectToWorkspaceList = data?.redirectToWorkspaceList || null
    delete data?.redirectToWorkspaceList

    return dispatch(addAction({ ...data })).then(async ({ payload }: any) => {
      if (payload?.status === 201) {
        let workspaceMembers = [
          ...data?.coHosts,
          ...data?.speakers,
          ...[payload?.data?.createdBy],
        ];
        let firebasePayload: Conversation = {
          admins: [...data?.coHosts, ...[payload?.data?.createdBy]],
          businessId: payload?.data?.businessId,
          createdBy: payload?.data?.createdBy,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          lastSentMessage: "",
          lastSentSubspaceMessage: "",
          members: null,
          membersId: workspaceMembers,
          type: "workspace",
          chatName: data?.name,
          workspaceId: payload?.data?._id,
          subSpaces: [],
          fileId: "",
          resourceGroupId: "",
          liveRoomId: "",
        };
        let result = await addDataInFireStore(firebasePayload, "chat");
        if (result && result?.id) {
          const updatedData = {
            ...firebasePayload,
            id: result?.id, // Add the generated ID to the data
          };
          await updateDataInFireStore(result?.id, updatedData, "chat");
        }

        if (redirectToWorkspaceList === "UPCOMING") {
          navigate("/campaign/workspace-list?tab=UPCOMING")
        } else if (backToCompaign) {
          navigate(backToCompaign)
        }
        else {
          navigate(workSpaceType !== WORKSPACE_TYPES.MATCHUP ? `/workspacesfile/workspacefiles?id=${payload.data._id}` : `/matchupfile/matchupfiles?id=${payload.data._id}`);
        }
        return payload?.data;
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };

  const updateWorkspace = async (data: any, showToast = true) => {
    let { payload } = await dispatch(updateAction({ ...data }))
    if (showToast) toast.success(payload.message);
  };

  const deleteWorkspace = async (id: string) => {
    return dispatch(deleteWorkspaceAction(id));
  };
  const inviteWorkspaceMember = async (data: any) => {
    dispatch(inviteWorkspaceAction({ ...data }));
  };
  const changeMemberRole = async (data: any) => {
    dispatch(changeWorkspaceMemberRole({ ...data }));
  };

  // createFolderAction
  const createWorkspaceFolder = async (data: any) => {
    return dispatch(createFolderAction({ ...data }));
  };

  const updateWorkspaceFolder = async (id: string, data: any) => {
    return dispatch(updateFolderAction({ id, data }));
  };

  const joinRoom = async (data: { roomId: string; role: string }) => {
    dispatch(joinRoomGetToken(data));
  };

  const deleteWorkspaceFolder = async (id: string) => {
    return dispatch(deleteFolderAction(id));
  };

  // ** Favourite Folder
  const favouriteFolder = async (data: any) => {
    dispatch(favouriteFolderAction({ ...data }));
  };

  // ** Favourite File

  const favouriteFile = async (id: string) => {
    dispatch(favouriteFileAction(id));
  };

  // FILE APIS
  const getFileById = async (id: string) => {
    dispatch(fetchFileAction(id));
  };

  const getFilesByWorkspaceId = async (data: { id: string, page?: number, limit?: number, query: string }) => {
    dispatch(fetchFilesByWorkspaceIdAction(data));
  };

  const deleteFileById = async (id: string) => {
    return dispatch(deleteFileAction(id));
  };

  const updateFileById = async (id: string, data: { name: string, url?: string, size?: number, extension?: string, type?: boolean }) => {
    return dispatch(updateFileAction({ id, data }));
  };

  const getAllSportsPlay = () => {
    return dispatch(sportsPlayAction());
  };

  const saveSportsPlay = (data: { meta: any, playId: string, strategyName: string, strategyDescription: string }) => {
    return dispatch(saveSportsPlayAction(data));
  };

  const addSportsFile = async (data: { name: string }) => {
    return dispatch(addSportsFileAction({ ...data }))
  }

  const uploadFileAndGetData = async ({
    file,
  }: any) => {

    let { data: { source } } = await uploadToS3(file);
    const fileInfo = source?.split(/[#?]/)[0].split(".").pop().trim();

    return {
      name: file?.name,
      size: file?.size,
      extension: `.${fileInfo}`,
      url: source,
      type: null,
    }
  };

  const uploadWorkspaceFile = async ({
    workspace_name,
    workspace_id,
    folder_name,
    file,
    folderId,
    type,
    isNavigate = true
  }: IWorkspaceFileUpload) => {
    let { data: { source } } = await uploadToS3(file);
    const fileInfo = source?.split(/[#?]/)[0].split(".").pop().trim();
    const {
      payload: { data },
    } = await dispatch(
      addFileDataAction({
        name: file?.name,
        size: file?.size,
        extension: `.${fileInfo}`,
        url: source,
        folderId: folderId ? folderId : folder_id,
        workspaceId: workspace_id,
        type: type || null,
        isNavigate
      })
    );



    if (location?.pathname.includes("messages")) {
      toast.success(`${file.name} uploaded to ${workspace_name} workspace ${folder_name} folder`, {
        onClick: () => {
          navigate(`/workspacesfile/workspacefiles?id=${workspace_id}`);
        }
      })
    };
    return data;
  };

  const uploadWorkspaceFileV2 = async ({
    workspace_name,
    workspace_id,
    folder_name,
    file,
    folderId,
    type,
    url = null,
    extension = `.txt`,
    isNavigate = true
  }: IWorkspaceFileUpload) => {
    const {
      payload: { data },
    } = await dispatch(
      addFileDataAction({
        name: file?.name,
        size: file?.size,
        extension: extension,
        url: url,
        folderId: folderId ? folderId : folder_id,
        workspaceId: workspace_id,
        type: type || null,
        isNavigate
      })
    );

    if (location?.pathname.includes("messages")) {
      toast.success(`${file.name} uploaded to ${workspace_name} workspace ${folder_name} folder`, {
        onClick: () => {
          navigate(`/workspacesfile/workspacefiles?id=${workspace_id}`);
        }
      })
    };
    return data;
  };

  // GET ALL POLLS
  const getPolls = async (params: IWorkspacePollParams) => {
    return dispatch(fetchAllPollsAction(params));
  };

  // GET ALL POLLS By Workspace Id
  const getAllPollsByWorkspaceId = async (data: any) => {
    return dispatch(fetchAllPollsByWorkspaceId(data));
  };

  // GET POLL BY ID
  const getPollById = async (id: string) => {
    return dispatch(fetchPollByIdAction(id));
  };

  // CREATE POLL
  const createPoll = async (data: any) => {
    const response = await dispatch(addPollAction({ ...data }));
    const { payload } = response;

    if (payload?.status === 201) {
      const createdPoll = payload.data;
      navigate(`/workspacesfile/workspacepoll?workspace_id=${data.workspaceId}`);
      return createdPoll;
    } else {
      console.log("============API_ERROR===============");
      throw new Error(payload.message || "Failed to create poll");
    }
  };

  const updatePollAnswer = async (id: string, data: any) => {
    dispatch(updatePollAnsAction({ id, data })).then(() => {
    });
  };
  const PollEnded = async (id: string, data: any) => {
    const result = await dispatch(endPoll({ id, data }));
    if (result.payload) {
      dispatch(handlePollisEnded(true));
    }
    return result;
  };
  // Add Answer to Poll
  const addPollAnswer = async (data: any) => {
    try {
      const result = await dispatch(addPollAnswerAction({ ...data }));
      const payload = result.payload;

      if (payload?.status === 201) {
        navigate(
          `/workspacesfile/workspacepoll?workspace_id=${data.workspaceId}`
        );
      }

      return payload;
    } catch (error) {
      console.error('Error in addPollAnswer:', error);
      throw error;
    }
  };

  // BRAND ASSETS FUNCS

  const getBrandAssets = async () => {
    dispatch(fetchBrandAssetsAction({}));
  };

  const updateBrandAssets = async (id: string, data: any) => {
    dispatch(updateBrandAssetsAction({ id, data })).then(({ payload }: any) => {
      if (payload?.status === 201) {
        getBrandAssets();
        return payload;
      }
    });
  }

  const deleteBrandAssets = async (id: string) => {
    dispatch(deleteBrandAssetsAction(id)).then(({ payload }: any) => {
      if (payload?.status === 201) {
        getBrandAssets();
        return payload;
      }
    });
  }

  const addBrandAssets = async (data: IBrandAssets) => {
    dispatch(addBrandAssetsAction({ ...data })).then(({ payload }: any) => {
      if (payload?.status === 201) {
        return payload;
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };

  // // WORKSPACE FILE COMMENTS AACTIONS


  // ** Add File Comments
  const addComment = async (data: any) => {
    return dispatch(addCommentAction({ data }))
  };

  // ** Get File Comments
  const getComment = async (id: any) => {
    dispatch(fetchFileCommentsAction(id))
  };

  // ** delete File Comments
  const deleteComment = async (id: string, data: any) => {
    dispatch(deleteCommentAction({ id, data })).then(({ payload }: any) => {
      if (payload?.status === 201) {
        toast.success("Annotation deleted successfully");
      } else {
        console.log("============API_ERROR===============");
        
      }
    });
  };

  const updateAnnotationComment = async (id: string, data: any) => {
    dispatch(updateAnnotationCommentAction({ id, data })).then(
      ({ payload }: any) => {
        if (payload?.status === 201) {
          toast.success("Annotation Updated successfully");
        } else {
          console.log("============API_ERROR===============");

        }
      }
    );
  };
  // ** Add File Comments Reply
  const addCommentReply = async (id: string, data: any) => {
    dispatch(addCommentReplyAction({ id, data })).then(({ payload }: any) => {
      if (payload?.status === 201) {
        toast.success("Reply Sent successfully");
      }
    });
  };

  // ** delete File Comments Reply
  const deleteCommentReply = async (id: string, data: any) => {
    dispatch(deleteCommentReplyAction({ id, data })).then(
      ({ payload }: any) => {
        if (payload?.status === 201) {
          toast.success("Reply Deleted");
        } else {
          console.log("============API_ERROR===============");

        }
      }
    );
  };

  // ** Add File Comments like
  const addCommentLike = async (id: string, data: any) => {
    dispatch(addCommentLikeAction({ id, data })).then(({ payload }: any) => {
      if (payload?.status === 201) {
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };

  //  ** Highlight File Comments
  const highlightFileComment = async (id: string) => {
    dispatch(highlightAnnotationComment({ id: id }));
    setTimeout(() => {
      dispatch(highlightAnnotationComment({ id: null }));
    }, 6000);
  };

  /// Workspace Agenda API

  const getAgendaByWorkspaceId = async (id: string) => {
    dispatch(fetchAgendaByWorkspaceIdAction(id));
  };

  const updateWorkspaceAgenda = async (id: string, data: any) => {
    dispatch(updateWorkspaceAgendaAction({ id, data }));
  };

  // get agenda by workspace id for dropdown
  const getAgendaByWorkspaceIdForDropdown = async (data: { workspaceId: string, searchText?: string }) => {
    dispatch(fetchAgendaByWorkspaceIdForDropdownAction(data));
  };

  const GetRecentViewedWorkspace = async (data: { workspaceId: string, searchText: string }) => {
    dispatch(GetRecentViewsFilesByWorkspaceIdAction(data));
  };

  const createRecentViewFile = async (body: any) => {
    dispatch(createRecentViewFileAction(body));
  };

  const GetRecentUpdatedWorkspace = async (data: { workspaceId: string, searchText: string }) => {
    dispatch(GetRecentUpdatedFilesByWorkspaceIdAction(data));
  };

  return {
    createWorkspace,
    updateWorkspace,
    deleteWorkspace,
    getWorkspaces,
    getWorkspaceById,

    createWorkspaceFolder,
    updateWorkspaceFolder,
    deleteWorkspaceFolder,
    favouriteFolder,
    uploadFileAndGetData,

    getFileById,
    getFilesByWorkspaceId,
    uploadWorkspaceFile,
    uploadWorkspaceFileV2,
    favouriteFile,
    deleteFileById,
    updateFileById,
    getAllSportsPlay,
    saveSportsPlay,
    addSportsFile,

    createPoll,
    getPolls,
    getPollById,
    updatePollAnswer,
    addPollAnswer,
    getAllPollsByWorkspaceId,
    PollEnded,

    getBrandAssets,
    addBrandAssets,
    updateBrandAssets,
    deleteBrandAssets,

    addComment,
    addCommentReply,
    deleteComment,
    deleteCommentReply,
    updateAnnotationComment,
    addCommentLike,
    highlightFileComment,

    getAgendaByWorkspaceId,
    updateWorkspaceAgenda,
    getComment,
    joinRoom,
    inviteWorkspaceMember,
    changeMemberRole,

    getWorkspacesForDropdown,
    getAgendaByWorkspaceIdForDropdown,
    GetRecentViewedWorkspace,
    createRecentViewFile,
    GetRecentUpdatedWorkspace,
    getCurrentChatWorkspaceById,
    addCampaignFilesToWorkspace,
  };
};
