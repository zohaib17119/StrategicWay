import DirectMessageProfileContent from 'src/pages/Messages/components/DirectMessageProfileContent';
import DirectChatSearch from './DirectChatSearchComponent';
import { IDirectMessage } from 'src/types';
import Styles from '../styles.module.scss';

interface IInboxInfoProps {
  chatMateId: string;
  businessId: string;
  onPressSearchMessage: (msg: IDirectMessage) => void;
}

const DirectChatHeader = ({
  chatMateId,
  businessId,
  onPressSearchMessage,
}: IInboxInfoProps) => {
  return (
    <div
      className={`d-flex align-items-center py-md-3  ${Styles.ChatWrapperHead}`}
      style={{ borderBottom: '2px solid #DBDBDB' }}
    >
      <DirectMessageProfileContent
        chatMateId={chatMateId}
        businessId={businessId}
      />
      <DirectChatSearch onPressSearchMessage={onPressSearchMessage} />
    </div>
  );
};

export default DirectChatHeader;
