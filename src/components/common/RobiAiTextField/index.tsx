import Styles from "./styles.module.scss";
const RobiIconBlack = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/ROBIColorIconSvg.svg"
import { BsSoundwave } from "react-icons/bs";
import { useRobiAi } from "src/hooks/useRobiAi";
import { VscSend } from "react-icons/vsc";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

function RobiAiTextField({ placeholder, InputPrompt, setInputPrompt, onSubmit, handleKeyDown, loading = false, style = {}, inputStyle = {}, iconStyle = {}, sendIconStyle = {}, showVoiceIcon = true, inputClassName = "" }) {
  const { setRobiConnection, RobiConnection } = useRobiAi()

  return (
    <div>
      <div className={`${Styles.RobiTextField}`} style={style}>
        <img fetchPriority="high" decoding="async"loading="lazy" src={RobiIconBlack} className={Styles.RobiIconBlack} style={iconStyle} />
        <input
          className={`${Styles.InputField} ${inputClassName}`}
          placeholder={placeholder}
          type="text"
          value={InputPrompt}
          disabled={loading}
          onChange={(e) => setInputPrompt(e.target.value)}
          style={inputStyle}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && InputPrompt.trim()) {
              e.preventDefault();
              onSubmit();
            } else if (handleKeyDown) {
              handleKeyDown(e);
            }
          }}
        />
        <div className="d-flex gap-3">

          {showVoiceIcon && (
            <div>
              <BsSoundwave className={`${Styles.AudioIcon} ${RobiConnection ? Styles.WaveIconActive : null}`} onClick={() => {
                if (!loading) {
                  setRobiConnection(!RobiConnection)
                }
              }} />
            </div>
          )}
          <div>
            {loading ? (
              <div style={{
                width: "28px",
                height: "28px",
                border: "2px solid rgba(35, 148, 174, 0.2)",
                borderTopColor: "#2394ae",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite"
              }} />
            ) : (
              <VscSend
                className={Styles.SubmitIcon}
                style={sendIconStyle}
                onClick={() => {
                  if (!loading && InputPrompt.trim()) {
                    onSubmit();
                  }
                }}
              />
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default RobiAiTextField;