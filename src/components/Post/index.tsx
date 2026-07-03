import { useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import communityService from "../../Services/community.service";
import ReactPlayer from "react-player";
import RewardPosts from "../RewardPosts";
import SharePost from "../SharePost";
import { Navigation, Pagination, } from 'swiper/modules';
import { Swiper, SwiperSlide } from "swiper/react";
import CommunityEventCard from "../CommunityEventCard";

interface User {
  _id: string;
  firstName: string;
  lastName: string;
  profilePicUrl: string;
}
enum PostType {
  POST = "POST",
  REWARD = "REWARD",
  EVENT = "EVENT",
  VIDEO = "VIDEO",
  PHOTO = "PHOTO",
  SHARED = "SHARED",
}
const CommunityPosts = (props: any) => {
  const [showShare, setShowShare] = useState(false);
  const [post, setPost] = useState(props);
  useEffect(() => {
    setPost(props);
  }, [props]);

  const hasMultipleImages = post.meta?.attachment?.length;
  let [shouldPlay, updatePlayState] = useState(false);

  return (
    <div className={Styles.postsMain}>

      <SharePost
        originalPost={
          post.type == PostType.SHARED
            ? ({ ...post?.post, user: post?.post?.user } as any)
            : ({ ...post, user: post?.user } as any)
        }
        show={showShare}
        setShow={setShowShare}
      />
      {
        post.type == PostType.REWARD ? <>
          <RewardPosts
            post={post}
            _id={post._id}
            age={post?.age}
            user={post?.user}
            reward={{
              _id: post?._id,
              receiverUser: post?.user,
              amount: { points: 10 },
            }}
          />
          <div className={post.meta?.attachment?.length > 0 ? Styles.post : ""}>
            <p className={Styles.caption}>{post.title}</p>
            {hasMultipleImages ?
              <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={10}
                slidesPerView="auto"
                navigation={true}
                pagination={true}
                className="chatgrpslider"
              >
                {post.meta?.attachment.map((image, index) => (
                  <SwiperSlide key={index}>
                    <div className={`${Styles.menuItem} cursor-pointer`}>
                      {image?.filetype == "video" ?

                        <ReactPlayer
                          onClickPreview={(event) => { }}
                          controls={true}
                          onPlay={() => updatePlayState(true)}
                          onPause={() => updatePlayState(false)}
                          playing={shouldPlay}
                          url={(image as any)?.url}
                        /> :
                        <img
                          style={{ width: "100%" }}
                          src={image?.url}
                          alt={`Post Image ${index + 1}`}
                          className={Styles.FullImg}
                        />}
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              : null}
          </div></>
          : post.type == PostType.EVENT ? (
            <>
              <div className="mt-4">
                <CommunityEventCard
                  _id={post?._id}
                  postOwner={
                    post?.user?.firstName + " " + post?.user?.lastName ||
                    "John Doe"
                  }
                  postPicture={post?.user?.profilePicUrl}
                  eventName={post.title}
                  eventSchedule={new Date((post?.meta as any)?.startDate).toLocaleString()}
                  varient="primary"
                  btnText={new Date((post?.meta as any)?.startDate) > new Date() ? "Add to Calender" : (new Date((post as any)?.startDate) < new Date() && (new Date((post as any)?.endDate) > new Date())) ? "Join" : ""}
                />
              </div>
            </>
          ) : (
            <>
              <div className={Styles.postshead}>
                {/* User avatar */}
                <div className={Styles.postOwner}>
                  <div onClick={() => { }} className={Styles.userImg}>
                    <img
                      src={post?.user?.profilePicUrl || "dummy_avatar.png"} // Replace with actual avatar image URL
                      alt="User Avatar"
                      className={Styles.SmallImg}
                    />
                  </div>
                  <div>
                    <h4>
                      {post?.user?.firstName + " " + post?.user?.lastName ||
                        "John Doe"}
                    </h4>
                    <p>{post?.age || "2 hours ago"}</p>
                  </div>
                </div>
              </div>
              <div className={post.meta?.attachment?.length > 0 ? Styles.post : ""}>
                <p className={Styles.caption}>{post.title}</p>
                {hasMultipleImages ?
                  <Swiper
                    modules={[Navigation, Pagination]}
                    spaceBetween={10}
                    slidesPerView="auto"
                    navigation={true}
                    pagination={true}
                    className="chatgrpslider"
                  >
                    {post.meta?.attachment.map((image, index) => (
                      <SwiperSlide key={index}>
                        <div className={`${Styles.menuItem} cursor-pointer`}>
                          {image?.filetype == "video" ?

                            <ReactPlayer
                              onClickPreview={(event) => { }}
                              controls={true}
                              onPlay={() => updatePlayState(true)}
                              onPause={() => updatePlayState(false)}
                              playing={shouldPlay}
                              url={(image as any)?.url}
                            /> :
                            <img
                              style={{ width: "100%" }}
                              src={image?.url}
                              alt={`Post Image ${index + 1}`}
                              className={Styles.FullImg}
                            />}
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                  : null}
              </div>
            </>
          )}
    </div>
  );
};

export default CommunityPosts;
