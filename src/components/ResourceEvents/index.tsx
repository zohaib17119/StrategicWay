import React from 'react'
import CommunityEventCard from '../CommunityEventCard'
import { useResourceGroup } from 'src/hooks/form/useResourceGroup'
const ResourceEvents = () => {
  const { getGroupEvents, store: { events } } = useResourceGroup()
  React.useEffect(() => {
    getGroupEvents()
  }, [])

  return (
    <>

      {events?.length && events?.map((post: any) => (
        <CommunityEventCard
          _id={post?._id}
          postOwner={
            post?.userId?.firstName + " " + post?.userId?.lastName ||
            "John Doe"
          }
          postPicture={post?.userId?.profilePicUrl}
          eventName={post.title}
          eventSchedule={new Date((post?.meta as any)?.startDate).toLocaleString()}
          varient="primary"
          btnText={new Date((post?.meta as any)?.startDate) > new Date() ? "Add to Calender" : (new Date((post as any)?.startDate) < new Date() && (new Date((post as any)?.endDate) > new Date())) ? "Join" : "View Details"}
        />
      ))}

    </>
  )
}

export default ResourceEvents