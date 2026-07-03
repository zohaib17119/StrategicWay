import { useLocation } from "react-router-dom";
import { Dropdown } from "react-bootstrap";
import { BsThreeDots } from "react-icons/bs";
import Styles from "../styles.module.scss";

const MessageAction = (props) => {
  const location = useLocation();
  const validOptionForAdToTask = ["groupChat", "subSpaceChat", "resourceGroup"];
  return (
    <span className={`${Styles.time}  cursor-pointer `}>
      {props?.isMine ? (
        <Dropdown placement="top" className={Styles.dropDown}>
          <Dropdown.Toggle
            variant="Info"
            className="asset-uploading-dropdown px-0"
          >
            <BsThreeDots />
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item onClick={props?.onEditMessagePress}>
              Edit Message
            </Dropdown.Item>
            <Dropdown.Item onClick={props?.onDeleteMessagePress}>
              Delete Message
            </Dropdown.Item>
            {/* {props?.text_reply == null && (
              <Dropdown.Item onClick={props?.onReplyPress}>Reply</Dropdown.Item>
            )} */}
            {validOptionForAdToTask?.includes(location?.state?.info) && (
              <Dropdown.Item onClick={props?.onAddTaskPress}>
                Add To Task
              </Dropdown.Item>
            )}
          </Dropdown.Menu>
        </Dropdown>
      ) : !props?.isMine && props?.text_reply == null ? (
        <>
        {
          validOptionForAdToTask?.includes(location?.state?.info) ? (
            <Dropdown placement="top" className={Styles.dropDown}>
              <Dropdown.Toggle
                variant="Info"
                className="asset-uploading-dropdown px-0"
              >
                <BsThreeDots />
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {/* <Dropdown.Item onClick={props?.onReplyPress}>Reply</Dropdown.Item> */}
                <Dropdown.Item onClick={props?.onAddTaskPress}>
                    Add To Task
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          ) : null
        }
        </>
      ) : null}
    </span>
  );
};

export default MessageAction;
