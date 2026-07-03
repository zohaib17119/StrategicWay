import Styles from './styles.module.scss'
import { ProgressBar } from 'react-bootstrap';
const SliderPopupComponent = ({ screenSharingUser, screenSharingRef, show, setShow, width, height, progressBar=0 }) => {
  const handleDismiss = () => {
    setShow(!show);
  };  
  return (

    <div className={!show ? Styles.showPopup : Styles.hidePopup}>
      <div className={`${Styles.miniText} d-flex align-items-center bg-white px-2  justify-content-between w-100  position-relative`}>

        {
          <span>
            {screenSharingUser?.name} is presenting
          </span>
        }

        <span className="c-white cursor-pointer" onClick={handleDismiss}>
          Dismiss
        </span>
      </div>
      <ProgressBar
        style={{ width: width, height: "5px" }}
        variant="red" animated={true} now={progressBar} />
      <video
        ref={screenSharingRef}
        autoPlay
        muted
        playsInline
        style={{
          width: width,
          height: "200px",
          borderRadius: "0px 0px 10px 10px",
          background: "#000",
          display: "flex",
          marginBottom: 0,
          objectFit: "cover"
        }}

      />
    </div>
  )
}

export default SliderPopupComponent
