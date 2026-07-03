
const inst1Img = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/inst1.png";
import RecentFriend from "src/components/common/RecentFriend";
import Styles from "./styles.module.scss";

const ConnectSuggestion = ({ followers, onSelectSuggestions }) => {
  return (
    <div>
      <div className={Styles.recentFriendsMain}>
        {followers.map((item: any) => {
          return <div onClick={() => onSelectSuggestions(item)}>
            <RecentFriend userImg={item.coverPicUrl || inst1Img} userName={`${item.firstName} ${item.lastName}`} />
          </div>
        })}
      </div>
    </div>
  );
};

export default ConnectSuggestion;
