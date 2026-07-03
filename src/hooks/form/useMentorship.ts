// ** Third Party Imports
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'

// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'


// ** Actions Imports
import { applyForMentorshipAction, fetchIncomingMentorshipRequestAction, fetchMenteesAction, fetchMentorsAction, fetchMentorshipRecommendationsAction, fetchIncomingMentorshipOfferAction, fetchOutgoingMentorshipOfferAction, fetchOutgoingMentorshipRequestAction, updateMentorshipPreferenceAction, updateMentorshipReqStatusAction } from 'src/store/apps/mentorship'


import { profileSchema } from '../../schema'
import { IApplyForMentorship, IMentorshipPreferences, IUpdateMentorshipReqStatus } from 'src/types/mentorship'
import { Pagination } from 'src/types/api'
import { useAuth } from '../useAuth'



export const useMentorship = () => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.mentorship)
    const { VerifyToken } = useAuth();

    const form = useForm({
        mode: 'onChange',
        resolver: yupResolver(profileSchema.update)
    })


    const getIncomingMentorshipRequest = async (pagination: Pagination) => {
        dispatch(fetchIncomingMentorshipRequestAction(pagination))
    }

    const getOutgoingMentorshipRequest = async (pagination: Pagination) => {
        dispatch(fetchOutgoingMentorshipRequestAction(pagination))
    }

    const getIncomingMentorshipOffers = async (pagination: Pagination) => {
        dispatch(fetchIncomingMentorshipOfferAction(pagination))
    }


    const getOutgoingMentorshipOffers = async (pagination: Pagination) => {
        dispatch(fetchOutgoingMentorshipOfferAction(pagination))
    }


    const getMentors = async (pagination: Pagination) => {
        dispatch(fetchMentorsAction(pagination))
    }

    const getMentees = async (pagination: Pagination) => {
        dispatch(fetchMenteesAction(pagination))
    }

    const applyForMentorship = async (data: IApplyForMentorship) => {
        dispatch(applyForMentorshipAction({ ...data })).then(() => {
            getOutgoingMentorshipRequest({ page: 1, limit: 5, query: "" });
        })
    }

    const updateMentorshipPreference = async (data: IMentorshipPreferences) => {
        dispatch(updateMentorshipPreferenceAction({ ...data }))
            .then(({ payload }: any) => {
                try {
                    VerifyToken()
                } catch (error) {
                    console.log('============API_ERROR===============');
                }
            })
    }

    const updateMentorshipReqStatus = async (id: string, data: IUpdateMentorshipReqStatus) => {
        dispatch(updateMentorshipReqStatusAction({ id, data }))
            .then(() => {
                getIncomingMentorshipRequest({ page: 1, limit: 5, query: "" });
                getMentees({ page: 1, limit: 4, query: "" });
                getMentors({ page: 1, limit: 4, query: "" });
            })
    }

    const getMentorshipRecommendations = async (pagination: Pagination) => {
        return dispatch(fetchMentorshipRecommendationsAction(pagination))
    }

    return {
        form,
        store,
        applyForMentorship,
        updateMentorshipPreference,

        getIncomingMentorshipRequest,
        getOutgoingMentorshipRequest,
        getIncomingMentorshipOffers,

        updateMentorshipReqStatus,
        getMentors,
        getMentees,
        getMentorshipRecommendations,

        getOutgoingMentorshipOffers
    }
}