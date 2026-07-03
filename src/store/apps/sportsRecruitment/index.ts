import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ISportsRecruitmentDashboard } from 'src/types/sportsRecruitment';
import SportsRecruitingService from 'src/Services/sportsRecruitment.service';
import { toast } from 'react-toastify';
import { Dispatch } from 'redux';

interface InitialState {
  dashboardCount: ISportsRecruitmentDashboard | null;
  recruitmentDarft: any[];
  recruitmentTopThreeDarftPlayers: any;
  recruitmentTeamNeeds: any;
  recruitmentFreeAgents: any[];
  recruitmentTopThreeFreeAgentsPlayers: any;
  recruitmentScouting: [];
  prospects: [];
  scheduleInterviewDetail: any;
  sportsPositionById: any;
  sportsPositionByPositionId: any;
  sportsApplicantById: any;
  sportsScoutingApplicantById: any;
  addPlayersBySearch: any,
  scheduleSportsInterviews: [],
  scheduleSportsInterviewDetail: {},
  scheduleSportsInterviewToken: string,
  applicantNotes: string;
  total: number;
  status: 'pending' | 'error' | 'success' | 'idle';
}

const initialState: InitialState = {
  dashboardCount: null,
  recruitmentDarft: [],
  scheduleInterviewDetail: {},
  recruitmentTopThreeDarftPlayers: [],
  recruitmentTeamNeeds: [],
  recruitmentFreeAgents: [],
  recruitmentTopThreeFreeAgentsPlayers: [],
  recruitmentScouting: [],
  sportsPositionById: [],
  sportsPositionByPositionId: [],
  sportsApplicantById: [],
  sportsScoutingApplicantById: [],
  addPlayersBySearch: [],
  prospects: [],
  scheduleSportsInterviews: [],
  scheduleSportsInterviewDetail: {},
  scheduleSportsInterviewToken: "",
  applicantNotes: "",
  total: 0,
  status: 'idle',
};

interface Redux {
  getState: any
  dispatch: Dispatch<any>
}
//Get Sports Recruiting Dashboards Cards Count
export const getDashboardCountsAction = createAsyncThunk(
  'dashboardCount/fetchAll',
  async () => {
    try {
      const response = await SportsRecruitingService.getAllDashboardCounts();
      return response?.data;
    } catch (error: any) {
      toast.error(error.response.data.message || 'Something went wrong!');
      return error.response.data;
    }
  }
);

export const getRecruitmentSportsTeamNeedsAction = createAsyncThunk(
  'recruitmentSportsTeamNeeds/fetchAll',
  async (query: string, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
      const response = await SportsRecruitingService.getRecruitmentSportsTeamNeeds(query);
      dispatch(slice.actions.handleStatus('success'));
      return response?.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus('error'));
      toast.error(error.response.data.message || 'Something went wrong!');
      return error.response.data;
    }
  }
);

