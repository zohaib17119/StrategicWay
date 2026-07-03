import { useState } from "react";
import VendorsLog from "../Admin/AdminHome/Components/VendorsLog";
import Button from "src/components/common/Button";
import UploadFileToVendorData from "src/components/Modals/UploadFileToVendorData";
import EmailModal from "./components/EmailModal";
import { useGds } from "src/hooks/form/useGds";
import Loader from "src/components/Loader";

const VendorLog = () => {
  const [ShowUploadModal, setShowUploadModal] = useState(false);
  const [fileAttachments, setFileAttachments] = useState([]);
  const [clearAttachmentModal, setClearAttachmentModal] = useState(false);

  const [showEmailModal, setShowEmailModal] = useState(false);
  const [checkedEmails, setCheckedEmails] = useState<string[]>([]);
  const { store: { allBusinessMail, sendBusinessMailStatus }, fetchAllBusinessMails, SendBusinessMails } = useGds();
  const [emailItems, setEmailItems] = useState<any[]>([]);

  const handleSendMailsClick = () => {
    setEmailItems([]);
    setCheckedEmails([]);
    fetchAllBusinessMails();
    setEmailItems(allBusinessMail);
    setShowEmailModal(true);
  };

  const handleEmailSubmit = () => {
    const forData = true;
    SendBusinessMails(forData, checkedEmails);
  };

  return (
    <>

      {sendBusinessMailStatus === "pending" ? 
      <Loader />
        : (
          <div>
            <div className="text-start my-3 d-flex align-items-center gap-3 ">
              <Button
                label="Upload Vendor Data"
                variant="rounded"
                onClick={() => setShowUploadModal(true)}
              />
              <Button
                variant="secondary"
                label="Send Mails"
                onClick={handleSendMailsClick} // Open modal on button click
              />
            </div>
            <VendorsLog name={"VENDORS LOG"} forVendor={"VendorLog"} />
            <UploadFileToVendorData
              fileType={"GDS"}
              show={ShowUploadModal}
              setShow={setShowUploadModal}
              varient="messagesScreenFileUploader"
              setFileAttachments={setFileAttachments}
              clearAttachmentModal={clearAttachmentModal}
              setClearAttachmentModal={setClearAttachmentModal}
              currentFilter="All"
            />

            <EmailModal
              show={showEmailModal}
              onClose={() => {
                setShowEmailModal(false);
                setEmailItems([]);
                setCheckedEmails([]);
              }}
              checkedEmails={checkedEmails}
              setCheckedEmails={setCheckedEmails}
              onSubmit={handleEmailSubmit}
              emailItems={emailItems}
            />
          </div>
        )
      }



    </>
  );
};

export default VendorLog;