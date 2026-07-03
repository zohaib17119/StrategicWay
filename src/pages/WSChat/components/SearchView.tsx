import ChatSearchComponent from "src/components/ChatSearchComponent";

const SearchView = ({ onReplyPress, endPoint, onPressSearchMessage }: {
  onReplyPress?: any, endPoint?: string, onPressSearchMessage: () => void;
}) => {

  return (
    <ChatSearchComponent
      endPoint={endPoint || 'chat/search'}
      searchField="text"
      searchType={"messages"}
      onPressSearchMessage={onPressSearchMessage}
      variant="search1"
      placeholder="Search"
      showAvatar={true}
      searchResultVarient="reply"
      onReplyPress={(info) => {
        setTimeout(() => {
          onReplyPress(info);
        }, 500);
      }}
    />
  );
};

export default SearchView;
