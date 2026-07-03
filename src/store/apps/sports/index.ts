

// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import ServiceNBA from 'src/Services/sportsNBA.service'
import Service from 'src/Services/sports.service'
// ** Types Imports
import { ISportNBA } from 'src/types/sportsNBA'
import { toast } from 'react-toastify'

interface InitialState {
    sports: ISportNBA[] | [];
    sport: ISportNBA | {};
    total: number;
    params: {};
    opponnetTeamId: string,
    playerAnalysis: any,
    recommendationData: [],
    robisportsRecommendations: [],   
    status: 'pending' | 'error' | 'success' | 'idle';
    playerStatus: 'pending' | 'error' | 'success' | 'idle';
    upcomingMatchStatus: 'pending' | 'error' | 'success' | 'idle';
    teamStandingStatus: 'pending' | 'error' | 'success' | 'idle';
    teamDataStatus:'pending' | 'error' | 'success' | 'idle';
    upComingMatches: {
        data: any[],
        count: number
    },
    allTeams: {
        data: any[],
        count: number
    },
    sportsWorkspaceData: {
        data: any[],
        count: number
    },
    teamStats: {
        data: any[],
        count: number
    },
    teamData: {
        data: any[],
        count: number
    },
    teamStanding: {
        data: any[],
        count: number
    },
    teamLeaders: {
        data: any,
        count: number
    },
    teamRoster: {
        data: any,
        count: number
    },
    teamRosterById: {
        data: any,
        count: number
    },
    playerById: {
        data: any[],
        count: number
    },
    playerByApiId: {
        data: any,
        count: number
    },
    playerByName: {
        data: any[],
        count: number
    },
    playerByTeamId: {
        data: any[],
        count: number
    },
    playerVideos: {
        data: any[],
        count: number
    },
    robiSportsRecommendations: {
        data: [],
        count: number
    }
    sportStanding: {
        data: any[],
        count: number
    }
}

