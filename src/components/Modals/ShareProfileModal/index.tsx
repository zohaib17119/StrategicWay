import { useRef, useState } from "react";
import Styles from "./styles.module.scss";
import { MdOutlineContentCopy } from "react-icons/md";
import { IoCheckmark, IoClose } from "react-icons/io5";

interface IShareModal {
  link: string;
  onClose: () => void;
}

function ShareModal({ link, onClose }: IShareModal) {
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className={Styles.overlay} onClick={onClose}>
      <div className={Styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={Styles.header}>
          <h3>Share Profile</h3>
          <button className={Styles.closeBtn} onClick={onClose}>
            <IoClose />
          </button>
        </div>
        <p className={Styles.subtitle}>Copy the link below to share this profile</p>
        <div className={Styles.inputWrapper}>
          <input
            ref={inputRef}
            type="text"
            readOnly
            value={link}
            className={Styles.linkInput}
            onFocus={(e) => e.target.select()}
          />
          <button className={Styles.copyBtn} onClick={handleCopy}>
            {copied ? <IoCheckmark /> : <MdOutlineContentCopy />}
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShareModal;