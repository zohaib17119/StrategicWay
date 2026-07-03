import { useState } from "react";
import Styles from "./styles.module.scss";
import IconButton from "../common/IconButton";
import { RiSendPlane2Line } from "react-icons/ri";
import communityService from "../../Services/community.service"
import PostComment from "./PostComment";

const comment = ({
  user,
  post,
  postComment
}) => {
  function generateRandomKey(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let randomKey = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      randomKey += characters.charAt(randomIndex);
    }
    return randomKey;
  }

  const [reply, setReply] = useState("")
  const [comment, setComment] = useState(postComment)
  const [showReplyField, setShowReplyField] = useState(false)
  return (

    <>
      <div className={Styles.commentOwner}>
        <div className={Styles.commentUserImg}>
          {
            <img
              src={comment.userIdFrom.profilePicUrl}
              alt="CurrentUser"
              className={Styles.SmallImg}
            />
          }
        </div>
        <div>
          <h5>
            {comment.userIdFrom.firstName + comment.userIdFrom.lastName}
          </h5>
          <p className={Styles.comment}>{comment.text}</p>
          <div className={Styles.reactedUsers}>

            <span onClick={() => {
              communityService.reactPost({
                deleted: comment.isLiked,
                postId: post._id,
                reaction: "THUMBSUP",
                commentId: comment._id
              })
              setComment({ ...comment, totalLikes: !comment.isLiked ? comment.totalLikes + 1 : comment.totalLikes - 1, isLiked: !comment.isLiked })
            }} style={comment.isLiked ? { color: "#2394ae" } : {}} className={Styles.likeButton}>Like</span>
            {comment.totalLikes ? <span className={Styles.replyButton}>{`${comment.totalLikes} `} Likes </span> : <></>}
            <span onClick={() => { setShowReplyField(true) }} className={Styles.replyButton}>Reply</span>
            {comment.totalReplies ? <span onClick={async () => {
              const res = await communityService.getRepliesByCommentId(comment._id)
              setComment({
                ...comment,
                replies: res.data.data.replies
              })
            }} className={Styles.replyButton}>{`${comment.totalReplies} `} replies </span> : <></>}
          </div>
          {
            showReplyField ?
              <><div className={`${Styles.postCommentBox} ${Styles.dflexSpaceBt}`}>
                <div className={Styles.commentUserImg}>
                  <img
                    src={user.profilePicUrl}
                    className={Styles.SmallImg}
                  />
                </div>

                <div className={Styles.commentInp}>
                  <input type="text" placeholder="write a comment" value={reply} onChange={(e) => setReply(e.target.value)} />
                </div>

                <IconButton
                  variant="primary"
                  disable={!reply}
                  icon={<RiSendPlane2Line />}
                  onClick={() => {

                    communityService.commentSharePost({
                      text: reply,
                      postId: post._id,
                      userId: post.userId._id,
                      action: "REPLY",
                      commentId: comment._id
                    })
                    setComment({
                      ...comment,
                      replies: [...(comment.replies || []) as any, {
                        text: reply,
                        _id: generateRandomKey(10),
                        userIdFrom: user
                      }],
                      totalReplies: (comment.totalReplies || 0) + 1
                    })
                    setReply("")
                    setShowReplyField(false)
                  }}
                />

              </div>
              </> : <></>
          }
          {comment.replies?.map((reply) => <PostComment user={user} post={post} postComment={reply} />)}
        </div>
      </div>
    </>
  )
}

export default comment 