import { useState, useEffect } from "react";
import { Row, Col, Badge } from "react-bootstrap";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";
import Heading from 'src/components/common/Heading';
import Slider from "src/components/Slider";
import AudioPlayer from "src/pages/WorkspaceFilePreview/AudioPlayer";
const mp4Icon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp4Icon.png";
const mp3Icon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp3Icon.png";
import Button from 'src/components/common/Button'

const Design = ({ campaignDetail, campaignId, handleCampaignUpdate, publishCampaign }) => {
  const campaignStatus = {
    'pending': 'warning',
    'error': 'danger',
    'published': 'success'
  };
  const [key, setKey] = useState("idle");
  const [sliderContent, setSliderContent] = useState([]);
  const customRenderThumb = (children) =>
    children.map((item, index) => {
      const subUrl = item?.props?.children?.props;
      const url = subUrl?.audioFile
        ? subUrl?.audioFile
        : subUrl?.children
          ? subUrl?.children?.props?.src
          : subUrl?.src;
      const extension = String(url)?.split(/[#?]/)[0].split(".").pop().trim();
      if (
        ["mp4", "mov", "avi", "webm", "mkv", "flv", "gif"].includes(extension)
      ) {
        return (
          <img fetchPriority="high" decoding="async"key={index + 1} src={mp4Icon} className="thumbnail-images" />
        );
      } else if (
        [
          "mp3",
          "wav",
          "webm",
          "aac",
          "mpeg",
          "aiff",
          "m4a",
          "ogg",
          "flac",
          "oga",
        ].includes(extension)
      ) {
        return (
          <img fetchPriority="high" decoding="async"key={index + 1} src={mp3Icon} className="thumbnail-images" />
        );
      } else {
        return (
          <img fetchPriority="high" decoding="async"key={index + 1} src={subUrl?.src} className="thumbnail-images" />
        );
      }
    });
  const customRenderItem = (item, props) => {
    return (
      <>
        <item.type {...item.props} {...props} />
        <div className="text-left mx-3">
          <Heading
            label={
              sliderContent[Number(item?.key)]?.adTitle
                ? sliderContent[Number(item?.key)]?.adTitle
                : sliderContent[Number(item?.key)]?.videoTitle
            }
            variant="heading5"
            className="c-primary f16"
          />
          <Heading
            label={
              sliderContent[Number(item?.key)]?.adDescription
                ? sliderContent[Number(item?.key)]?.adDescription
                : sliderContent[Number(item?.key)]?.videoDescription
            }
            variant="heading3"
            className="f26 graphik-semibold"
          />
          <Heading label={"Campaign Status"} variant="heading4" customClasses="my-2" />
          {recognizeCurrentCampaignTypeAndShowBadge(item)}
        </div>
      </>
    );
  };
  const recognizeAndRenderMedia = (info) => {
    const url = info?.filePath;
    const extension = String(url)?.split(/[#?]/)[0].split(".").pop().trim();
    if (
      ["mp4", "mov", "avi", "webm", "mkv", "flv", "gif"].includes(extension)
    ) {
      return (
        <video width="100%" height="450" controls preload="auto">
          <source src={url} />
        </video>
      );
    } else if (
      [
        "mp3",
        "wav",
        "webm",
        "aac",
        "mpeg",
        "aiff",
        "m4a",
        "ogg",
        "flac",
        "oga",
      ].includes(extension)
    ) {
      return (
        <AudioPlayer
          audioFile={url}
          annotations={[]}
          customContainerClasses={"w-100"}
          waveHeight={250}
          showCommentButton={false}
        />
      );
    } else {
      return (
        <img
          src={url}
          className="img-fluid carousel-images"
          alt={info?.adTitle ? info?.adTitle : info?.videoTitle}
        />
      );
    }
  };
  const renderArrowPrev = (clickHandler, hasPrev) =>
    hasPrev && (
      <AiOutlineLeft
        className="sliderIconLeft cursor-pointer"
        onClick={clickHandler}
      />
    );
  const renderArrowNext = (clickHandler, hasNext) =>
    hasNext && (
      <AiOutlineRight
        className="sliderIconRight cursor-pointer"
        onClick={clickHandler}
      />
    );
  const recognizeCurrentCampaignTypeAndShowBadge = (item) => {
    if (sliderContent[Number(item?.key)]?.zipCodes?.length > 0) {
      return getStatusAndReason(sliderContent[Number(item?.key)], 'native');
    }
    return <Badge bg={'warning'} className="f16 text-capitalize">Pending</Badge>;
  }
  const getStatusAndReason = (campaignInfo, type) => {
    const { status, reason } = campaignInfo || {};
    const updateCampaign = (e) => {
      const matchingIndex = findMatchingIndex(campaignDetail, campaignInfo);
      handleCampaignUpdate(e, matchingIndex == 0 ? 'native' : matchingIndex == 1 ? 'display' : matchingIndex == 2 ? 'video' : matchingIndex == 3 ? 'audio' : '');
    }
    function findMatchingIndex(firstData, secondData) {
      for (let i = 0; i < firstData.length; i++) {
        const data = firstData[i];
        if (data && JSON.stringify(data) === JSON.stringify(secondData)) {
          return i;
        }
      }
      return -1; // If no match is found
    }
    return (
      <Row>
        <Col md={3} className="mt-2">
          <Badge bg={campaignStatus[status]} className="f16 text-capitalize">{status}</Badge>
        </Col>
        <Col md={9}>
          {
            status == 'error' && (
              <Row>
                <Col md={4}>
                  <Button
                    variant="filled"
                    label="Edit Campaign"
                    color="yellowBtn"
                    size="medium"
                    type="button"
                    className="f12 graphik-reg"
                    onClick={(e) => updateCampaign(e)}
                    customClasses="adjustThePaddingOfTheButtonOfCampaign"
                  />
                </Col>
                <Col md={4}>
                  <Button
                    variant="filled"
                    label="Retry"
                    color="primary"
                    size="medium"
                    type="button"
                    className="f12 graphik-reg"
                    onClick={() => publishCampaign(campaignId, 'Published', 'updateCampaign')}
                    customClasses="adjustThePaddingOfTheButtonOfCampaign"
                  />
                </Col>
              </Row>
            )
          }
        </Col>
        {reason && <p className="sub-description">Reason:{" "}{reason}</p>}
      </Row>
    );
  };
  useEffect(() => {
    setKey("loading");
    const sliderContent = [];
    const result = campaignDetail?.map((sliderInfo) => {
      if (Array.isArray(sliderInfo) && sliderInfo?.length == 0) return;
      sliderContent.push(sliderInfo);
    });
    setSliderContent(sliderContent);
    return () => {
      setSliderContent([]);
    }
  }, [campaignDetail]);
  return (
    <Row>
      <Col md={12} className="my-3">
        <Heading
          label={"Campaign Design"}
          variant="heading2"
          customClasses="my-3"
          className="f30 graphik-semibold"
        />
        <Slider
          autoPlay={false}
          emulateTouch={true}
          showArrows={true}
          showThumbs={true}
          showStatus={false}
          infiniteLoop={true}
          renderArrowPrev={renderArrowPrev}
          renderArrowNext={renderArrowNext}
          renderThumbs={customRenderThumb}
          renderItem={customRenderItem}
          key={key}
        >
          {sliderContent?.map((slidesInfo, index) => {
            return (
              <div
                className={"d-flex justify-content-center align-items-center "}
                style={{ height: 450, backgroundColor: "#f6f6f6", margin: "0 0 10px 0" }}
                key={index}
              >
                {recognizeAndRenderMedia(slidesInfo)}
              </div>
            );
          })}
        </Slider>
      </Col>
    </Row>
  );
};

export default Design;
