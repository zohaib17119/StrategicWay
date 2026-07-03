import { useMemo, useState } from "react";
import {
  RiMessage2Line,
  RiMailLine,
  RiInstagramLine,
  RiLinkedinBoxLine,
} from "react-icons/ri";
import { HiOutlineChevronRight } from "react-icons/hi";
import CreateNewDirectChatModal from "src/Layout/AppSidebar/InboxTab/DirectChat/CreateNewDirectChatModal";
import Styles from "./styles.module.scss";
import Search from "src/components/common/Search";
import { messages } from "src/constants/Inbox";
import Heading from "src/components/common/Heading";

const Inbox = () => {
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const renderChannelIcon = (channel: string) => {
    if (channel === "mail") return <RiMailLine />;
    if (channel === "instagram") return <RiInstagramLine />;
    if (channel === "linkedin") return <RiLinkedinBoxLine />;
    return <RiMessage2Line />;
  };

  return (
    <section className={Styles.inboxPage}>
      {/* ================= HEADER ================= */}
      <div className={Styles.headerWrap}>
        {/* Row 1 */}
        <div className={Styles.topRow}>
          <Heading
            label="Inbox"
            variant="heading1"
            customClasses="f40 graphik-medium singleLineText"
          />

          <button
            type="button"
            className={Styles.messageButton}
            onClick={() => setShowMessageModal(true)}
          >
            <span className={Styles.messageText}>Message</span>
            <span className={Styles.messagePlus}>+</span>
          </button>
        </div>

        {/* Row 2 */}
        <div className={Styles.bottomRow}>
          <div className={Styles.filterRow}>
            <span>Filter</span>
            <HiOutlineChevronRight />
          </div>

          <div className={Styles.searchWrapper}>
            <Search
              placeholder="Search"
              icon={true}
              variant="search1"
              value={inputValue}
              onChange={handleSearchChange}
            />
          </div>
        </div>
      </div>

      {/* ================= MESSAGE LIST ================= */}
      <div className={Styles.messageList}>
        {messages.map((message) => (
          <div key={message.id} className={Styles.messageItem}>
            <div className={Styles.avatar}>
              <img src={message.avatar} alt={message.name} />
            </div>

            <div className={Styles.messageContent}>
              <div className={Styles.messageHeader}>
                <span className={Styles.messageName}>{message.name}</span>
                <span className={Styles.messageDash}>-</span>
                <span className={Styles.messagePreview}>
                  {message.preview}
                </span>
              </div>
              <div className={Styles.messageMeta}>{message.time}</div>
            </div>

            <div className={Styles.messageChannel}>
              {renderChannelIcon(message.channel)}
            </div>
          </div>
        ))}
      </div>

      <CreateNewDirectChatModal
        show={showMessageModal}
        onHide={() => setShowMessageModal(false)}
      />
    </section>
  );
};

export default Inbox;