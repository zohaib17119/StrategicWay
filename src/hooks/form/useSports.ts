
import { useEffect, useMemo } from 'react'

// ** Third Party Imports
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'

// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'

// ** Import Custom hooks

// ** Actions Imports

import { exampleSchema } from '../../schema'

import {

    fetchAction,
    addAction,
    updateAction,
    deleteAction,
    fetchUpComingMatches,
    fetchTeamStanding,
    fetchTeamLeaders,
    fetchTeamDashboard,
    fetchTeamRoster,
    fetchTeamRosterById,
    fetchPlayerById,
    fetchPlayerByApiId,
    fetchPlayerByName,
    fetchPlayerByTeamId,
    fetchAllTeams,
    fetchAllSportsWorkspace,
    fetchOpponentTeamId,
    fetchPlayerAnalysisAction,
    fetchRecommendationDat,
    fetchPlayerVideos,
    fetchSportsRecommendations,
    fetchSportStanding

} from 'src/store/apps/sports'
import { s } from '@fullcalendar/core/internal-common'

const defaultValues = {
    name: '',
}

export const useSports = (serviceId: string | null) => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.sports)
    const teamNameModuleModifier = useSelector((state: RootState) => state.auth.selectedSportsModule)
    const sportNameModuleModifier = useSelector((state: RootState) => state.auth.selectedSports)

    
    const form = useForm({
        defaultValues,
        mode: 'onChange',
        resolver: yupResolver(exampleSchema.add)
    })

    useEffect(() => {
        serviceId && dispatch(fetchAction(serviceId))
    }, [serviceId])

    useMemo(() => {
        if (store.sports && serviceId) {
            // @ts-ignore
            form.setValue('name', store.sports.name)
        }
        else {
            form.setValue('name', '')
        }
    }, [store.sports, serviceId])

    const getAllTeams = async (sportsName: any) => {
        dispatch(fetchAllTeams(sportsName));
    }
    const getAllSportsWorkspace = async (query: string) => {
        dispatch(fetchAllSportsWorkspace(query));
    }
    const getAnalyzePlayer = async (playerSlug: string, sportsName: string) => {
        dispatch(fetchPlayerAnalysisAction({ player_slug: playerSlug, sports_name: sportsName }));
    }
    const getTeamStanding = async () => {
        dispatch(fetchTeamStanding({
            sportsName: sportNameModuleModifier,
            teamName: teamNameModuleModifier
        }));
    }
    const getSportStandings = async () => {
        dispatch(fetchSportStanding({ sportsName: sportNameModuleModifier }));
        console.log("sportNameModuleModifier", sportNameModuleModifier)
    }
    const getTeamData = async () => {
        dispatch(fetchTeamDashboard({
            sportsName: sportNameModuleModifier,
            teamName: teamNameModuleModifier
        }));
    }
    const getTeamLeaders = async () => {
        dispatch(fetchTeamLeaders({
            sportsName: sportNameModuleModifier,
            teamName: teamNameModuleModifier
        }));
    }
    const getTeamRoster = async () => {
        dispatch(fetchTeamRoster({
            sportsName: sportNameModuleModifier,
            teamName: teamNameModuleModifier
        }));
    }
    const getTeamRosterById = async (teamID: string) => {
        dispatch(fetchTeamRosterById({
            sportsName: sportNameModuleModifier,
            teamId: teamID
        }));
    }
    const getOpponentID = async (opponentTeamID: string) => {
        dispatch(fetchOpponentTeamId({ opponentTeamID }));
    }
    const getRecommendationData = async (coordinates: any, content: string) => {
        dispatch(fetchRecommendationDat({
            coordinates: coordinates,
            content: content
        }));
    }
    const getUpComingMatches = async () => {
        dispatch(fetchUpComingMatches({
            sportsName: sportNameModuleModifier,
            teamName: teamNameModuleModifier
        }));
    }
    const getPlayerById = async (playerId: string) => {
        dispatch(fetchPlayerById(playerId))
    }
    const getPlayerByApiId = async (playerApiId: string) => {
        dispatch(fetchPlayerByApiId({ sportsName: sportNameModuleModifier, playerApiId }))
    }
    const getplayerVideos = async (playerId: string) => {
        dispatch(fetchPlayerVideos({ sportsName: sportNameModuleModifier, playerId: playerId }))
    }
    const getPlayerByName = async (playerName: string) => {
        dispatch(fetchPlayerByName(playerName))
    }
    const getPlayerByTeamId = async (teamId: string) => {
        dispatch(fetchPlayerByTeamId(teamId))
    }
    const getSportsRecommendations = async () => {
        dispatch(fetchSportsRecommendations())
    }
    useEffect(() => {
    }, [teamNameModuleModifier])

    const addExample = async (data: any) => {
        dispatch(addAction({ ...data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }

    const updateExample = async (id: string, data: any) => {
        dispatch(updateAction({ id, data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }

    const deleteExample = async (id: string) => {
        dispatch(deleteAction(id))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }

    return {
        form,
        store,
        addExample,
        updateExample,
        deleteExample,
        getUpComingMatches,
        getAllTeams,
        getTeamStanding,
        getTeamLeaders,
        getTeamData,
        getTeamRoster,
        getPlayerById,
        getPlayerByApiId,
        getAllSportsWorkspace,
        getTeamRosterById,
        getOpponentID,
        getAnalyzePlayer,
        getRecommendationData,
        getplayerVideos,
        getSportsRecommendations,
        getSportStandings,
    }

}
