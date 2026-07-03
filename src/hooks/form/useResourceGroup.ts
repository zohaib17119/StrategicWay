// ** Third Party Imports
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";

// ** Store Imports
import { useDispatch, useSelector } from "react-redux";

// ** Types import
import { RootState, AppDispatch } from "../../store";

import { surveySchema } from "../../schema";
import { useNavigate, useParams } from "react-router-dom";

import { blockMembersAction, createGroupAction, deleteGroupAction, inviteMembersAction, joinGroupAction, leaveGroupAction, getSuggestionsAction, updateGroupAction, deleteMembersAction, getGroupEventsAction, getGroupFeedAction, getGroupInfoAction, getResourceGroupsAction } from "../../store/apps/resourceGroup";

const defaultValues = {
    name: "",
};


export const useResourceGroup = () => {
    // ** Hook
    const navigate = useNavigate()
    const params = useParams();

    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.resourceGroup);
    const form = useForm({
        defaultValues,
        mode: "onChange",
        resolver: yupResolver(surveySchema.add),
    });

    const getGroups = async () => {
        return await dispatch(getResourceGroupsAction());
    }

    const getGroupInfo = async () => {
        return await dispatch(getGroupInfoAction(params.id));
    }

    const getGroupEvents = async () => {
        return await dispatch(getGroupEventsAction(params.id));
    }

    const getGroupFeed = async () => {
        return await dispatch(getGroupFeedAction(params.id));
    }

    const joinGroup = async (id) => {
        const ids = params?.id ? params : id;
        return await dispatch(joinGroupAction(ids));
    }

    const leaveGroup = async () => {
        navigate('/resource-group')
        return await dispatch(leaveGroupAction(params.id));
    }

    const deleteGroup = async () => {
        navigate('/resource-group')
        return await dispatch(deleteGroupAction(params.id));
    }

    const updateGroup = async (data: any) => {
        return await dispatch(updateGroupAction({ id: params.id, data }));
    }

    const inviteMembers = async (data: any) => {
        return await dispatch(inviteMembersAction({ id: params.id, data }));
    }

    const blockMembers = async (data: any) => {
        return await dispatch(blockMembersAction({ id: params.id, data }));
    }

    const deleteMembers = async (data: any) => {
        return await dispatch(deleteMembersAction({ id: params.id, data }));
    }

    const createGroup = async (data: any) => {
        navigate('/resource-group')
        return await dispatch(createGroupAction(data));
    }

    const getSuggestions = async () => {
        return await dispatch(getSuggestionsAction());
    }

    return {
        form,
        store,
        getGroups,
        getGroupInfo,
        getGroupEvents,
        getGroupFeed,
        joinGroup,
        leaveGroup,
        deleteGroup,
        updateGroup,
        inviteMembers,
        blockMembers,
        deleteMembers,
        createGroup,
        getSuggestions
    }

}