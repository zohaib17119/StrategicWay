import "react-toastify/dist/ReactToastify.css";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Dispatch } from "redux";
import ResourceGroupServices from "src/Services/resource-group.service";
interface Redux {
    getState: any;
    dispatch: Dispatch<any>;
}


interface Groups {
    joindedGroups: any[];
    suggestedGroups: any[];
}
interface InitialState {
    status: "pending" | "idle" | "error";
    groupInfo: any;
    events: any[];
    createdBy: any;
    suggestedGroups: any[];
    joinedGroups: any[]
    members: any[];
    groups: Groups;
    blockedMembers: any[];
    invitedMembers: any[];
}
export const getGroupInfoAction = createAsyncThunk(
    "groupInfo",
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await ResourceGroupServices.getGroup(id);
            dispatch(slice.actions.handleStatus("idle"));
            dispatch(slice.actions.handleGroupInfo(response.data.data));
            dispatch(slice.actions.handleMembers(response.data.data.members));
            dispatch(slice.actions.handleCreatedBy(response.data.data.createdBy));
            return response.data.data;
        }
        catch (err) {
            console.log(err)
            dispatch(slice.actions.handleStatus("error"));
            return err.response.data;
        }
    }
)


export const getResourceGroupsAction = createAsyncThunk(
    "resourceGroup",
    async (data, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await ResourceGroupServices.getResourceGroups();
            dispatch(slice.actions.handleStatus("idle"));
            dispatch(slice.actions.handleGroups(response.data.data));
            return response.data.data;
        } catch (err) {
            console.log(err)
            dispatch(slice.actions.handleStatus("error"));
            return err.response.data;
        }
    }
)

export const inviteMembersAction = createAsyncThunk(
    "inviteMembers",
    async ({ invitedMembers, id }: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await ResourceGroupServices.inviteMembers(invitedMembers, id);
            const groupInfo = await ResourceGroupServices.getGroup(id);
            dispatch(slice.actions.handleGroupInfo(groupInfo.data.data));
            dispatch(slice.actions.handleStatus("idle"));
            return response.data.data;
        } catch (err) {
            console.log(err)
            dispatch(slice.actions.handleStatus("error"));
            return err.response.data;
        }
    }
)

export const blockMembersAction = createAsyncThunk(
    "blockMembers",
    async ({ blockedMembers, id }: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await ResourceGroupServices.blockMembers(blockedMembers, id);
            const groupInfo = await ResourceGroupServices.getGroup(id);
            dispatch(slice.actions.handleGroupInfo(groupInfo.data.data));
            dispatch(slice.actions.handleStatus("idle"));
            return response.data.data;
        } catch (err) {
            console.log(err)
            dispatch(slice.actions.handleStatus("error"));
            return err.response.data;
        }
    }
)

export const deleteMembersAction = createAsyncThunk(
    "deleteMembers",
    async ({ members, id }: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await ResourceGroupServices.removeMembers(members, id);
            const groupInfo = await ResourceGroupServices.getGroup(id);
            dispatch(slice.actions.handleGroupInfo(groupInfo.data.data));
            dispatch(slice.actions.handleStatus("idle"));
            return response.data.data;
        } catch (err) {
            console.log(err)
            dispatch(slice.actions.handleStatus("error"));
            return err.response.data;
        }
    }

)

export const deleteGroupAction = createAsyncThunk(
    "deleteGroup",
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await ResourceGroupServices.deleteGroup(id);
            dispatch(slice.actions.handleStatus("idle"));
            return response.data.data;
        } catch (err) {
            console.log(err)
            dispatch(slice.actions.handleStatus("error"));
            return err.response.data;
        }
    }
)

