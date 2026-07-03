import Button from "../common/Button"
import Styles from "./styles.module.scss"
import RenderAvatar from "../common/RenderAvatar";
import { useCommunity } from "src/hooks/form/useCommunity";
import { toast } from "react-toastify";
import { useAuth } from "src/hooks/useAuth";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
interface IFollowers {
  followerName?: string;
  followerRole?: string;
  followerImg?: string;
  userID?: string;
}
const Followers = ({ userID, followerName, followerRole, followerImg }: IFollowers) => {
  const createChatCollection = async (id) => {
  };
  const {  followUserProfile } = useCommunity(null)

    const { user } = useAuth();

  const [render, setRender] = useState(false);
  const onFriendFollow = (userid) => {
    if ((user as any)?.following?.includes(userid)) {
      toast.error("User already followed")
    } else {
      toast.success("User followed successfully")
      followUserProfile(userid)
    }
    setRender(!render)
  }

  useEffect(() => {

  }, [render])

  return (
    <>
      <div className={`d-flex justify-content-between ${Styles.Followers}`} >
        <div className={`d-flex align-items-center `}>
          <Link to={`/community/profile/${userID}`}>
            <RenderAvatar
              image={followerImg}
              name={followerName}
              varaint="round"
              size="small"
            />
          </Link>
          <p className={Styles.followerName}>{followerName}</p>
        </div>
        <div className="d-flex align-items-center">
          <p>{followerRole} </p>
          <div>
            <Button onClick={() => createChatCollection(userID)} label="Message" variant="outlined" />
          </div>
          <div className={Styles.Followtn}>{
            (user as any)?.following?.includes(userID) ? <>
              <Button onClick={() => onFriendFollow(userID)} label="Unfollow" variant="transparent" />
            </> :
              <Button onClick={() => onFriendFollow(userID)} label="Follow Back" variant="transparent" />
          }
          </div>
        </div>
      </div>
    </>
  )
}

export default Followers