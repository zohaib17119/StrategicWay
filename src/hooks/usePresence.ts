/* eslint-disable @typescript-eslint/no-explicit-any */

// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../store'

// ** Actions Imports
import {
    addUserPresenceAction,
} from '../store/apps/presence'
import _ from 'lodash'
import { IPresenceInfo } from 'src/types/presence'


export const usePresence = () => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.presence)

    // FETCH SURVEY for USERS MODULE
    const setUserPresenceStatus = async (data : IPresenceInfo) => {
        dispatch(addUserPresenceAction(data))
    }

    const getSingleUserPresenceRecord = (userId, businessId) => {
        if(!userId || !businessId ) return null  
        const presenceId = userId + "-" + businessId;
        const userRecord = _.find(store.presenceInfo, (data: IPresenceInfo) =>
            data.presenceId === presenceId)
        return userRecord
    }

    const isUserOnline = (userId: string, businessId: string) : boolean | null  =>  {    
        if(!userId || !businessId ) return null  
        const userRecord = getSingleUserPresenceRecord(userId, businessId);
        if(!userRecord) return null;
        return userRecord?.status === "online"; 
    }


    return {
        store,
        setUserPresenceStatus,
        getSingleUserPresenceRecord,
        isUserOnline
    }

}