export const joinGroupAction = createAsyncThunk(
    "joinGroup",
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await ResourceGroupServices.joinGroup(id);
            const groupInfo = await ResourceGroupServices.getGroup(id);
            const getGroups = await ResourceGroupServices.getResourceGroups();
            dispatch(slice.actions.handleGroups(getGroups.data.data));
            dispatch(slice.actions.handleGroupInfo(groupInfo.data.data));
            dispatch(slice.actions.handleMembers(groupInfo.data.data.members));
            dispatch(slice.actions.handleCreatedBy(groupInfo.data.data.createdBy));
            dispatch(slice.actions.handleStatus("idle"));
            return response.data.data;
        } catch (err) {
            console.log(err)
            dispatch(slice.actions.handleStatus("error"));
            return err.response.data;
        }
    }
)
export const leaveGroupAction = createAsyncThunk(
    "leaveGroup",
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await ResourceGroupServices.leaveGroup(id);
            const groupInfo = await ResourceGroupServices.getGroup(id);
            dispatch(slice.actions.handleGroupInfo(groupInfo.data.data));
            dispatch(slice.actions.handleStatus("idle"));
            
            return response.data.data;
        } catch (err) {
            console.log(err)
            dispatch(slice.actions.handleStatus("error"));
            return err.response.data;
        }
    }
)

export const getGroupFeedAction = createAsyncThunk(
    "getGroupFeed",
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await ResourceGroupServices.getFeed(id);
            dispatch(slice.actions.handleStatus("idle"));
            return response.data.data;
        } catch (err) {
            console.log(err)
            dispatch(slice.actions.handleStatus("error"));
            return err.response.data;
        }
    }
)

export const getGroupEventsAction = createAsyncThunk(
    "getGroupEvents",
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await ResourceGroupServices.getEvents(id);
            dispatch(slice.actions.handleStatus("idle"));
            dispatch(slice.actions.handleEvents(response.data.data));
            return response.data.data;
        } catch (err) {
            console.log(err)
            dispatch(slice.actions.handleStatus("error"));
            return err.response.data;
        }
    }
)

export const getSuggestionsAction = createAsyncThunk(
    "getSuggestions",
    async (data, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await ResourceGroupServices.suggestions();
            dispatch(slice.actions.handleStatus("idle"));
            dispatch(slice.actions.handleSuggestions(response.data.data));
            return response.data.data;
        } catch (err) {
            console.log(err)
            dispatch(slice.actions.handleStatus("error"));
            return err.response.data;

        }
    }
)

export const createGroupAction = createAsyncThunk(
    "createGroup",
    async (body: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await ResourceGroupServices.createGroup(body);
            dispatch(slice.actions.handleGroupInfo(response.data.data));
            dispatch(slice.actions.handleStatus("idle"));
            return response.data.data;
        } catch (err) {
            console.log(err)
            dispatch(slice.actions.handleStatus("error"));
            return err.response.data;

        }
    }
)

export const updateGroupAction = createAsyncThunk(
    "updateGroup",
    async ({ id, body }: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await ResourceGroupServices.updateGroup(id, body);
            dispatch(slice.actions.handleGroupInfo(response.data.data));
            dispatch(slice.actions.handleStatus("idle"));
            return response.data.data;
        } catch (err) {
            
            dispatch(slice.actions.handleStatus("error"));
            return err.response.data;
        }
    }
)


export const slice = createSlice({
    name: "resourceGroup",
    initialState: {
        groupInfo: {},
        members: [],
        createdBy: {},
        suggestedGroups: [],
        joinedGroups: [],
        blockedMembers: [],
        invitedMembers: [],
        events: [],
        groups: { joindedGroups: [], suggestedGroups: [] },
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
        handleInvite: (state, action) => {
            state.invitedMembers.push(action.payload);
        },
        handleBlock: (state, action) => {
            state.blockedMembers.push(action.payload);
        },
        handleGroupInfo: (state, action) => {
            state.groupInfo = action.payload;
        },
        handleSuggestions: (state, action) => {
            state.suggestedGroups = action.payload;
        },
        handleMembers: (state, action) => {
            state.members = action.payload;
        },
        handleCreatedBy: (state, action) => {
            state.createdBy = action.payload;
        },
        handleJoinedGroups: (state, action) => {
            state.joinedGroups = action.payload;
        },
        handleEvents: (state, action) => {
            state.events = action.payload;
        },
        handleGroups: (state, action) => {
            state.groups = action.payload;
        }
    }
})
export default slice.reducer;