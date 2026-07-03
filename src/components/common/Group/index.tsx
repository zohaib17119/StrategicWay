import { useNavigate } from "react-router-dom";
import Styles from "./styles.module.scss";
import { getInitials } from "src/utils/getInitials";
interface IGroup {
  id?: string;
  fontVariant?: string;
  border?: string;
  image?: string;
  heading?: string;
  subHeading?: string;
  variant?: string;
  action?: any;
  instName?: string;
  redirectUrl?: string;
  onNotificationClick?: any;
  senderDetail?: any;
  initialStyle?: React.CSSProperties;
  isRead? : boolean;
}
function Group({
  fontVariant = "small",
  variant,
  redirectUrl,
  onNotificationClick,
  senderDetail,
  isRead,
  ...props
}: IGroup) {
  const navigate = useNavigate();
  const azureUrl = `https://stgstretegic.blob.core.windows.net/business-public/business/${senderDetail?.businessId}/user/${senderDetail?.senderId}/profile`;
  return (
    <div
      className={`${Styles[variant]} ${Styles.GroupMain} ${props.border ? Styles[props.border] : ""
        }`}
      onClick={onNotificationClick}
    >
      <div
        className={`${Styles.Group} cursor-pointer`}
        onClick={() => navigate(redirectUrl)}
      >
        <span className={Styles.grpImg}>
          {/* <img fetchPriority="high" decoding="async"loading="lazy" src={azureUrl} alt="Group" /> */}
          {props?.image ? (
            <img fetchPriority="high" decoding="async"loading="lazy" src={props?.image} alt={props?.heading} />
          ) : (
            <p className={Styles.avatarStyling}>
              {" "}
              {getInitials(props?.heading)}{" "}
            </p>
          )}
        </span>
        <span className={Styles.grpName}>
          <h4 className={`${Styles[fontVariant]} ${fontVariant}`}> {props.heading} </h4>
          {props.subHeading ? <p> {props.subHeading} </p> : ""}
        </span>
      </div>
      {/* <div>{isRead ? "Read" : "Unread"}</div> */}
      {props.action ? <span>{props.action}</span> : ""}
    </div>
  );
}

export default Group;
