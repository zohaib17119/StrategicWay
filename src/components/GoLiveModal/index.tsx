import { lazy, useEffect, useRef, useState } from "react";
import { Col, Form, Modal, Row } from "react-bootstrap";
import Styles from "./styles.module.scss";
import Button from 'src/components/common/Button'
import ConnectionSuggestion from "src/components/CreateNewEventModal/connectionSuggestion";
import Heading from "../common/Heading";
import { CiCamera } from "react-icons/ci";
import { IoMicOutline } from "react-icons/io5";
import { useLiveStream } from "src/hooks/form/useLiveStream";
const InputField = lazy(() => import("src/components/common/Form/InputField"));
import { LiveStreamType } from "src/schema/liveStream";
import ControlledRadioGroup from "../common/Form/ControlledRadioGroup";
import { liveStreamTypeObj } from "src/constants/liveStream";
import TextArea from "../common/TextArea";
import { ILiveStream } from "src/types/liveStream";
import SearchAndSelectUserInput from "../SearchAndSelectUserInput";
import { useAuth } from "src/hooks/form/useAuth";
import { useSearch } from "src/hooks/form/useSearch";
import { useAppSelector } from "src/store";
import cameraPermissionManager from "src/utils/cameraPermissionManager";
interface IGoLiveModal {
  show: boolean;
  setShow: (param: boolean) => void;
}