export const getRecruitmentSportsDarftAction = createAsyncThunk(
  'recruitmentSportsDarft/fetchAll',
  async ({ sportsName, query }: { sportsName: string, query: string }, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
      const response = await SportsRecruitingService.getRecruitmentSportsDarft(sportsName, query);
      dispatch(slice.actions.handleStatus('success'));
      return response;

    } catch (error: any) {
      dispatch(slice.actions.handleStatus('error'));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

export const getRecruitmentSportsTopThreeDarftAction = createAsyncThunk(
  'recruitmentSportsTopThreeDarft/fetchAll',
  async (sportsName: string, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
      const response = await SportsRecruitingService.getRecruitmentSportsTopThreeDarft(sportsName);
      dispatch(slice.actions.handleStatus('success'));
      return response;

    } catch (error: any) {
      dispatch(slice.actions.handleStatus('error'));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

export const getRecruitmentSportsFreeAgentsAction = createAsyncThunk(
  'recruitmentSportsFreeAgents/fetchAllFreeAgents',
  async ({ sportsName, query }: { sportsName: string, query: string }, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
      const response = await SportsRecruitingService.getRecruitmentSportsFreeAgents(sportsName, query);
      dispatch(slice.actions.handleStatus('success'));
      return response;

    } catch (error: any) {
      dispatch(slice.actions.handleStatus('error'));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

export const getRecruitmentSportsTopThreeFreeAgentsAction = createAsyncThunk(
  'recruitmentSportsTopThreeFreeAgents/fetchAllFreeAgents',
  async (sportsName: string, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
      const response = await SportsRecruitingService.getRecruitmentSportsTopThreeFreeAgents(sportsName);
      dispatch(slice.actions.handleStatus('success'));
      return response;

    } catch (error: any) {
      dispatch(slice.actions.handleStatus('error'));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

export const getRecruitmentSportsScoutingAction = createAsyncThunk(
  'recruitmentSportsScouting/fetchAllScouting',
  async ({ sportsName, query }: { sportsName: string, query: string }, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
      const response = await SportsRecruitingService.getRecruitmentSportsScouting(sportsName, query);
      dispatch(slice.actions.handleStatus('success'));
      return response;

    } catch (error: any) {
      dispatch(slice.actions.handleStatus('error'));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

export const getSportsPositionById = createAsyncThunk(
  'recruitmentTeamNeeds/getSportsPositionById',
  async (id: string, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
      const response = await SportsRecruitingService.getSportsPositionById(id);
      dispatch(slice.actions.handleStatus('success'));
      return response;

    } catch (error: any) {
      dispatch(slice.actions.handleStatus('error'));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
export const getSportsPositionByPositionId = createAsyncThunk(
  'recruitmentTeamNeeds/getSportsPositionByPositionId',
  async (id: string, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
      const response = await SportsRecruitingService.getSportsPositionByPositionId(id);
      dispatch(slice.actions.handleStatus('success'));
      return response;

    } catch (error: any) {
      dispatch(slice.actions.handleStatus('error'));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
export const getSportsProspects = createAsyncThunk(
  'recruitmentTeamNeeds/getSportsprospects',
  async (id: string, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
      const response = await SportsRecruitingService.getProspects(id);
      dispatch(slice.actions.handleStatus('success'));
      return response;

    } catch (error: any) {
      dispatch(slice.actions.handleStatus('error'));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// get Sports Applicant By Id Action
export const getSportsApplicantByIdAction = createAsyncThunk(
  'recruitmentTeamNeeds/getSportsApplicantByIdAction',
  async (id: string, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
      const response = await SportsRecruitingService.getSportsApplicantById(id);
      dispatch(slice.actions.handleStatus('success'));
      return response;

    } catch (error: any) {
      dispatch(slice.actions.handleStatus('error'));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

// get Player By Player And Applicant Id Action
export const getPlayerByIdAndApplicantIdAction = createAsyncThunk(
  'recruitmentTeamNeeds/getPlayerByIdAndApplicantIdAction',
  async ({ playerId, applicantId }: { playerId: string, applicantId: string }, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
      const response = await SportsRecruitingService.getSportsByPlayerIdAndApplicantId(playerId, applicantId);
      dispatch(slice.actions.handleStatus('success'));
      return response;

    } catch (error: any) {
      dispatch(slice.actions.handleStatus('error'));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

// ** add Sports TeamNeeds Action
export const addSportsTeamNeedsAction = createAsyncThunk(
  'Sportsfile/add',
  async (data: { name: string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
      const response = await SportsRecruitingService.addSportsTeamNeeds(data);
      toast.success("Position Added successfully")
      dispatch(slice.actions.handleStatus('success'))
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!")
      dispatch(slice.actions.handleStatus('error'))
    }
  }
)

// ** add Sports Prospect Action
export const addProspectsAction = createAsyncThunk(
  'Sportsfile/add',
  async (data: { name: string, positionId: string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
      const response = await SportsRecruitingService.addProspect(data);
      toast.success("Prospect Added successfully");
      dispatch(getSportsProspects(data.positionId));
      dispatch(slice.actions.handleStatus('success'))
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!")
      dispatch(slice.actions.handleStatus('error'))
    }
  }
)
export const addApplicantNotes = createAsyncThunk(
  'ApplicantNotes/add',
  async ({ applicantId, data }: { applicantId: string, data: any }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
      const response = await SportsRecruitingService.addApplicantNotes(applicantId, data);
      toast.success("Notes Added successfully")
      dispatch(slice.actions.handleStatus('success'))
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!")
      dispatch(slice.actions.handleStatus('error'))
    }
  }
)
export const addSkillRatingAction = createAsyncThunk(
  'PlayerSkillRating/add',
  async ({ postionId, data }: { postionId: string, data: any }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
      const response = await SportsRecruitingService.addPlayerSkills(postionId, data);
      toast.success("SkillRating Added successfully")
      dispatch(slice.actions.handleStatus('success'))
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!")
      dispatch(slice.actions.handleStatus('error'))
    }
  }
)
// ** add Sports Prospect Action
export const addFavPlayerAction = createAsyncThunk(
  'Sportsfile/add',
  async ({ postionId, data }: { postionId: string, data: any }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
      const response = await SportsRecruitingService.addFavPlayer(postionId, data);
      dispatch(slice.actions.handleStatus('success'))
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!")
      dispatch(slice.actions.handleStatus('error'))
    }
  }
)
export const UpdateContactPlayerAction = createAsyncThunk(
  'Sportsfile/add',
  async ({ playerId, data }: { playerId: string, data: any }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
      const response = await SportsRecruitingService.updatePlayerContact(playerId, data);
      dispatch(slice.actions.handleStatus('success'))
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!")
      dispatch(slice.actions.handleStatus('error'))
    }
  }
)
export const SearchProspectAction = createAsyncThunk(
  'Sportsfile/search',
  async ({ sportsName, searchData }: { sportsName: string, searchData: any }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
      const response = await SportsRecruitingService.searchProspectsToAdd(sportsName, searchData);
      dispatch(slice.actions.handleStatus('success'))
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!")
      dispatch(slice.actions.handleStatus('error'))
    }
  }
)

// Post Interview Schedule
export const postSportsInterviewScheduleAction = createAsyncThunk(
  "postSportsInterviewSchedule",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await SportsRecruitingService.postSportsScheduleInterview(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
      return response?.data?.data;
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Delete Interview Schedule
export const updateSportsScheduledInterviewAction = createAsyncThunk(
  "updateSportsScheduledInterviewAction",
  async (payload: any, { getState, dispatch }: Redux) => {
    if (payload?.showLoader) dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await SportsRecruitingService.updateSportsScheduledInterview(payload?.data);
      if (payload?.showLoader) dispatch(slice.actions.handleStatus("success"));
      if (payload?.showToast) toast.success(response.data.message);
    } catch (error) {
      if (payload?.showLoader) dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Delete Interview Schedule
export const deleteSportsScheduleInterviewAction = createAsyncThunk(
  "deleteSportsScheduleInterview",
  async (id: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await SportsRecruitingService.deleteSportsScheduledInterview(id);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

// Join Schedule Interview Detail
export const joinScheduleInterviewAction = createAsyncThunk(
  "join_schedule_interview_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await SportsRecruitingService.joinScheduleInterviewMeeting(params);
    dispatch(slice.actions.handleScheduleInterviewToken(response.data.data));
  }
);

// Leave Schedule Interview Detail
export const leaveScheduleInterviewAction = createAsyncThunk(
  "leave_schedule_interview_action",
  async (params: any, { dispatch, getState }: Redux) => {
    dispatch(slice.actions.handleScheduleInterviewToken(params));
  }
);

// Join Schedule Interview Detail As Guest
export const joinScheduleInterviewAsGuestAction = createAsyncThunk(
  "join_schedule_interview_as_guest_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await SportsRecruitingService.joinScheduleInterviewAsGuestMeeting(params);
    dispatch(slice.actions.handleScheduleInterviewToken(response.data.data));
  }
);

export const userAllSportsScheduleInterviews = createAsyncThunk(
  "getSportsUserAllScheduleInterviews",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await SportsRecruitingService.getSportsScheduleInterview(
      params?.startDate,
      params?.endDate
    );
    const mergedAllScheduleInterviews = [
      ...params?.existingScheduleInterview,
      response?.data?.data,
    ];
    dispatch(slice.actions.handleSportsScheduleInterviews(response?.data?.data));
  }
);
// Get Schedule Interview Detail
export const scheduleInterviewDetailAction = createAsyncThunk(
  "schedule_sports_interview_detail_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await SportsRecruitingService.getSportsScheduleInterviewDetail(params);
    dispatch(slice.actions.handleStatus("success"));
    return response?.data?.data;
  }
);
// Empty Schedule Interview Detail
export const saveInterviewDetailAction = createAsyncThunk(
  "empty_schedule_interview_detail_action",
  async (params: any, { dispatch, getState }: Redux) => {
    dispatch(slice.actions.handleScheduleInterviewDetail(params));
  }
);
// Get Schedule Interview Detail For UnAuthenticated User
export const openScheduleInterviewDetailAction = createAsyncThunk(
  "open_schedule_interview_detail_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await SportsRecruitingService.getOpenScheduleInterviewDetail(params);
    dispatch(slice.actions.handleScheduleInterviewDetail(response.data.data));
  }
);


export const slice = createSlice({
  name: 'sportsRecruitment',
  initialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
    handleSportsScheduleInterviews: (state, action) => {
      return {
        ...state,
        scheduleSportsInterviews: action?.payload,
      };
    },
    handleSportsScheduleInterviewDetail: (state, action) => {
      return { ...state, scheduleSportsInterviewDetail: action.payload };
    },
     handleScheduleInterviewToken: (state, action) => {
      return { ...state, scheduleInterviewToken: action.payload };
    },
    handleScheduleInterviewDetail: (state, action) => {
      return { ...state, scheduleInterviewDetail: action.payload };
    },
  },

  extraReducers: (builder) => {
    builder.addCase(getDashboardCountsAction.fulfilled, (state, action) => {
      state.dashboardCount = action.payload?.data?.data || null;
    });
    builder.addCase(getRecruitmentSportsDarftAction.fulfilled, (state, action) => {
      state.recruitmentDarft = action.payload?.data.data || null;
    });
    builder.addCase(getRecruitmentSportsTopThreeDarftAction.fulfilled, (state, action) => {
      state.recruitmentTopThreeDarftPlayers = action.payload?.data.data || null;
    });
    builder.addCase(getRecruitmentSportsFreeAgentsAction.fulfilled, (state, action) => {
      state.recruitmentFreeAgents = action.payload?.data.data || null;
    });
    builder.addCase(getRecruitmentSportsTopThreeFreeAgentsAction.fulfilled, (state, action) => {
      state.recruitmentTopThreeFreeAgentsPlayers = action.payload?.data.data || null;
    });
    builder.addCase(getRecruitmentSportsScoutingAction.fulfilled, (state, action) => {
      state.recruitmentScouting = action.payload?.data || null;
    });
    builder.addCase(getRecruitmentSportsTeamNeedsAction.fulfilled, (state, action) => {
      state.recruitmentTeamNeeds = action.payload?.data || null;
    });
    builder.addCase(getSportsPositionById.fulfilled, (state, action) => {
      state.sportsPositionById = action.payload?.data || null;
    });
    builder.addCase(getSportsPositionByPositionId.fulfilled, (state, action) => {
      state.sportsPositionByPositionId = action.payload?.data || null;
    });
    builder.addCase(getSportsProspects.fulfilled, (state, action) => {
      state.prospects = action.payload?.data?.data || null;
    });
    builder.addCase(getSportsApplicantByIdAction.fulfilled, (state, action) => {
      state.sportsApplicantById = action.payload?.data || null;
    });
    builder.addCase(getPlayerByIdAndApplicantIdAction.fulfilled, (state, action) => {
      state.sportsScoutingApplicantById = action.payload?.data?.data || null;
    });
    builder.addCase(SearchProspectAction.fulfilled, (state, action) => {
      state.addPlayersBySearch = action.payload?.data || null;
    });
    builder.addCase(scheduleInterviewDetailAction.fulfilled, (state, action) => {
      if (action.payload !== undefined) {
        state.scheduleInterviewDetail = action.payload;
      } else {
        state.scheduleInterviewDetail = null;
      }
    });
  },
});

export default slice.reducer;