/* eslint-disable @typescript-eslint/no-explicit-any */

// ** Store Imports
import { useDispatch, useSelector } from "react-redux";
// ** Types import
import { RootState, AppDispatch } from "../../store";

// ** Actions Imports
import {
  addAction,
  endRoomGetToken,
  joinRoomGetToken,
} from "src/store/apps/livestream";
import { Conversation } from "src/types/inboxChat";
import { useAuth } from "src/hooks/useAuth";
import { useFireStore } from "src/hooks/useFirestore";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ILiveStream } from "src/types/liveStream";
import { LiveStreamSchema } from "src/schema/liveStream";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";
import { toast } from "react-toastify";

const defaultValues: ILiveStream = {
  title: "",
  description: "",
  type: 'GOLIVE',
  invite: []
}
export const useLiveStream = () => {

  const liveStreamForm = useForm({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(LiveStreamSchema.create),
  });

  const navigate = useNavigate();

  // ** Hook
  const dispatch = useDispatch<AppDispatch>();
  const store = useSelector((state: RootState) => state.LiveStream);
    const { permission, user } = useAuth();

  const { addDataInFireStore, updateDataInFireStore } = useFireStore();

  const createLiveStream = async (data: any) => {
    dispatch(addAction({ ...data })).then(async ({ payload }: any) => {
      if (payload.statusCode === "10000") {
        try {
          let firebasePayload: Conversation = {
            admins: [user?._id],
            businessId: user?.businessId,
            createdBy: user?._id,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            lastSentMessage: "",
            lastSentSubspaceMessage: "",
            members: null,
            membersId: [user?._id],
            type: "liveRoom",
            chatName: data?.title,
            workspaceId: "",
            subSpaces: [],
            fileId: "",
            resourceGroupId: "",
            liveRoomId: payload.data.hmsroomId,
          };
          let result = await addDataInFireStore(firebasePayload, "chat");
          const updatedData = {
            ...firebasePayload,
            id: result?.id, // Add the generated ID to the data
          };
          await updateDataInFireStore(result?.id, updatedData, "chat");
        } catch (error) {
          toast.success(`error on firebase chat...${error}`);
        } finally {
          navigate(`/go-live-detail/${payload.data.hmsroomId}`);
        }
      } else {
        console.log("============API_ERROR===============");
      } 
    });
  };

  const joinRoom = async (data: { roomId: string }) => {
    dispatch(joinRoomGetToken(data));
  };
  const endRoom = async (data: { hmsroomId: string, status: string }) => {
    dispatch(endRoomGetToken(data));
  };
  return {
    store,
    liveStreamForm,
    createLiveStream,
    joinRoom,
    endRoom
  };
};
