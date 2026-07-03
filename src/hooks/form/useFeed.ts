// ** Third Party Imports
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'

// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'

// ** Import Custom hooks

// ** Actions Imports
import {

    getNewsFeed as getNewsFeedAction,
    getUserProfileFeed as getUserProfileFeedAction,
    resourceGroupFeed as resourceGroupFeedAction,
    addAction as add
} from '../../store/apps/communityFeed'

import { exampleSchema } from '../../schema'
import { useLocation, useParams } from 'react-router-dom'

const defaultValues = {
    posts: [],
    status: "idle",
    totalPosts: 0,

}
export const useFeed = () => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.communityFeed)
    const form = useForm({
        defaultValues,
        mode: 'onChange',
        resolver: yupResolver(exampleSchema.add)
    })
    const { pathname } = useLocation()
    const params = useParams();
    const getNewsFeed = async () => {
        if (pathname?.split('/')?.includes('social-feed')) {
            return await dispatch(getNewsFeedAction());
        } else if (pathname?.split('/')?.includes('resource-group-page')) {
            return await dispatch(resourceGroupFeedAction({ id: params?.id }));
        } else {
            return await dispatch(getUserProfileFeedAction({ id: params?.id }));
        }

    };
    const addPost = async (data: any) => {
        return await dispatch(add({ ...data }));
    }

    return { store, form, getNewsFeed, addPost }

}
