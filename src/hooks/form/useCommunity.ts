import { useEffect } from "react";

// ** Third Party Imports
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";

// ** Store Imports
import { useDispatch, useSelector } from "react-redux";

// ** Types import
import { AppDispatch, RootState } from "src/store";

// ** Actions Imports
import {
  fetchAction,
  addAction,
  updateAction,
  deleteAction,
  ResourceGroupAddAction,
  fetchAllResourceGroupAction,
  fetchUserByIdAction,
  followUserProfileAction,
  fetchAllPeersProfileAction,
  fetchAllPeersProfileGuestAction,
} from "src/store/apps/community";
import { Conversation } from "src/types/inboxChat";
import { useFireStore } from "src/hooks/useFirestore";
import { communitySchema, postSchema } from "src/schema";
import { IPost } from "src/types/post";
import { useAuth } from "src/hooks/useAuth";

const defaultValues: IPost = {
  type: "POST",
  title: "",
};

export const useCommunity = (serviceId: string | null) => {
  // ** Hook
  const dispatch = useDispatch<AppDispatch>();
  const store = useSelector((state: RootState) => state.community);
  const { user: authUser } = useAuth()

  const { addDataInFireStore, updateDataInFireStore } = useFireStore();
  const postForm = useForm({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(postSchema.add),
  });

  const resourceGroupForm = useForm({
    mode: "onChange",
    resolver: yupResolver(communitySchema.addResourceGroup),
  });

  useEffect(() => {
    serviceId && dispatch(fetchAction(serviceId));
  }, [serviceId]);

  const getCommunity = async (id: string) => {
    dispatch(fetchAction(id)).then(({ payload }: any) => {
      if (payload.statusCode === "10000") {
        postForm.reset();
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };

  const addPost = async (data: IPost) => {
    dispatch(addAction({ ...data })).then(({ payload }: any) => {
      if (payload.statusCode === "10000") {
        postForm.reset();
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };

  const updateCommunity = async (id: string, data: IPost) => {
    dispatch(updateAction({ id, data })).then(({ payload }: any) => {
      if (payload.statusCode === "10000") {
        postForm.reset();
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };

  const deleteCommunity = async (id: string) => {
    dispatch(deleteAction(id)).then(({ payload }: any) => {
      if (payload.statusCode === "10000") {
        postForm.reset();
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };

  /// RESOURCE GROUP ACTIONS
  const createResourceGroup = async (data: any, selectedUserIds: string[]) => {
    dispatch(ResourceGroupAddAction({ ...data })).then(({ payload }: any) => {
      if (payload.statusCode === "10000") {
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };
  /// RESOURCE GROUP ACTIONS
  const createResourceGroupInFirebase = async (
    data: any,
    resourceGroupId: string,
    user: any,
    selectedUserIds: string[]
  ) => {
    let firebasePayload: Conversation = {
      admins: [user?._id],
      businessId: user?.businessId,
      createdBy: user?._id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastSentMessage: "",
      lastSentSubspaceMessage: "",
      members: null,
      membersId: [user?._id, ...selectedUserIds],
      type: "resourceGroup",
      chatName: data?.name,
      workspaceId: "",
      subSpaces: [],
      fileId: "",
      resourceGroupId: resourceGroupId,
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
  };

  const getResourceGroup = async () => {
    dispatch(fetchAllResourceGroupAction());
  };

  const fetchUserById = async (userId: string) => {
    dispatch(fetchUserByIdAction(userId));
  };
  const handleApplyForMentorship = async () => { };
  const isSelf = () => {
    return store.profile._id == authUser._id;
  };
  const followUserProfile = (userId) => {
    dispatch(followUserProfileAction(userId));
  };

  const getPeersProfiles = async (userIds: string[]) => {
    dispatch(fetchAllPeersProfileAction(userIds)).then(({ payload }: any) => {
      if (payload.statusCode === "10000") {
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };
  const getPeersProfilesGuest = async (userIds: string[]) => {
    dispatch(fetchAllPeersProfileGuestAction(userIds)).then(
      ({ payload }: any) => {
        if (payload.statusCode === "10000") {
        } else {
          console.log("============API_ERROR===============");
        }
      }
    );
  };

  return {
    postForm,
    resourceGroupForm,
    store,
    getCommunity,
    addPost,
    updateCommunity,
    deleteCommunity,
    createResourceGroup,
    createResourceGroupInFirebase,
    getResourceGroup,
    handleApplyForMentorship,
    fetchUserById,
    isSelf,
    followUserProfile,
    getPeersProfiles,
    getPeersProfilesGuest,
  };
};
