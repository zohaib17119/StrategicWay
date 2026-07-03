import { Col, Modal, Row, } from "react-bootstrap";
import { useState } from "react";
import { FaTimes } from "react-icons/fa"; 
import { RiImageLine } from "react-icons/ri";
import TransactionServices from "../../Services/transaction.service";
import { useLocation } from "react-router-dom";
import SearchAndSelectUserInput from "../SearchAndSelectUserInput";
import { toast } from "react-toastify";
import uploadToCloudinary from "src/utils/cloudinary";
import { useFeed } from "src/hooks/form/useFeed";
import Styles from "./styles.module.scss";
import Button from "../common/Button";
const pdfIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png";

interface ICreateNewRewardModal {
  show: boolean;
  setShow: (param: boolean) => void;

}

const CreateNewRewardModal = ({
  show,
  setShow,

}: ICreateNewRewardModal) => {

  const { addPost, store: { status } } = useFeed()
  const [recepientPts, setRecepientPts] = useState<number[]>([]);
  const [sendingStatus, setSendingStatus] = useState<
    "idle" | "sending" | "failed" | "success"
  >("idle");
  const handleChangePts = (pts: number, index) => {
    let temp = [...recepientPts];
    temp[index] = pts;
    setRecepientPts(temp);
  };
  const [recepientMsg, setRecepientMsg] = useState("");
  const [userRewardList, setUserRewardList] = useState({
    [generateRandomKey(10)]: { user: {}, points: {} },
  });
  const [selectedUsers, setSelectedUsers] = useState([]);
  function generateRandomKey(length) {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let randomKey = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      randomKey += characters.charAt(randomIndex);
    }
    return randomKey;
  }


  const videoSupportedFormats = ["video/mp4"];
  const photoSupportedFormats = ["image/png", "image/gif", "image/jpeg"];


  const handleClose = () => {
    setShow(false);
  };


  const { getNewsFeed } = useFeed()
  const { pathname } = useLocation();

  const [filesSelect, setFilesSelect] = useState<string[] | []>([]);

  const allFiles = (e) => {
    const files = e.target.files;
    setFilesSelect([...filesSelect, ...files]);
  };

  const deSelectFile = (file: any) => {
    setFilesSelect((oldArray: any) => {
      return oldArray.filter((i: any) => i !== file);
    });
  };
  const postAdd = async () => {
    if (recepientPts.length == 0 || selectedUsers.length == 0) {
      return toast.error("Please enter valid points/Recipients")
    }


    const bodyData = selectedUsers.map((user, index) => {
      return {
        receiver: user._id,
        points: recepientPts[index],
      };
    });

    try {
      const res = await TransactionServices.rewardPoints(bodyData);

      // Check if points are not enough
      if (res.data.statusCode === "10001") {
        toast.error("Points are not enough");
        return; // Don't continue if points are not enough
      }

      for (let i = 0; i < res?.data?.data?.length; i++) {
        let resourceGroupId = null;
        if (pathname.includes("resource-group-page")) {
          resourceGroupId = pathname.split("/")[pathname.split("/").length - 2];
        }

        let attachment_array = [];
        for (const file of filesSelect) {
          const response = await uploadToCloudinary(file);
          const filetype = (file as any)?.type?.split("/")[0];
          const url = response.url;
          attachment_array = [...attachment_array, { url, filetype }];
        }

        await addPost({
          title: recepientMsg,
          type: "REWARD",
          meta: { attachment: attachment_array },
          description: recepientMsg,
          rewardId: res?.data?.data[i],
          resourceGroupId,
        } as any);
      }

      handleClose();
      getNewsFeed();
    } catch (error) {
      // Handle other errors here
      toast.error("Points are not enough");
    }
  };

  return (
    <>
      {/* Rewards Modal */}
      <Modal
        show={show}
        onHide={handleClose}
        dialogClassName={`${Styles.custom_width}`}
        centered
        contentClassName={`${Styles.rounded}`}
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <p className="fw-semibold fs-2">Create Post</p>
          </Modal.Title>
        </Modal.Header>
        <hr className="mx-3" />
        <Modal.Body>
          {Object.keys(userRewardList).map((key, index) => (
            <Row style={{ paddingBottom: "16px" }}>
              <Col md="8" className={Styles.toggleParent}>
                <div className={Styles.selectUser}>
                  <SearchAndSelectUserInput
                    searchField="firstName , lastName"
                    resultArray={selectedUsers}
                    setResultArray={setSelectedUsers}
                    layoutType="normal"
                    endPoint="/user/user-profile/search"
                    showSelected={true}
                    varaint="round"
                  />
                </div>
              </Col>
              <Col md="4" className={Styles.toggleParent}>


                <div className={Styles.selectPoint}>
                  <div>
                    {recepientPts[index] === 0 && (
                      <>
                        <div className={Styles.rewardPoints}>
                          <p>How Many?</p>
                          <p>
                            <span> points</span>{" "}
                          </p>
                        </div>
                      </>
                    )}
                    {recepientPts[index] !== 0 && (
                      <div>
                        {recepientPts[index] === 0 ? (
                          ""
                        ) : (
                          <>
                            <div className={Styles.rewardPoints}>
                              <input
                                type="number"
                                value={recepientPts[index]}
                                placeholder="Points"
                                onChange={(e) =>
                                  handleChangePts(
                                    parseInt(e.target.value, 10),
                                    index
                                  )
                                }
                              />
                              <p>
                                <span> points</span>{" "}
                              </p>
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Col>

            </Row>
          ))}
          <Row className="px-3 pt-3">
            <textarea
              placeholder="What's on your mind?"
              rows={5}
              cols={600}
              className={`${Styles.rewardTextArea} rounded-3`}
              value={recepientMsg}
              onChange={(e) => {
                setRecepientMsg(e.target.value);
              }}
            />
          </Row>
          <div className={Styles.createpostBtnsMain}>
            <div className={Styles.createpostBtns}>

              <div>
                <label htmlFor="uploadimg" className={`${Styles.fileUpload}`}>
                  <RiImageLine />
                  <p>Photo/Video</p>
                  <input
                    type="file"
                    id="uploadimg"
                    multiple
                    accept={videoSupportedFormats.concat(photoSupportedFormats).join(",")}
                    onChange={allFiles}
                    className={Styles.customFile}
                  />
                </label>
              </div>
              <div className={Styles.selected_files_main}>
                {filesSelect?.map((elem: any, index: number) => {
                  return (
                    <div className={Styles.uploadedImg_div} key={index}>
                      <img fetchPriority="high" decoding="async"className={Styles.uploadedImg_view} src={elem?.name?.split(".")[1] === "pdf" ? pdfIcon : typeof elem == "string" ? elem : URL.createObjectURL(elem)}
                      />
                      <FaTimes
                        onClick={() => deSelectFile(elem)}
                      />
                      {elem?.name?.split(".")[1] === "pdf" ? (
                        <p className="f12 pl-5"> {elem.name && elem.name} </p>
                      ) : (
                        ""
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            {sendingStatus === "sending" && (
              <Button
                variant="isLoadinga"
                disable={true}
                disabled={true}
                label="Sending"
                size="smallBtn"
              />
            )}
            {sendingStatus === "idle" && (
              <Button label="Post" size="smallBtn" onClick={postAdd} isLoading={status === "pending" ? true : false} />
            )}
          </div>

        </Modal.Body>
      </Modal>


    </>
  );
};
export default CreateNewRewardModal;
