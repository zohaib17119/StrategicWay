/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { PiCopySimpleLight } from "react-icons/pi";
import "./style.css";

const CopyEmailAndlinkINterviewModal = (props: any) => {
  const { password, link, onHide } = props;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const navigate = useNavigate();

  const handleOkClick = () => {
    // Redirect to "/recruiting/interview"
    if(props.module == "SportsRecruiting"){
     navigate("/sports-recruiting/interview");
    } else{
      navigate("/recruiting/interview");
    }
    // Close the modal
    onHide();
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleCopyEmail = () => {
    copyToClipboard(password);
    setCopiedEmail(true);
    setTimeout(() => {
      setCopiedEmail(false);
    }, 1500);
  };

  const handleCopyLink = () => {
    copyToClipboard(link);
    setCopiedLink(true);
    setTimeout(() => {
      setCopiedLink(false);
    }, 1500);
  };

  return (
    <Modal {...props} size="md" backdrop="static" centered closeButton>
      <Modal.Body>
        <div className="row">
          <div className="col-md-12 text-center py-3 mainHeading">
            <h4>Meeting Information</h4>
            <p>Make it easy! Copy the link and password for your meeting.</p>
          </div>
          <div className="col-md-12 mt-4">
            <div className="row align-items-center">
              <div className="col-md-4 text-center ">
                <h6>Meeting Link: </h6>
              </div>
              <div className="col-md-7">
                <input
                  type="text"
                  placeholder="Enter Meeting Link"
                  value={link}
                  className="form-control custom-input-field"
                  readOnly
                />
              </div>
              <div className="col-md-2 text-center mt-3 CopiedBtn">
                <span className="copy-icon" onClick={() => handleCopyLink()}>
                  {copiedLink ? "Copied!" : <PiCopySimpleLight className="CopyIcon" />}
                </span>
              </div>
            </div>
          </div>
          <div className="col-md-12">
            <div className="row align-items-center">
              <div className="col-md-4 text-center ">
                <h6>Password: </h6>
              </div>
              <div className="col-md-7">
                <input
                  type="password"
                  placeholder="Enter Meeting Password"
                  value={password}
                  className="form-control custom-input-field"
                  readOnly
                />
              </div>
              <div className="col-md-2 text-center mt-3 CopiedBtn2">
                <span className="copy-icon" onClick={() => handleCopyEmail()}>
                  {copiedEmail ? "Copied!" : <PiCopySimpleLight className="CopyIcon" />}
                </span>
              </div>
            </div>
          </div>
          <div className="col-md-12 my-2 OkBtn">
            <button className="Next-btn" type="button" onClick={handleOkClick}>
              Continue
            </button>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default CopyEmailAndlinkINterviewModal;
