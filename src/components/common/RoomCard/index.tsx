/* eslint-disable @typescript-eslint/no-explicit-any */
import Heading from "../Heading";
import global from "src/global.module.scss";


const userImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/p6.png";

const RoomCard = (props:any) => {
  return (
    <div className={ `${global.cardBox} `}>
      <Heading label={props.roomName} />
      <p className={`${global.pGray} ${global.f16} ${'pb-2'}`}> {props.room_description} </p>
      <div className={`${global.dflexCenter}`}>
          <div className={`${global.roundImg} ${global.roundImg20}`}>
            <img fetchPriority="high" decoding="async"loading="lazy" src={userImg} alt="members" />
          </div>
          <div className={`${global.roundImg} ${global.roundImg20}`}>
            <img fetchPriority="high" decoding="async"loading="lazy" src={userImg} alt="members" />
          </div>
          <div className={`${global.roundImg} ${global.roundImg20}`}>
            <img fetchPriority="high" decoding="async"loading="lazy" src={userImg} alt="members" />
          </div>
      </div>
    </div>
  );
};

export default RoomCard;
