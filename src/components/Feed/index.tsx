import { useEffect } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import { useFeed } from 'src/hooks/form/useFeed'
import CommunityPosts from 'src/components/CommunityPosts'
import { useLocation, useParams } from 'react-router-dom'
import CreateNewPost from "src/components/CreateNewPost";
import { useCommunity } from "src/hooks/form/useCommunity";
import SkeletonLoading from '../SkeletonLoading'
import SocialPostSkeletonLoader from '../SkeltonLoaders/SocialPostSkeletonLoader'
import { useAuth } from 'src/hooks/useAuth'
import { truncate } from 'lodash'

export default function index() {
    const { getNewsFeed, store: { posts, total: totalPosts, status } } = useFeed()
    const params = useParams()
    const { pathname } = useLocation()
    const getPostsBasedOnSrc = async () => {
        getNewsFeed()
    }
    useEffect(() => {
        getPostsBasedOnSrc()
    }, [])

    const { permission, user: authUser } = useAuth();

    const { store: { profile } } = useCommunity(null)
    return (
        <>
            {(pathname?.split('/')?.includes('social-feed') && permission['socialFeed']) || (pathname?.split('/')?.includes('resource-group-page') && permission['resourceGroupAdmin']) ?
                <CreateNewPost /> :
                (authUser._id == profile._id && permission['socialFeed'] ? <CreateNewPost />
                    : <></>)}
            <div>
                <div>
                    <SkeletonLoading
                        loaded={status === 'pending' ? false : true}
                        loader={<SocialPostSkeletonLoader />}
                    >
                        <InfiniteScroll
                            dataLength={(posts as any)?.length}
                            next={getPostsBasedOnSrc}
                            hasMore={totalPosts > (posts as any)?.length}
                            loader={<SocialPostSkeletonLoader />}
                            endMessage={<p>No more posts</p>}
                        >
                            {(posts as any)?.map((post: any) => (
                                <CommunityPosts getPosts={getPostsBasedOnSrc} key={post.id} {...post} />
                            ))}
                        </InfiniteScroll>

                    </SkeletonLoading>

                </div>
            </div>
        </>
    )
}