const GoLiveModal = ({ show, setShow }: IGoLiveModal) => {
  const [isCameraOn, setIsCameraOn] = useState(false)
  const [selectedInviteUsers, setSelectedInviteUsers] = useState([]);
  const {liveStreamForm: {control,handleSubmit,watch,reset},createLiveStream} = useLiveStream()
  const { getFollewers } = useAuth(null);

  const followers = useAppSelector((state) => state.auth.followers);
  const followersLoading = useAppSelector((state) => state.auth.followersLoading);


  const { resetSearchResult } = useSearch()
  const handleClose = () => {
    setShow(false);
  };
  const videoref = useRef(null)
  const scheduleValue = watch("type");
  const [videoDevices, setVideoDevices] = useState([])
  const [audioDevices, setAudioDevices] = useState([])
  const [isCameraPermission, setIsCameraPermission] = useState(true)

  const playCamera = async () => {
    // First check permission without requesting
    let hasPermission = await cameraPermissionManager.checkCameraPermission();
    
    if (!hasPermission) {
      // Only request permission if not already granted
      hasPermission = await cameraPermissionManager.requestCameraPermission();
    }
    
    if (hasPermission) {
      setIsCameraOn(true)
      setIsCameraPermission(true)
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoref.current.srcObject = stream
      videoref.current.play()
      const mediaDevices = await navigator.mediaDevices.enumerateDevices()
      const aDevices = mediaDevices.filter(
        (device) => device.kind === 'audioinput'
      );
      const vDevices = mediaDevices.filter(
        (device) => device.kind === 'videoinput'
      );
      setAudioDevices(aDevices)
      setVideoDevices(vDevices)
    } else {
      setIsCameraOn(true)
      setIsCameraPermission(false)
    }
  }

  useEffect(() => {
    if (show) {
      getFollewers()
    } else {
      const tracks = videoref.current?.srcObject?.getTracks();
      tracks && tracks.forEach((track: any) => track.stop());
      setIsCameraOn(false)
      reset()
      setSelectedInviteUsers([])
      resetSearchResult()
    }
  }, [show])

  const onChangeCameraHandler = async (e) => {
    // First check permission without requesting
    let hasPermission = await cameraPermissionManager.checkCameraPermission();
    
    if (!hasPermission) {
      // Only request permission if not already granted
      hasPermission = await cameraPermissionManager.requestCameraPermission();
    }
    
    if (hasPermission) {
      let list = await navigator.mediaDevices.enumerateDevices()
      let selected = list.filter((item: MediaDeviceInfo) => item.deviceId == e.target.value)
      if (selected?.length) {
        videoref.current.srcObject = selected[0]
        videoref.current.play()
      } else {
        videoref.current.srcObject = null
      }
    } else {
      console.error("Camera permission denied");
    }
  }

  const [onSubmitLoading, setOnSubmitLoading] = useState(false)
  const onSubmit = async (data: ILiveStream) => {
    setOnSubmitLoading(true)
    if (selectedInviteUsers?.length > 0) {
      let ids = selectedInviteUsers.map((item: any) => {
        return {
          userId: item._id,
          role: 'viewer',
          email: item?.email
        }
      })
      data.invite = [...ids]
    }
    await createLiveStream(data)
    setOnSubmitLoading(false)
  }

  const onSelectSuggestionsHandler = (selectedUser: any) => {
    let su = [...selectedInviteUsers]
    let isUserExist = su.filter((item: any) => item._id === selectedUser._id)
    if (isUserExist.length > 0) {
      alert('You already selected this user.')
      return
    }
    setSelectedInviteUsers([...su, selectedUser])
  }
  if(!show){
    const tracks = videoref.current?.srcObject?.getTracks();
    tracks && tracks.forEach((track: any) => track.stop());
  }

  return (
    <>
      <Modal
        show={show}
        onHide={handleClose}
        dialogClassName={Styles.modal800w}
        contentClassName={Styles.modalBody}
        centered
        scrollable
        fullscreen="sm-down"
      >
        <Modal.Header closeButton>
          <Modal.Title>Go Live</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col md={6}>
                <div className={Styles.liveCam}>
                  <Heading label="Test" />
                  <div className={Styles.videoContainer}>
                    {isCameraOn ? (isCameraPermission ? (
                      <video autoPlay ref={videoref} >
                      </video>
                    ) :
                      <div className={Styles.disabledContainer}>
                        <div className={Styles.disabledCameraDescription}>
                          <h5>No Camera Permission</h5>
                          <span>Camera permission denied. Please check your browser settings to enable camera access.</span><br />
                          <span>{`setting > Content > Camera`}</span>
                        </div>
                      </div>)
                      : (
                        <div className={Styles.disabledContainer}>
                          <div className={Styles.LiveIcon}>
                          </div>
                          <div className={Styles.disabledCameraDescription}>
                            <CiCamera className={Styles.IconStyling} />
                            <h5>Allow to access camera</h5>
                            <span>Your browser is not allowing Live Producer access to your camera. Go to your browser settings and allow Camera permission.</span>
                            <div className={Styles.retryBtn} onClick={() => playCamera()}>Allow Permission</div>
                          </div>
                        </div>
                      )}
                  </div>
                </div>

                <div className={Styles.AddingSomePadding}>
                  <Heading label="Settings" />
                  <div className={Styles.InlineIconAndSelecter}>
                    <CiCamera className={Styles.IconStyling} />
                    <Form.Select aria-label="Default select example" className={Styles.customInputRight} onChange={onChangeCameraHandler}>
                      <option>Select Camera Source</option>
                      {videoDevices.map((vDevices: any) => {
                        return <option value={vDevices.deviceId}>{vDevices.label}</option>
                      })}
                    </Form.Select>
                  </div>

                  <div className={`${Styles.InlineIconAndSelecter} mt-4`}>
                    <IoMicOutline className={Styles.IconStyling} />
                    <Form.Select aria-label="Default select example" className={Styles.customInputRight}>
                      <option>Select Microphone Source</option>
                      {audioDevices.map((aDevices: any) => {
                        return <option value={aDevices.deviceId}>{aDevices.label}</option>
                      })}
                    </Form.Select>
                  </div>
                </div>
                <Form.Group className={`${Styles.AddSomeMArginTop} mb-3`} controlId="schedule">
                  <ControlledRadioGroup
                    control={control}
                    name="type"
                    options={liveStreamTypeObj}
                    varient="borderLess"
                  />
                  <div>
                    {
                      scheduleValue === LiveStreamType.SCHEDULE ?
                        <Row>
                          <Col md={6}>
                            <InputField control={control} type="datetime-local" name="startDate" label="Start Date" />
                          </Col>
                          <Col md={6}>
                            <InputField control={control} type="datetime-local" name="endDate" label="End Date" />
                          </Col>
                        </Row>
                        : ''
                    }
                  </div>
                </Form.Group>
              </Col>
              <Col md={6}>
                <div className={Styles.GiveSomeMArginLeft}>
                  <Heading label="Details" />
                  <Form.Group className="mb-3" controlId="title">
                    <InputField control={control} name="title" label="title" />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="description">
                    <TextArea control={control} name="description" label="Description" />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="connection">
                    <br />
                    <SearchAndSelectUserInput
                      searchField="firstName , lastName"
                      resultArray={selectedInviteUsers}
                      setResultArray={setSelectedInviteUsers}
                      endPoint="/user/user-profile/search"
                      label="Invite"
                      placeholder="Select for invite"
                      layoutType="normal"
                      showSelected={true}
                    />
                    <div className={`${Styles.secondary}`}>Suggestions</div>
                    {followersLoading ? <span>Loading...</span> : followers?.length > 0 ? <ConnectionSuggestion
                      followers={followers} onSelectSuggestions={onSelectSuggestionsHandler} /> : <span>No Suggestions</span>}
                  </Form.Group>
                </div>
              </Col>
            </Row>
            <div style={{ display: 'flex', justifyContent: 'end' }}>
              <Button type="submit" label={onSubmitLoading ? 'Creating...': 'Create'} size="smallBtn" />
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default GoLiveModal;
