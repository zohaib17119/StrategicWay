import { useRef, useState } from "react";
import Overlay from "react-bootstrap/Overlay";
import Popover from "react-bootstrap/Popover";
import EmojiPicker from "emoji-picker-react";

export default function EmojiPickerPopover({ onPick }) {
  const buttonRef = useRef(null);
  const [show, setShow] = useState(false);

  return (
    <>
      {/* Trigger Button */}
      <button
        ref={buttonRef}
        type="button"
        className="emojiTriggerBtn"
        onClick={() => {
            setShow((v) => !v)}}
      >
        😊
      </button>

      {/* Overlay Popover */}
      <Overlay
        target={() => buttonRef.current}   // ✅ FIXED
        show={show}
        placement="top"
        rootClose
        onHide={() => setShow(false)}
      >
        {(props) => (
          <Popover id="emoji-popover" {...props}>
            <Popover.Body>
              <EmojiPicker
                height={260}
                width={220}
                searchDisabled
                previewConfig={{ showPreview: false }}
                skinTonesDisabled
                onEmojiClick={(emojiData) => {
                  onPick?.(emojiData.emoji);
                  setShow(false);
                }}
              />
            </Popover.Body>
          </Popover>
        )}
      </Overlay>
    </>
  );
}
