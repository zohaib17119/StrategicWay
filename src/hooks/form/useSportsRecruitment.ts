import {useSelector,useDispatch} from 'react-redux';
import { RootState, AppDispatch } from "../../store";
import {
    addFavPlayerAction, 
    addProspectsAction, 
    addSportsTeamNeedsAction, 
    getDashboardCountsAction, 
    getPlayerByIdAndApplicantIdAction, 
    getRecruitmentSportsDarftAction, 
    getRecruitmentSportsFreeAgentsAction, 
    getRecruitmentSportsScoutingAction, 
    getRecruitmentSportsTeamNeedsAction, 
    getRecruitmentSportsTopThreeDarftAction, 
    getRecruitmentSportsTopThreeFreeAgentsAction, 
    getSportsApplicantByIdAction, 
    getSportsPositionById, 
    getSportsPositionByPositionId, 
    getSportsProspects, 
    SearchProspectAction, 
    addSkillRatingAction, 
    UpdateContactPlayerAction, 
    userAllSportsScheduleInterviews, 
    postSportsInterviewScheduleAction, 
    deleteSportsScheduleInterviewAction, 
    updateSportsScheduledInterviewAction,
    addApplicantNotes
} from 'src/store/apps/sportsRecruitment';

export const useSportsRecruitment = () =>{
    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.sportsRecruitment);
    
    const getAllDashboardCounts = async () =>{
        return dispatch(getDashboardCountsAction());
    };
    const getRecruitmentSportsDarft = async (sportsName: string, query: string) => {
        dispatch(getRecruitmentSportsDarftAction({
            sportsName: sportsName,
            query: query
        }));
    };
    const getRecruitmentSportsTopThreeDarft = async (sportsName: string) => {
        dispatch(getRecruitmentSportsTopThreeDarftAction(sportsName));
    };
    const getRecruitmentSportsFreeAgents = async (sportsName: string, query: string) => {
        dispatch(getRecruitmentSportsFreeAgentsAction({
            sportsName: sportsName,
            query: query
        }));
    };
    const getRecruitmentSportsTopThreeFreeAgents = async (sportsName: string) => {
        dispatch(getRecruitmentSportsTopThreeFreeAgentsAction(sportsName));
    };
    const getRecruitmentSportsScouting = async (sportsName: string, query: string) => {
        dispatch(getRecruitmentSportsScoutingAction({
            sportsName: sportsName,
            query: query
        }));
    };
    const getRecruitmentSportsTeamNeeds = async (query: string) => {
        dispatch(getRecruitmentSportsTeamNeedsAction(query));
    };
    const getSportsPositionByPlayerId = async (playerId: string) => {
        dispatch(getSportsPositionById(playerId));
    };
    const getSportsPositionByPosition = async (positionId: string) => {
        dispatch(getSportsPositionByPositionId(positionId));
    };
    const getSportsApplicantById = async (positionId: string) => {
        dispatch(getSportsApplicantByIdAction(positionId));
    };
    const getSportsProspectsByPostion = async (positionId: string) => {
        dispatch(getSportsProspects(positionId));
    };
    const getPlayerByIdAndApplicantId = async (playerId: string,applicantId: string) => {
        dispatch(getPlayerByIdAndApplicantIdAction({
            playerId: playerId,
            applicantId: applicantId
        }));
    }
    const addNotesAction = async (applicantId: string, data: any) => {
        return dispatch(addApplicantNotes({ applicantId, data }));
    }
    const addSportsTeamNeeds = async (data) => {
        return dispatch(addSportsTeamNeedsAction({ ...data }))
    }
    const addProspects = async (data) => {
        return dispatch(addProspectsAction({ ...data }))
    }
    const addFavPlayer = async (postionId:string , data : any) => {
        return dispatch(addFavPlayerAction({ postionId, data }))
    }
    const updatePlayerContact = async (playerId:string , data : any) => {
        return dispatch(UpdateContactPlayerAction({ playerId, data }))
    }
    const addPlayerSkillsRating = async (postionId:string , data : any) => {
        return dispatch(addSkillRatingAction({ postionId, data }))
    }
    const searchProspectsToAdd = async (sportsName: string, searchData : any) => {
        return dispatch(SearchProspectAction({sportsName,searchData}));
    }
    const scheduleSportsInterviewForCandidate = async (
        data: any,
        callbackForGettingMeetingInfo: Function,
        setScheduleInterviewSuccessModal: any
      ) => {
        dispatch(postSportsInterviewScheduleAction({ ...data })).then(
          ({ payload }: any) => {
            try {
              if (payload?.statusCode == "10001") return;
              callbackForGettingMeetingInfo(payload);
              setScheduleInterviewSuccessModal(true);
            } catch (error) {
              console.log("============API_ERROR===============");
            
            }
          }
        );
      };
      //   update schedule Interview
      const updateSportsScheduledInterviewForCandidate = async (
        data: any,
        isNavigateAllow?: boolean,
        showToast?: boolean,
        showLoader?: boolean,
      ) => {
        dispatch(updateSportsScheduledInterviewAction({ data, showToast,showLoader })).then(
          ({ payload }: any) => {
            try {
              if (payload?.statusCode == "10001") return;
            } catch (error) {
              console.log("============API_ERROR===============");
            
            }
          }
        );
      };
      //   delete schedule Interview
      const deleteSportsScheduledInterview = async (data: any) => {
        dispatch(deleteSportsScheduleInterviewAction(data)).then(({ payload }: any) => {
          try {
            if (payload?.statusCode == "10001") return;
          } catch (error) {
            console.log("============API_ERROR===============");
            console.log(payload);
            console.log("====================================");
          }
        });
      };
    return{
        store,
        getAllDashboardCounts,
        getRecruitmentSportsDarft,
        getRecruitmentSportsFreeAgents,
        getRecruitmentSportsScouting,
        getRecruitmentSportsTeamNeeds,
        getSportsPositionByPlayerId,
        addSportsTeamNeeds,
        getSportsPositionByPosition,
        getRecruitmentSportsTopThreeDarft,
        getRecruitmentSportsTopThreeFreeAgents,
        getSportsApplicantById,
        getPlayerByIdAndApplicantId,
        getSportsProspectsByPostion,
        updatePlayerContact,
        addProspects,
        addFavPlayer,
        searchProspectsToAdd,
        addPlayerSkillsRating,
        scheduleSportsInterviewForCandidate,
        updateSportsScheduledInterviewForCandidate,
        deleteSportsScheduledInterview,
        userAllSportsScheduleInterviews,
        addNotesAction
        
    };
}