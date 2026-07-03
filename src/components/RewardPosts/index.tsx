import { useState } from "react";
import Styles from "./styles.module.scss";
import RenderAvatar from "../common/RenderAvatar";
import { useNavigate } from "react-router-dom";
import CommunityServices from "src/Services/community.service";
import { toast } from "react-toastify";
import CommonModal from "../Modals/CommonModal";
import DeleteModalComponent from "../DeleteModalComponent";
import { FaEllipsisV, } from "react-icons/fa";

interface User {
  _id: string
  firstName: string
  lastName: string
  profilePicUrl: string
}
interface Reward {
  _id: string
  receiverUser: User
  amount: {
    points: number
  }
}
interface IRewardPosts {
  _id: string
  age: string
  reward: any
  user: User
  post: any
  getPosts?: () => void
}



const RewardPosts = ({ _id, age, reward, user, post, getPosts }: IRewardPosts) => {
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDelete = async (id) => {
    // fetch post after delete any post
    if (post?.userId === post?.reward[0]?.sender[0]?._id) {
      await CommunityServices.delete(post?._id);
      setShowDeleteModal(false)
      getPosts();
      toast.success("Post deleted successfully");
    } else {
      toast.error("You can't delete this post");
    }
  }
  return (

    <div className={Styles.postshead}>
      {/* User avatar */}
      <div className={Styles.postOwner}>
        <div className={Styles.userImg} onClick={() => {
          navigate(`/community/profile/${post?.reward[0]?.sender[0]?._id}`);
        }}>
          {/* <img
            src={post?.user?.profilePicUrl || "dummy_avatar.png"}
            alt="User Avatar"
            className={Styles.SmallImg}
          /> */}
          <RenderAvatar
            image={post?.reward[0]?.sender[0]?.profilePicUrl}
            name={post?.reward[0]?.sender[0]?.firstName + " " + post?.reward[0]?.sender[0]?.lastName}
            varaint="round"
            size="small"
          />
          <div className={Styles.AwardReceiverImg} onClick={() => {
            navigate(`/community/profile/${post?.reward[0]?.receiver[0]?._id}`);
          }}>
            {/* <img
              src={post?.reward?.receiverUser?.profilePicUrl || "dummy_avatar.png"}
              alt="User Avatar"
              className={Styles.SmallImg}
            /> */}
            <RenderAvatar
              image={post?.reward[0]?.receiver[0]?.profilePicUrl}
              name={post?.reward[0]?.receiver[0]?.firstName + " " + post?.reward[0]?.receiver[0]?.lastName}
              varaint="round"
              size="x-small"
            />
          </div>
        </div>
        <div>
          <h4><span style={{ color: 'black' }} onClick={() => {
            navigate(`/community/profile/${post?.reward[0]?.sender[0]?._id}`);
          }}>{post?.reward[0]?.sender[0]?.firstName + " " + post?.reward[0]?.sender[0]?.lastName || "you"}</span> awarded <span className={Styles.rewardPoints}>{post?.reward[0]?.amount || "100"} Points</span> to <span className={Styles.rewardReceiver} >{post?.reward[0]?.receiver[0]?.firstName + " " + post?.reward[0]?.receiver[0]?.lastName || "John Doe"}</span></h4>
          <p>{post?.age || "2 hours ago"}</p>
        </div>
      </div>

      <div className="dropdown">
        <button type="button" data-bs-toggle="dropdown" aria-expanded="false">
          <FaEllipsisV />
        </button>
        <ul className="dropdown-menu">
          <li>
            <a className="dropdown-item" onClick={() => setShowDeleteModal(true)} > Delete </a>
          </li>
        </ul>
      </div>
      <CommonModal
        show={showDeleteModal}
        setShow={(e) => setShowDeleteModal(e)}
        Component={
          <DeleteModalComponent setShow={setShowDeleteModal} title={post?.title} onSubmit={() => handleDelete(post)} />
        }
      />
    </div>
  )
}

export default RewardPosts


