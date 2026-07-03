import ChatSearchComponent from "src/components/ChatSearchComponent";
import Styles from "../styles.module.scss";

const SearchView = ({ onReplyPress, endPoint, onPressSearchMessage }: { onReplyPress: any, endPoint?: string, onPressSearchMessage: () => void }) => {

  return (
    <div className={Styles.chatSearch}>
      <ChatSearchComponent
        endPoint={endPoint || 'chat/search'}
        searchField="text"
        searchType={"messages"}
        variant="search1"
        placeholder="Search"
        showAvatar={true}
        onPressSearchMessage={onPressSearchMessage}
        searchResultVarient="reply"
        onReplyPress={(info) => {
          setTimeout(() => {
            onReplyPress(info);
          }, 500);
        }}
      />
    </div>
  );
};

export default SearchView;
