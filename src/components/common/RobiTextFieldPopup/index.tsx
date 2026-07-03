import Styles from "./styles.module.scss";
import { RxCross1 } from "react-icons/rx";
import { useRobiAi } from "src/hooks/useRobiAi";
const RobiBlueGif = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Gifs/RobiAiBlue.gif";

function RobiTextFieldPopup() {
  const { setRobiConnection, setRobiTextInputOpen, RobiTextInputOpen, ConnectingToVapi } = useRobiAi()

  const handleClose = () => {
    setRobiConnection(true)
    setRobiTextInputOpen(false)
  };

  return (
    <>
      {RobiTextInputOpen && (
        <div className={`${Styles.container}`}>
          <div className={`${Styles.popup}`}>
            <div className={`${Styles.overlay}`} />
            <div className={`${Styles.content}`}>
              <div className={Styles.closeIcon} >
                <RxCross1 onClick={() => handleClose()} />
              </div>
              <div className="d-flex align-items-center justify-content-center">
                <img
                  src={RobiBlueGif}
                  alt="Logo"
                  className={`${Styles.robiBlueGif} ${ConnectingToVapi ? Styles.RobiAiloading : ""}`}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default RobiTextFieldPopup;
