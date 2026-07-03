import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { AddCloneVoicesAction, addPhoneNumberAction, addSentMessage, fetchAnswerFromRobi, fetchAnswerFromRobiWithFilter, fetchCloneVoicesAction, fetchStreamingAnswerFromRobi, GetPhoneNumberAction, getRobiCallSessionsAction, getRobiChat, setCurrentRobiResponse, addCrmVoicemailAction, toggle, updateLastSentMessage, } from "src/store/apps/Robi";
import { ICloneVoices, IGetPhoneNumberAction, IRobiChatBox, IRobiHeygenStreamChatBox } from "src/types/robi";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";
import { cloneVoiceSchema } from "src/schema";
import { useAuth } from "../useAuth";


export const useRobiChatBot = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { VerifyToken } = useAuth();

    const store = useSelector((state: RootState) => state.Robi);

    const form = useForm({
        mode: 'onChange',
        resolver: yupResolver(cloneVoiceSchema.add)
    })

    const getRobiAnswer = async (data: IRobiChatBox) => {
        return await dispatch(fetchAnswerFromRobi(data));
    };
    const getRobiChatHistory = async (data: any) => {
        return await dispatch(getRobiChat(data));
    };

    const UserQuestion = async (data: string) => {
        return await dispatch(addSentMessage(data));
    };
    const robiToggle = async () => {
        return dispatch(toggle())
    }
    const UpdateMessage = async (data) => {
        return dispatch(updateLastSentMessage(data))
    }

    const setCurrentResponseAskedThInp = async ({ query, response }: { query: string, response: string }) => {
        return dispatch(setCurrentRobiResponse({ query, response }))
    }

    const getRobiAnswerWithFilter = async (data: { title: string, selectedText: string }) => {
        return await dispatch(fetchAnswerFromRobiWithFilter(data));
    };
    const getCloneVoices = async (data: ICloneVoices) => {
        return await dispatch(fetchCloneVoicesAction(data));
    };
    const addCloneVoice = async (formData: any) => {
        await dispatch(AddCloneVoicesAction(formData)).then(() => {
            getCloneVoices({ type: "all" });
        });
    };
    const getRobiPhoneNumber = async (data: IGetPhoneNumberAction) => {
        return await dispatch(GetPhoneNumberAction(data));
    };
    const updatePhoneNumber = async (data) => {
        return dispatch(addPhoneNumberAction({ ...data })).then(() => {
            VerifyToken()
        })
    }
    const getRobiStreamAnswer = async (data: IRobiHeygenStreamChatBox) => {
        return await dispatch(fetchStreamingAnswerFromRobi(data));
    };
    const getRobiCallSessions = async (data: { businessId: string }) => {
        return dispatch(getRobiCallSessionsAction(data))
    }

    const addCrmVoicemail = async (data: any) => {
        return dispatch(addCrmVoicemailAction(data))
    }

    return {
        form,
        store,
        getRobiAnswer,
        UserQuestion,
        robiToggle,
        UpdateMessage,
        addCloneVoice,
        getCloneVoices,
        getRobiChatHistory,
        setCurrentResponseAskedThInp,
        getRobiAnswerWithFilter,
        getRobiStreamAnswer,
        getRobiPhoneNumber,
        updatePhoneNumber,
        getRobiCallSessions,
        addCrmVoicemail
    };
};
