import { lazy, useState } from "react";
import { toast } from "react-toastify";
import Styles from "./styles.module.scss";
import Modal from "react-bootstrap/Modal";
import Button from 'src/components/common/Button'
const FileUploader = lazy( () => import("src/components/common/Form/FileUploader") );
import { FaFile } from "react-icons/fa6";
import { RxCross1 } from "react-icons/rx";
import Heading from "src/components/common/Heading";
import { useRobiChatBot } from "src/hooks/form/UseRobiBot";
import InputField from "src/components/common/Form/InputField";

interface ICloneVoiceModal {
  show: boolean;
  setShow: (param: boolean) => void;
}

const CloneVoiceModal = ({ show, setShow}: ICloneVoiceModal) => {
  const [voiceName, setVoiceName] = useState("");
  const [uploadedAssets, setUploadedAssets] = useState(null);
  const [uploadedUrl, setUploadedUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const formData = new FormData();


  const handleClose = () => {
    setVoiceName("");
    setUploadedAssets(null);
    setUploadedUrl(null);
    setShow(false);
  };

  const { 
    form: {
      control,
      getValues,
      },
    addCloneVoice 
  } = useRobiChatBot();

  const onSubmit = async () => {

    const inps = getValues()
    if (!inps?.voice_name) {
      toast.error("Voice name is required.");
      return;
    }

    if (!uploadedAssets.name) {
      toast.error(
        "Please provide at least one voice sample."
      );
      return;
    }
    setIsLoading(true);

      if (uploadedAssets?.name) {
        formData.append("name", inps?.voice_name);
        formData.append("description", "");
        formData.append("file", uploadedAssets);
        addCloneVoice(formData).then(() => {
          setIsLoading(false);
          handleClose()
        })
      }

  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      dialogClassName={`${Styles.width_550}`}
      contentClassName={`p-2`}
    >
      <Modal.Header className="pb-0" closeButton>
        <Modal.Title>Clone a Voice</Modal.Title>
      </Modal.Header>
      <Modal.Body>
      <div className='mt-4'>
          {!uploadedUrl && (
            <>
              <InputField control={control} varaint="borderBottom" name="voice_name" label="Name" />

              <Heading label="Upload voice samples" variant="heading4" />
              <p className="f16 c-gray graphik-reg my-2">
                Upload a clean voice recordings to clone a voice.
              </p>

              <FileUploader
                multiple={true}
                customClass="simpleButton"
                labelOftheButton="Upload File"
                acceptExtension={"audio/*"}
                getUploadedFile={(e) => {
                  setUploadedAssets(e.target.files[0]);
                }}
              />
              {uploadedAssets?.name ? (
                <div className={`d-flex my-1 gap-2 align-items-center`}>
                  <FaFile className="f16 c-primary graphik-reg" />
                  <p className="f16 c-primary graphik-reg">
                    {uploadedAssets.name}
                  </p>
                  <RxCross1 onClick={() => { setUploadedAssets(null); }}
                    className="cursor-pointer c-gray f16 graphik-reg"
                  />
                </div>
              ) : (
                ""
              )}
            </>
          )}

          <div className="d-flex align-items--center justify-content-end mt-3">
              <Button
                label="Start Cloning"
                type="button"
                isLoading={isLoading ? true : false}
                style={{ width: "190px", height: "38px", }}
                disable={!voiceName && !uploadedAssets}
                customClasses={`${Styles.postBtn}`}
                onClick={onSubmit}
              />
          </div>
      </div>
      </Modal.Body>
    </Modal>
  );
};

export default CloneVoiceModal;
