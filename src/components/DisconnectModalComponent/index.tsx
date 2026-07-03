/* eslint-disable @typescript-eslint/no-explicit-any */
import Styles from './styles.module.scss'
import Button from "../../components/common/Button";
const disconnectImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/disconnectModalIcon.png'
import Heading from 'src/components/common/Heading';

interface IDisconnectModalComponent{
  setShow: any;
  title: string;
  platform: string;
  onSubmit: () => void;
  isLoading: boolean;
}

function DisconnectModalComponent({setShow, title, platform, onSubmit, isLoading}: IDisconnectModalComponent) {
  return (
    <>
      <div className={Styles.disconnectModalMain}>
        <div className={Styles.modalIcon}>
          <img fetchPriority="high" decoding="async"loading="lazy" src={disconnectImg} alt="Disconnect Icon" />
        </div>
        <Heading label='Disconnect Account?' variant='heading2' />
        {
          title ?
            <div>
              <p className='f16 graphik-reg'>You are disconnecting your</p>
              <p className={`f16 graphik-semibold ${Styles.accountTitle}`}>{title}</p>
            </div>
            : null
        }
        <p className={`f16 graphik-reg ${Styles.warning}`}>
          This will remove access to your {platform || 'social media'} account and all associated data will no longer be available. You can reconnect at any time.
        </p>
        <div className={Styles.buttonContainer}>
          <Button 
            label='Disconnect' 
            onClick={onSubmit} 
            variant='secondary' 
            size='large' 
            isLoading={isLoading}
          />
          <Button 
            label='Cancel' 
            onClick={() => setShow(false)} 
            variant='outlined' 
            color='black' 
            size='large' 
          />
        </div>
      </div>
    </>
  )
}

export default DisconnectModalComponent