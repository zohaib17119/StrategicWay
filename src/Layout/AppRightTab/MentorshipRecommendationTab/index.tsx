import { useEffect, useRef, useState } from "react";
import RecommendationLoader from "src/components/SkeltonLoaders/RecommendationLoader";
import InfiniteScroll from "react-infinite-scroll-component";
import Styles from './styles.module.scss';
import { useMentorship } from "src/hooks/form/useMentorship";
import MentorMenteeCard from "src/components/MentorMenteeCard";
import { useAuth } from "src/hooks/useAuth";
import Search from "src/components/common/Search";

const MentorshipRecommendationTab = () => {
  const recHeaderRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [UsersList, setUsersList] = useState([])
    const { user } = useAuth();

  const { applyForMentorship, getMentorshipRecommendations, store: { status } } = useMentorship();

  const fetchUsers = async (fetchNew = false) => {
    if (fetchNew) {
      const result = await getMentorshipRecommendations({ page: currentPage, limit: 10, query: '' })
      setUsersList(result?.payload?.mentorshipRecommendations)
    } else {
      const result = await getMentorshipRecommendations({ page: currentPage, limit: 10, query: '' })
      if (!result?.payload?.mentorshipRecommendations.length) return setHasMore(false)
      setUsersList([...UsersList, ...result?.payload?.mentorshipRecommendations])
      setCurrentPage(prevState => prevState + 1)
    }
  };

  useEffect(() => {
    fetchUsers()
  }, []);

  return (
    <>
      <div ref={recHeaderRef}>
        <div className="my-3">
          <Search placeholder="Search Keyword" size="x-small" icon={true} variant="underline" />
        </div>
      </div>
      <div className={Styles.RecommendationMainWrapper}>
        <InfiniteScroll
          dataLength={currentPage * 8}
          next={fetchUsers}
          hasMore={hasMore}
          height={"auto"}
          className={`${Styles.AiRecommendationScrollBar}`}
          loader={<RecommendationLoader />}
        >
          {UsersList?.map((ele) => {
            return (
              <MentorMenteeCard
                mentorTopLeftHeading={ele?.mentorshipType === "mentor" ? "Open for mentorship" : 'Seeking mentorship'}
                user={ele}
                key={ele?._id}
                rightBtnText={ele?.mentorshipType === "mentor" ? "Request Mentorship" : 'Offer Mentorship'}
                mentorTopLeftHeadingColor={ele?.mentorshipType === "mentor" ? "primary" : 'yellow'}
                rightBtnAction={() => {
                  applyForMentorship({
                    mentor: ele?.mentorshipType === "mentor" ? ele?._id : user?._id,
                    createdBy: user?._id,
                    status: "pending",
                    mentee: ele?.mentorshipType === "mentee" ? ele?._id : user?._id,
                  })
                }}
              />
            )
          })}
        </InfiniteScroll>
      </div>
    </>
  );
};

export default MentorshipRecommendationTab;