interface DataParams {
    q: string
    role: string
    status: string
    currentPlan: string
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

// ** Fetch Client
export const fetchAction = createAsyncThunk(
    'sport/fetch',
    async (id: string) => {
        return { id }
    }
)

// ** Fetch Clients
export const fetchAllAction = createAsyncThunk(
    'sport/fetchAll',
    async (params: DataParams) => {
        const response = await ServiceNBA.getAll();
        return response.data
    }
)



// ** Add Client
export const addAction = createAsyncThunk(
    'sport/add',
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await ServiceNBA.add(data);
            dispatch(fetchAllAction(getState().user.params))
            toast.success("Assignment Added successfully!")
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Add Client
export const updateAction = createAsyncThunk(
    'sport/update',
    async ({ id, data }: { id: string, data: ISportNBA }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await ServiceNBA.update(id, data);
            dispatch(fetchAllAction(getState().user.params))
            toast.success("Assignment updated succesfully!")
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Delete Client
export const deleteAction = createAsyncThunk(
    'sport/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await ServiceNBA.delete(id);
            dispatch(fetchAllAction(getState().user.params))
            toast.success("Assignment deleted succesfully!")
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Fetch UpComingMatches
export const fetchUpComingMatches = createAsyncThunk(
    'sport/fetchUpComingMatches',
    async ({ sportsName, teamName }: { sportsName: "nba" | "nfl" | "mlb", teamName: string }, { dispatch }: Redux) => {
        dispatch(slice.actions.clearUpComingMatches()); // Clear upcoming matches before fetching
        dispatch(slice.actions.handleUpcomingMatchStatus('pending'));
        try {
            const response = await Service.getUpComingMatches(sportsName, teamName);
            dispatch(slice.actions.handleUpcomingMatchStatus('success'));
            return response;
        } catch (error: any) {
            dispatch(slice.actions.handleUpcomingMatchStatus('error'));
            toast.error(error.response.data.message || "Something went wrong!");
            return error.response.data;
        }
    }
);

// ** Fetch Team Stats
export const fetchAllTeams = createAsyncThunk(
    'sport/fetchAllTeams',
    async (sportsName: "nba" | "nfl" | "mlb", { dispatch }: Redux) => {
        dispatch(slice.actions.clearTeamStats());  // Clear the team stats before fetching
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await Service.getAllTeams(sportsName);
            dispatch(slice.actions.handleStatus('success'));
            return response;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'));
            toast.error(error.response.data.message || "Something went wrong!");
            return error.response.data;
        }
    }
);
export const fetchAllSportsWorkspace = createAsyncThunk(
    'sport/fetchAllSportsWorkspace',
    async (query: string, { dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await Service.getAllSportsWorkspace(query);
            dispatch(slice.actions.handleStatus('success'));
            return response;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'));
            toast.error(error.response.data.message || "Something went wrong!");
            return error.response.data;
        }
    }
);
export const fetchPlayerAnalysisAction = createAsyncThunk(
    'sport/fetchPlayerAnalysisAction',
    async (data: { player_slug: string; sports_name: string }, { rejectWithValue }) => {
        try {
            const response = await Service.getAnalyzePlayer(data);
            return response.data;
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Something went wrong!');
            return rejectWithValue(error.response?.data);
        }
    }
);
// ** Fetch Team Dashboard
export const fetchTeamDashboard = createAsyncThunk(
    'sport/fetchTeamDashboard',
    async ({ sportsName, teamName }: { sportsName: "nba" | "nfl" | "mlb", teamName: string }, { dispatch }: Redux) => {
        dispatch(slice.actions.handleTeamDataStatus('pending'));
        try {
            const response = await Service.getDashBoradStats(sportsName, teamName);
            dispatch(slice.actions.handleTeamDataStatus('success'));
            return response;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            dispatch(slice.actions.handleTeamDataStatus('error'));
            return error.response.data;
        }
    }
)

// ** Fetch Team Roster
export const fetchTeamRoster = createAsyncThunk(
    'sport/fetchTeamRoster',
    async ({ sportsName, teamName }: { sportsName: "nba" | "nfl" | "mlb", teamName: string }, { dispatch }: Redux) => {
        dispatch(slice.actions.clearTeamRoster());
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await Service.getTeamRoster(sportsName, teamName);
            dispatch(slice.actions.handleStatus('success'));
            return response;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'));
            toast.error(error.response.data.message || "Something went wrong!");
            return error.response.data;
        }
    }
);
// ** Fetch Team Roster by id
export const fetchTeamRosterById = createAsyncThunk(
    'sport/fetchTeamRosterById',
    async ({ sportsName, teamId }: { sportsName: "nba" | "nfl" | "mlb", teamId: string }, { dispatch }: Redux) => {
        dispatch(slice.actions.clearTeamRosterById());  // Clear the roster before fetching
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await Service.getTeamRosterById(sportsName, teamId);
            dispatch(slice.actions.handleStatus('success'));
            return response;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'));
            toast.error(error.response.data.message || "Something went wrong!");
            return error.response.data;
        }
    }
);
export const fetchOpponentTeamId = createAsyncThunk(
    'sport/fetchOpponentTeamId',
    async ({ opponentTeamID }: { opponentTeamID: string }, { dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = opponentTeamID
            return response;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            return error.response.data;
        }
    }
);
export const fetchRecommendationDat = createAsyncThunk(
    'sport/fetchRecommendationDat',
    async (data: { coordinates: any; content: string }, { dispatch }: Redux) => {
        try {
            const response = data
            return response;
        } catch (error: any) {
            toast.error(error.response.message || "Something went wrong!");
            return error.response;
        }
    }
);

// ** Fetch Player By Id
export const fetchPlayerById = createAsyncThunk(
    'sport/fetchPlayerById',
    async (playerId: any, { dispatch }: Redux) => {
        dispatch(slice.actions.handlePlayerStatus('pending'));
        try {
            const response = await Service.getPlayerById(playerId);
            dispatch(slice.actions.handlePlayerStatus('success'));
            return response;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            dispatch(slice.actions.handlePlayerStatus('error'));
            return error.response.data;
        }
    }
)

export const fetchPlayerByApiId = createAsyncThunk(
    'sport/fetchPlayerByApiId',
    async ({ sportsName, playerApiId }: { sportsName: string, playerApiId: string }, { dispatch }: Redux) => {
        dispatch(slice.actions.handlePlayerStatus('pending'));
        try {
            const response = await Service.getPlayerByApiId(sportsName, playerApiId);
            dispatch(slice.actions.handlePlayerStatus('success'));
            return response;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            dispatch(slice.actions.handlePlayerStatus('error'));
            return error.response.data;
        }
    }
)

// ** Fetch Player By Team Id
export const fetchPlayerByTeamId = createAsyncThunk(
    'sport/fetchPlayerByTeamId',
    async (teamId: any, { dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await Service.getPlayerById(teamId);
            dispatch(slice.actions.handleStatus('success'));
            return response;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            dispatch(slice.actions.handleStatus('error'));
            return error.response.data;
        }
    }
)

// ** Fetch Player By Name
export const fetchPlayerByName = createAsyncThunk(
    'sport/fetchPlayerByName',
    async (playerName: any, { dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await Service.getPlayerById(playerName);
            dispatch(slice.actions.handleStatus('success'));
            return response;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            dispatch(slice.actions.handleStatus('error'));
            return error.response.data;
        }
    }
)
export const fetchSportsRecommendations = createAsyncThunk(
    'sport/fetchSportsRecommendations',
    async (_, { dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await Service.getRobiRecommendations();
            dispatch(slice.actions.handleStatus('success'));
            return response;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            dispatch(slice.actions.handleStatus('error'));
            return error.response.data;
        }
    }
);
// ** Fetch Team Standing
export const fetchTeamStanding = createAsyncThunk(
    'sport/fetchTeamStanding',
    async ({ sportsName, teamName }: { sportsName: "nba" | "nfl" | "mlb", teamName: string }, { dispatch }: Redux) => {
        dispatch(slice.actions.clearTeamStanding()); // Clear team standing before fetching
        dispatch(slice.actions.handleTeamStandingStatus('pending'));
        try {
            const response = await Service.getTeamStanding(sportsName, teamName);
            dispatch(slice.actions.handleTeamStandingStatus('success'));
            return response;
        } catch (error: any) {
            dispatch(slice.actions.handleTeamStandingStatus('error'));
            toast.error(error.response.data.message || "Something went wrong!");
            return error.response.data;
        }
    }
);
export const fetchSportStanding = createAsyncThunk(
    'sport/fetchSportStanding',
    async ({ sportsName }: { sportsName: "nba" | "nfl" | "mlb" }, { dispatch }: Redux) => {
        dispatch(slice.actions.handleTeamStandingStatus('pending'));
        try {
            const response = await Service.getSportStandings(sportsName);
            dispatch(slice.actions.handleTeamStandingStatus('success'));
            return response;
        } catch (error: any) {
            dispatch(slice.actions.handleTeamStandingStatus('error'));
            toast.error(error.response.data.message || "Something went wrong!");
            return error.response.data;
        }
    }
);
// ** Fetch Team Leaders
export const fetchTeamLeaders = createAsyncThunk(
    'sport/fetchTeamLeaders',
    async ({ sportsName, teamName }: { sportsName: "nba" | "nfl" | "mlb", teamName: string }, { dispatch }: Redux) => {
        dispatch(slice.actions.clearTeamLeaders()); // Clear team leaders before fetching
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await Service.getTeamLeaders(sportsName, teamName);
            dispatch(slice.actions.handleStatus('success'));
            return response;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'));
            toast.error(error.response.data.message || "Something went wrong!");
            return error.response.data;
        }
    }
);
export const fetchPlayerVideos = createAsyncThunk(
    'sport/playerVideos',
    async ({ sportsName, playerId }: { sportsName: "nba" | "nfl" | "mlb", playerId: string }, { dispatch }: Redux) => {
        dispatch(slice.actions.clearPlayerVideos()); // Clear team leaders before fetching
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await Service.getPlayerVideos(sportsName, playerId);
            dispatch(slice.actions.handleStatus('success'));
            return response;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'));
            toast.error(error.response.data.message || "Something went wrong!");
            return error.response.data;
        }
    }
);
// @ts-ignore
export const slice = createSlice({
    name: 'sports',
    initialState: {
        sports: [],
        sport: {},
        total: 0,
        params: {},
        opponnetTeamId: "",
        recommendationData: [],
        playerAnalysis: null,
        upComingMatches: {
            data: [],
            count: 0
        },
        teamStats: {
            data: [],
            count: 0
        },
        allTeams: {
            data: [],
            count: 0
        },
        sportsWorkspaceData: {
            data: [],
            count: 0
        },
        teamData: {
            data: [],
            count: 0
        },
        teamStanding: {
            data: [],
            count: 0
        },
        teamLeaders: {
            data: {},
            count: 0
        },
        teamRoster: {
            data: [],
            count: 0
        },
        teamRosterById: {
            data: [],
            count: 0
        },
        playerById: {
            data: [],
            count: 0
        },
        playerByApiId: {
            data: {},
            count: 0
        },
        playerByName: {
            data: [],
            count: 0
        },
        playerByTeamId: {
            data: [],
            count: 0
        },
        robiSportsRecommendations: {
            data: [],
            count: 0
        },
        playerVideos: {
            data: [],
            count: 0
        },
        sportStanding: {
            data: [],
            count: 0
        },
        status: 'idle',
        playerStatus: 'idle',
        upcomingMatchStatus: 'idle',
        teamStandingStatus: 'idle',
        teamDataStatus: 'idle',
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
        handlePlayerStatus: (state, action) => {
            state.playerStatus = action.payload;
        },
        handleUpcomingMatchStatus: (state, action) => {
            state.upcomingMatchStatus = action.payload;
        },
        handleTeamStandingStatus: (state, action) => {
            state.teamStandingStatus = action.payload;
        },
        handleTeamDataStatus: (state, action) => {
            state.teamDataStatus = action.payload;
        },
        clearPlayerAnalysis: (state) => {
            state.playerAnalysis = null;
        },
        clearAllSports: (state) => {
            state.sports = [];
            state.total = 0;
        },
        clearUpComingMatches: (state) => {
            state.upComingMatches = { data: [], count: 0 };
        },
        clearTeamStats: (state) => {
            state.teamStats = { data: [], count: 0 };
        },
        clearTeamData: (state) => {
            state.teamData = { data: [], count: 0 };
        },
        clearTeamStanding: (state) => {
            state.teamStanding = { data: [], count: 0 };
        },
        clearTeamLeaders: (state) => {
            state.teamLeaders = { data: [], count: 0 };
        },
        clearTeamRoster: (state) => {
            state.teamRoster = { data: [], count: 0 };
        },
        clearTeamRosterById: (state) => {
            state.teamRosterById = { data: [], count: 0 };
        },
        clearAllTeams: (state) => {
            state.allTeams = { data: [], count: 0 };
        },
        clearPlayerVideos: (state) => {
            state.playerVideos = { data: [], count: 0 };
        },
        clearRobiSportsRecommendations: (state) => { 
            state.robiSportsRecommendations = { data: [], count: 0 };
        }


    },
    extraReducers: builder => {
        builder.addCase(fetchAllAction.fulfilled, (state, action) => {
            const { data } = action.payload;

            state.sports = data?.sportNBAs || []
            state.total = data?.sportNBAs.length || 0
        })
        builder.addCase(fetchSportsRecommendations.fulfilled, (state, action) => {
            const { data } = action.payload;

            state.robiSportsRecommendations = data?.data || []
            
        })
        builder.addCase(fetchUpComingMatches.fulfilled, (state, action) => {
            const { data } = action.payload;
            if (data && data.data && data.data.upcomingMatches) {
                state.upComingMatches.data = data?.data?.upcomingMatches || [];
                state.upComingMatches.count = data?.data?.upcomingMatches.length || 0;
            } else {
                state.upComingMatches.data = [];
                state.upComingMatches.count = 0;
            }
        });

        builder.addCase(fetchAllTeams.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.allTeams.data = data?.data || []
            state.allTeams.count = data?.data?.length || 0
        })
        builder.addCase(fetchAllSportsWorkspace.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.sportsWorkspaceData.data = data?.data || []
            state.sportsWorkspaceData.count = data?.data?.length || 0
        })
            .addCase(fetchPlayerAnalysisAction.fulfilled, (state, action) => {
                const data = action.payload;
                state.playerAnalysis = data;
                toast.success('Player analyzed successfully!');
            })
        builder.addCase(fetchTeamDashboard.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.teamData.data = data?.data || []
            state.teamData.count = Object.keys(data?.data).length || 0
        })
        builder.addCase(fetchPlayerById.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.playerById.data = data?.data || []
            state.playerById.count = Object.keys(data?.data).length || 0
        })
        builder.addCase(fetchPlayerByApiId.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.playerByApiId.data = data?.data || {}
            state.playerByApiId.count = Object.keys(data?.data).length || 0
        })
        builder.addCase(fetchPlayerVideos.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.playerVideos.data = data?.data || []
            state.playerVideos.count = data?.data?.length || 0
        })
        builder.addCase(fetchPlayerByTeamId.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.playerByTeamId.data = data?.data || []
            state.playerByTeamId.count = data?.data?.length || 0
        })
        builder.addCase(fetchPlayerByName.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.playerByName.data = data?.data || []
            state.playerByName.count = data?.data?.length || 0
        })
        builder.addCase(fetchTeamRoster.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.teamRoster.data = data?.data || []
            state.teamRoster.count = Object.keys(data?.data).length || 0
        })
        builder.addCase(fetchTeamRosterById.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.teamRosterById.data = data?.data || []
            state.teamRosterById.count = Object.keys(data?.data).length || 0
        })
        builder.addCase(fetchOpponentTeamId.fulfilled, (state, action) => {
            const data = action.payload;
            state.opponnetTeamId = data;
        })
        builder.addCase(fetchRecommendationDat.fulfilled, (state, action) => {
            const data = action.payload;
            state.recommendationData = data;
        })
        builder.addCase(fetchTeamStanding.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.teamStanding.data = data?.data || []
            state.teamStanding.count = Object.keys(data?.data).length || 0

        })
        builder.addCase(fetchTeamLeaders.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.teamLeaders.data = data.data || {}
            state.teamLeaders.count = Object.keys(data?.data).length || 0
        })

        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const { id } = action.payload;
            state.sport = state.sports.find((sport: any) => sport.id === id) || {};
        })
        builder.addCase(fetchSportStanding.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.sportStanding.data = data?.data || []
            state.sportStanding.count = Object.keys(data?.data).length || 0
        })
    }
})

export default slice.reducer