import RecognitionUser from "../Recognition/RecognitionUser";
import Styles from "./styles.module.scss";
import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function RecognitionUserList(props: {
  userList: any,
  expandByDefault?: boolean;
}) {
  const [expand, setExpand] = useState(() => props.expandByDefault);
  const displayUntil = () => (expand ? props.userList.length : 4);
  const toggleExpand = (): void => setExpand((prev) => !prev);
  return (
    <>
      {props?.userList?.length && props?.userList?.slice(0, displayUntil()).map((user, idx) => {
        return (
          <RecognitionUser
            id={user?.sender?._id}
            userImg={user?.sender?.profilePicUrl}
            username={user?.sender?.firstName + " " + user?.sender?.lastName}
            time={user?.data}
          />
        )
      })}
      {props?.userList?.length > 4 && (
        <div
          className={Styles.viewAllBtn + " " + Styles.viewAllContainer}
          onClick={toggleExpand}
        >

      <span>
        <span>{!expand ? 'View More' : 'View Less'}</span>
        {!expand ? <FaChevronDown /> : <FaChevronUp />}
      </span>
        </div>
      )}
    </>
  )
}

RecognitionUserList.defaultProps = {
  expandByDefault: false
}

export default RecognitionUserList;