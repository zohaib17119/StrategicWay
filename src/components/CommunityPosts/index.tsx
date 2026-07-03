import { useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import IconButton from "../common/IconButton";
import { RiSendPlane2Line, RiShareForwardLine } from "react-icons/ri";
import communityService from "../../Services/community.service";
import PostComment from "./PostComment";
import ReactPlayer from "react-player";
import RewardPosts from "../RewardPosts";
import SharePost from "../SharePost";
import Post from "../Post";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { HiDotsHorizontal } from "react-icons/hi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import CommunityEventCard from "../CommunityEventCard";
import RenderAvatar from "../common/RenderAvatar";
import { FaRegComment } from "react-icons/fa";
import { AiOutlineLike } from "react-icons/ai";
import CommunityServices from "src/Services/community.service";
import DeleteModalComponent from "../DeleteModalComponent";
import CommonModal from "../Modals/CommonModal";
import { useAuth } from "src/hooks/useAuth";
import Button from "../common/Button";

interface Reward {
  receiverUser: User;
  amount: {
    points: number;
  };
}
 interface User {
  _id: string;
  firstName: string;
  lastName: string;
  profilePicUrl: string;
}
 interface Comment {
  _id: string;
  userIdFrom: User;
  text: string;
}
 enum EventType {
  PUBLIC = "PUBLIC",
  PRIVATE = "PRIVATE",
}
 interface PostMeta {
  attachment: any[];
  startTime: Date;
  endTime: Date;
  type: EventType;
  invite: string[];
  meetingUrl: string;
  commentsCount: number;
  likesCount: number;
  postActivitiesCount: number;
  sharesCount: number;
}
enum PostType {
  POST = "POST",
  REWARD = "REWARD",
  EVENT = "EVENT",
  VIDEO = "VIDEO",
  PHOTO = "PHOTO",
  SHARED = "SHARED",
}
interface ICommunityPosts {
  _id: string;
  type: PostType;
  isLiked: boolean;
  totalLikes: number;
  comments: Comment[];
  user: User;
  age: string;
  meta: PostMeta;
  description: string;
  title: string;
  totalComments: number;
  totalShares: number;
  reward?: Reward;
  userId: any;
  getPosts?: () => void;
}

const CommunityPosts = (props: ICommunityPosts) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const navigate = useNavigate();
    const { user } = useAuth();
  const [showShare, setShowShare] = useState(false);
  let [shouldPlay, updatePlayState] = useState(false);

  function generateRandomKey(length) {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let randomKey = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      randomKey += characters.charAt(randomIndex);
    }
    return randomKey;
  }
  const [post, setPost] = useState(props);
  const [comment, setComment] = useState<any>();
  useEffect(() => {
    setPost(props);
  }, [props]);

  const handleShare = async (text: any = null) => {

    await communityService.commentSharePost({
      action: "SHARE",
      postId: (post as any)?.posts[0]?._id ? (post as any)?.posts[0]._id : post?._id,
    });
    await communityService.add({
      type: PostType.SHARED,
      title: "",
      postId: (post as any)?.posts[0]?._id ? (post as any)?.posts[0]._id : post?._id,
    })
    toast.success("Post shared successfully");
    props.getPosts();
    setShowShare(false);
  };

  const handleDelete = async (id) => {
    // fetch post after delete any post
    if (post?.userId === user?._id) {
      await CommunityServices.delete(post?._id);
      setShowDeleteModal(false)
      props.getPosts();
      toast.success("Post deleted successfully");
    } else {
      toast.error("You can't delete this post");
    }
  }

  const hasMultipleImages = post.meta?.attachment?.length > 1;

  const createText = (toFilter: Array<any>, filter: string, text: string) => {
    let returnString = "";
    let plural = (post as any)?.postactivities?.filter((a) => a.action == filter && a.userId == user?._id).length > 1 ? "s" : "";
    if ((post as any)?.postactivities?.filter((a) => a.action == filter && a.userId == user?._id)) {
      if ((post as any)?.postactivities?.filter((a) => a.action == filter && a.userId == user?._id) && (post as any)?.postactivities?.filter((a) => a.action == filter && a.userId != user?._id).length > 1) {
        returnString = text + plural + ":" + "You and " + ((post as any)?.postactivities?.filter((a) => a.action == filter && a.userId == user?._id).length - 1) + " other" + plural;
      } else {
        returnString = text + plural + ":" + "You";
      }
    }
    return returnString;
  }


  return (
    <div className={Styles.postsMain}>
      <SharePost
        originalPost={(post as any)?.posts[0] ?? post}
        show={showShare}
        getPosts={props.getPosts}
        setShow={setShowShare}
      />
      {post.type == PostType.REWARD ? (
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
          getPosts={props.getPosts}
        />
      ) : (
        <div className={Styles.postshead}>
          {/* User avatar */}
          <div
            onClick={() => {
              navigate(`/community/profile/${post.userId}`);
            }}
            className={Styles.postOwner}
          >
            <RenderAvatar
              image={post?.user?.profilePicUrl}
              name={post?.user?.firstName + post?.user?.lastName}
              varaint="round"
              size="small"
            />
            {/* </div> */}
            <div>
              <h4>
                {post.type == PostType.EVENT ? (
                  <>
                    {post?.user?.firstName +
                      " " +
                      post?.user?.lastName +
                      " Hosting An Event" || "John Doe"}
                  </>
                ) : (
                  <>
                    {post?.user?.firstName + post?.user?.lastName ||
                      "John Doe"}
                  </>
                )}
              </h4>
              <p className={Styles.postedTime}>{post.age || "2 hours ago"}</p>
            </div>
          </div>

          <div className="dropdown">
            <button
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <HiDotsHorizontal />
            </button>
            <ul className="dropdown-menu">
              <li>
                <a
                  className="dropdown-item"
                  onClick={() => setShowDeleteModal(true)}
                >
                  Delete
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Post content */}

      <div className={post.meta?.attachment?.length > 0 ? Styles.post : ""}>
        {post.type == "EVENT" ? (
          null
        ) : (
          <>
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
                      {(image as any)?.filetype == "video" ?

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
                          src={(image as any)?.url}
                          alt={`Post Image ${index + 1}`}
                          className={Styles.FullImg}
                        />}
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              :
              (post?.meta?.attachment[0]?.filetype == "video" ?
                <div className={Styles.menuItem}>

                  <ReactPlayer
                    onClickPreview={(event) => { }}
                    controls={true}
                    onPlay={() => updatePlayState(true)}
                    onPause={() => updatePlayState(false)}
                    playing={shouldPlay}
                    url={post?.meta?.attachment[0]?.url}
                  />
                </div>
                :
                <>
                  {post?.meta?.attachment[0]?.url && (
                    <img
                      style={{ width: "100%" }}
                      src={post.meta.attachment[0].url}
                      alt={`Post Image`}
                      className={Styles.FullImg}
                    />
                  )}
                </>
              )
            }
          </>
        )}
        {post.type == PostType.SHARED ? (
          <>
            <Post {...(post as any)?.posts[0]} />
          </>
        ) : (
          <></>
        )}
        {post.type == PostType.EVENT ? (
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
          <></>
        )}
      </div>
      {/* Reacted users */}
      <div className={`${Styles.reactedUsers} ${Styles.dflexSpaceBt}`}>
        {(post as any)?.postactivities?.find((a) => a.action == "REACT") ? (
          <div className={Styles.postCount}>
            <span>
              {createText((post as any)?.postactivities, "REACT", " Like")}
            </span>
          </div>
        ) : (
          <></>
        )}
        <div className={Styles.postCount}>
          {(post as any)?.postactivities?.find((a) => a.action == "COMMENT") ? (
            <span>
              {createText((post as any)?.postactivities, "COMMENT", " Comment")}
            </span>
          ) : (
            <></>
          )}
          {(post as any)?.postactivities?.find((a) => a.action == "SHARE") ? (
            <span className={Styles.shareText}>
              {createText((post as any)?.postactivities, "SHARE", " Share")}
            </span>
          ) : (
            <></>
          )}
        </div>
      </div>

      {/* Post actions (like, comment, share) */}
      <div className={`${Styles.dflexSpaceBt} ${Styles.postActionBtns}`}>
        <Button
          label="Like"
          variant="transparent"
          iconLocation="before"
          color={(post as any)?.postactivities?.filter((a) => a.action == "REACT" && a.userId == user?._id)?.length ? "primary" : "darkGrayColor"}
          icon={<AiOutlineLike className="f28" />}
          onClick={async () => {
            const result = await communityService.reactPost({
              deleted: (post as any)?.postactivities?.filter((a) => a.action == "REACT" && a.userId == user?._id)?.length > 0 ? true : false,
              postId: post._id,
              reaction: "THUMBSUP",
            });

            setPost(result?.data?.data?.post[0]);
          }}
        />
        <Button
          label="Comments"
          variant="transparent"
          color="darkGrayColor"
          iconLocation="before"
          icon={<FaRegComment className="f28" />}
          onClick={async () => {
            const res = await communityService.getCommentsByPostId(post._id);
            const meta = { ...post.meta, commentsCount: post?.meta?.commentsCount + 1 }
            setPost({ ...post, comments: res.data.data.comments, meta });
          }}
        />
        <div className="dropdown">
          <button type="button" data-bs-toggle="dropdown" aria-expanded="false">
            <Button
              label="Share"
              variant="transparent"
              color="darkGrayColor"
              iconLocation="before"
              icon={<RiShareForwardLine className="f28" />}
            />
          </button>
          <ul className="dropdown-menu">
            <li>
              <a className="dropdown-item" onClick={handleShare}>
                Share Now
              </a>
            </li>
            <li>
              <a
                className="dropdown-item"
                onClick={() => {
                  setShowShare(true);
                }}
              >
                Share with Thoughts
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={Styles.comments}>
        {post.comments?.map((comment) => (
          <PostComment user={user} post={post} postComment={comment} />
        ))}
      </div>
      <div className={`${Styles.postCommentBox} ${Styles.dflexSpaceBt}`}>
        <div>
          <RenderAvatar
            image={user?.profilePicUrl}
            name={user?.firstName + user?.lastName}
            varaint="round"
            size="m-small"
          />
        </div>
        <div className={Styles.commentInp}>
          <input
            type="text"
            placeholder="write a comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>
        <div className={Styles.commentBtnWrapper}>
          <IconButton
            variant="primary"
            disable={!comment}
            icon={<RiSendPlane2Line />}
            onClick={() => {
              communityService.commentSharePost({
                text: comment,
                postId: post._id,
                userId: post.userId._id,
                action: "COMMENT",
              });
              setPost({
                ...post,
                comments: [
                  ...((post.comments || []) as any),
                  {
                    text: comment,
                    _id: generateRandomKey(10),
                    userIdFrom: user,
                  },
                ],
                totalComments: (post.totalComments || 0) + 1,
              });
              setComment("");
            }}
          />
        </div>
      </div>
      <CommonModal
        show={showDeleteModal}
        setShow={(e) => setShowDeleteModal(e)}
        Component={
          <DeleteModalComponent setShow={setShowDeleteModal} title={post?.title} onSubmit={() => handleDelete(post)} />
        }
      />
    </div>

  );
};

export default CommunityPosts;
