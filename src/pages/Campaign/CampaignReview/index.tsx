import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Modal, Form, Col, Row, Dropdown } from 'react-bootstrap';
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Navigation, Pagination, } from 'swiper/modules';
import { Swiper, SwiperSlide } from "swiper/react";
import Can from "src/components/Can";
import PageHeader from "src/components/PageHeader";
import WorkspaceParticipants from "src/components/WorkspaceParticipants";
import Loading from "src/components/Loading";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
import AudioPlayer from "src/pages/WorkspaceFilePreview/AudioPlayer";
import ColoredBox from "src/components/ColouredBoxComponent";
import { headersAdmin } from "src/config/navigation";
import { roles } from "src/constants/roles";
import Styles from "./styles.module.scss";

import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import AddColorBox from "src/components/AddColorComponent";
import { IoChevronBackOutline } from "react-icons/io5";



const CampaignReview = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const store = useSelector((state: any) => state.campaign);
  let pageLocationInstance = location?.state;

  const pageHeadRef = useRef(null);
  const [pageHeaderHeight, setPageHeaderHeight] = useState(0);
  const [campaignReviewAssetsInfo, setCampaignReviewAssetsInfo] = useState([]);
  const [loading, setLoading] = useState("idle");

  const allocateDataForCampaignReviewAsset = () => {
    const currentCampaignDetails = { ...pageLocationInstance?.campaignInfo };
    if (currentCampaignDetails) {
      const getNativeInfo =
        currentCampaignDetails?.position?.designCampaign?.native;
      const getDisplayInfo =
        currentCampaignDetails?.position?.designCampaign?.display;
      const getVideoInfo =
        currentCampaignDetails?.position?.designCampaign?.video;
      const getAudioInfo =
        currentCampaignDetails?.position?.designCampaign?.audio;
      let mergeExistingInfo = [];
      if (getNativeInfo && getNativeInfo !== undefined) {
        mergeExistingInfo?.push(getNativeInfo);
      }
      if (getDisplayInfo && getDisplayInfo !== undefined) {
        mergeExistingInfo?.push(getDisplayInfo);
      }
      if (getVideoInfo && getVideoInfo !== undefined) {
        mergeExistingInfo?.push(getVideoInfo);
      }
      if (getAudioInfo && getAudioInfo !== undefined) {
        mergeExistingInfo?.push(getAudioInfo);
      }
      if (mergeExistingInfo) {
        setCampaignReviewAssetsInfo(mergeExistingInfo);
      }
    }
  };
  const recognizeAndRenderAttachedAssetInfo = (slideImage) => {
    const extension = String(slideImage?.filePath?.type)?.split("/")?.pop();
    if (extension == "jpg" || extension == "jpeg" || extension == "png") {
      return (
        <img fetchPriority="high" decoding="async"loading="lazy" src={URL.createObjectURL(slideImage?.filePath)} alt="campaigns" />
      );
    } else if (
      extension == "mp4" ||
      extension == "mov" ||
      extension == "avi" ||
      extension == "webm" ||
      extension == "mkv" ||
      extension == "flv" ||
      extension == "gif"
    ) {
      return (
        <video width="100%" height="430" controls>
          <source src={URL.createObjectURL(slideImage?.filePath)} />
        </video>
      );
    } else if (
      extension == "mp3" ||
      extension == "wav" ||
      extension == "webm" ||
      extension == "aac" ||
      extension == "aiff" ||
      extension == "mpeg"
    ) {
      return (
        <AudioPlayer
          audioFile={URL.createObjectURL(slideImage?.filePath)}
          annotations={[]}
          customContainerClasses={"w-100"}
          waveHeight={230}
          showCommentButton={false}
        />
      );
    } else return null;
  };
 
  useLayoutEffect(() => {
    allocateDataForCampaignReviewAsset();
  }, []);


  // get page header height to set height of page inner content
  useEffect(() => {
    const appTheme = JSON.parse(localStorage.getItem("appTheme"));
    const headerHeight = appTheme?.headerHeight || 120;
    const rightTabsHeaderHeight = appTheme?.rightTabsHeaderHeight || 30;
    setPageHeaderHeight(
      pageHeadRef?.current?.offsetHeight +
      headerHeight +
      rightTabsHeaderHeight +
      10
    );
  }, []);

  const [showColorModal, setShowColorModal] = useState(false);
  const [newColor, setNewColor] = useState({ color: '', name: '' });
  const [selectedColorIndex, setSelectedColorIndex] = useState<number | null>(null);


  interface IColoredBox {
    color: string;
    name: string;
  }

  const [colors, setColors] = useState<IColoredBox[]>([
    { color: '#000000', name: '#000000' },
    { color: '#ffffff', name: '#FFFFFF' },
    { color: '#bf161f', name: '#BF161F' },
    { color: '#2493ae', name: '#2593AE' },
    { color: '#f5A41D', name: '#f5A41D' },
  ]);
  const handleShow = () => setShowColorModal(true);
  const handleClose = () => setShowColorModal(false);

  const handleEditColor = (index: number) => {
    const colorToEdit = colors[index];
    setNewColor({ color: colorToEdit.color, name: colorToEdit.name });
    setSelectedColorIndex(index);
    setShowColorModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedColorIndex !== null) {
      const updatedColors = [...colors];
      updatedColors[selectedColorIndex] = newColor;
      setColors(updatedColors);
    } else {
      setColors([...colors, newColor]);
    }
    setNewColor({ color: '', name: '' });
    setSelectedColorIndex(null);
    setShowColorModal(false);
  };
  const handleCopyHexCode = (color: string) => {
    navigator.clipboard.writeText(color).then(() => {
      console.log('Color copied to clipboard');
    });
  };

  const handleDeleteColor = (index: number) => {
    setColors(colors.filter((_, i) => i !== index));
  };

  const validAssets = campaignReviewAssetsInfo?.filter(asset => asset?.filePath && asset?.filePath !== '' && asset?.filePath !== null);

  return (
    <Loading
      loaded={store.status === "pending" || loading == "pending" ? false : true}
      loaderContainerClass={`${Styles.loaderContainerStyle}`}
      loaderWrapperClass={`${Styles.loaderWrapperStyle}`}
    >
      <header ref={pageHeadRef}>

        <Row>
          <Col md={6}>
            <Can allowedRoles={[roles.ADMIN]}>
              <PageHeader label={pageLocationInstance?.campaignInfo?.plan?.campaignName} headers={headersAdmin} />
            </Can>
          </Col>
          <Col md={6}>
            <WorkspaceParticipants />
          </Col>
        </Row>
      </header>

      <section
        style={
          pageHeaderHeight
            ? { maxHeight: `calc(100vh - ${pageHeaderHeight}px)`, overflowX: "hidden", overflowY: "auto" }
            : { maxHeight: "65vh", overflowX: "hidden", overflowY: "auto" }

        }
        className={`overflow-y-auto`}>

        <Row>
          <Col md={12} >
            <p className={`${Styles.backButton} graphik-medium backToFiles cursor-pointer text-end`} onClick={() => navigate(-1)}>
              <IoChevronBackOutline /> <span>Back</span>
            </p>
          </Col>
          <Col md={4} className="mt-4">
            <p className="f20 graphik-semibold mb-2 mt-3" >Campaign Colors</p>
            {colors.map((c, index) => (
              <Row className="align-items-center">
                <Col md={10}>
                  <ColoredBox key={index} color={c.color} name={c.name} />
                </Col>
                <Col md={2}>
                  <Dropdown>
                    <Dropdown.Toggle id={`dropdown-basic-${index}`} className={Styles.colorToggle}>
                      ...
                    </Dropdown.Toggle>

                    <Dropdown.Menu>
                      <Dropdown.Item onClick={() => handleEditColor(index)}>Change Color</Dropdown.Item>
                      <Dropdown.Item onClick={() => handleCopyHexCode(c.color)}>Copy Hex Code</Dropdown.Item>
                      <Dropdown.Item onClick={() => handleDeleteColor(index)}><span style={{ color: "#bf161f" }}> Delete Color</span></Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </Col>
              </Row>

            ))}
            <Row>
              <Col md={10}>
                <AddColorBox onClick={handleShow} />
              </Col>

            </Row>
          </Col>

          <Col className={`d-flex align-items-center justify-content-end`} md={8}>
            {validAssets.length > 0 ? (
              <div className={`${Styles.swiperContainer}`}>
                <Swiper
                  navigation={{
                    nextEl: ".custom-swiper-button-next",
                    prevEl: ".custom-swiper-button-prev",
                  }}
                  loop={validAssets?.length > 1 ? true : false}
                  autoplay={validAssets?.length > 1 ? true : false}
                  pagination={validAssets?.length > 1 ? true : false}
                  modules={[Pagination, Navigation]}
                >
                  {validAssets.map((slideImage, index) => {
                    return (
                      <SwiperSlide key={index + 1}>
                        <div className={`${Styles.slideImg}`}>
                          {recognizeAndRenderAttachedAssetInfo(slideImage)}
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
                <div
                  className={`${Styles.customSwiperButton} ${Styles.customSwiperButtonNext} custom-swiper-button-next`}
                >
                  <FaChevronRight className={`c-primary`} />
                </div>
                <div
                  className={`${Styles.customSwiperButton} ${Styles.customSwiperButtonPrev} custom-swiper-button-prev`}
                >
                  <FaChevronLeft className={`c-primary`} />
                </div>
              </div>
            ) : null}
          </Col>
        </Row>

        <Row className="mt-5">
          <Col>
            <div className="align-items-center flex-wrap d-flex w-100">
              <div className="flex-fill">
                <Heading
                  label={
                    pageLocationInstance?.campaignInfo?.position?.designCampaign
                      ?.info?.jobTitle
                  }
                  variant="heading2"
                  className="f30 graphik-semibold"
                />
              </div>

              {/* <Button
              variant="filled"
              color="primary"
              size="large"
              label="Post Campaign"
              type="button"
              onClick={(e) => submitCampaign(e)}
              style={{ maxWidth: "300px" }}
            /> */}

            </div>

            <p className={`f20 graphik-reg`}>
              {
                pageLocationInstance?.campaignInfo?.position?.designCampaign?.info
                  ?.jobDescription || "..."
              }
            </p>
          </Col>
        </Row>

        <Modal show={showColorModal} onHide={handleClose} centered>
          <Modal.Header closeButton>
            <Modal.Title>Add New Color</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form onSubmit={handleSubmit}>
              <Form.Group>
                <Form.Label className="mt-3">Color Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter color name"
                  value={newColor.name}
                  onChange={(e) => setNewColor({ ...newColor, name: e.target.value })}
                  className="p-3"
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label className="mt-3">Color Code</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter color code"
                  value={newColor.color}
                  onChange={(e) => setNewColor({ ...newColor, color: e.target.value })}
                  className="p-3"
                />
              </Form.Group>
              <Button variant="primary" type="submit" label=" Add Color">

              </Button>
            </Form>
          </Modal.Body>
        </Modal>
      </section>
    </Loading>
  );
};

export default CampaignReview;
