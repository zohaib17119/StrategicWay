import { useEffect, useRef, useState, useCallback } from "react";
import Styles from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import { Row, Col } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import TabsComponent from "./TabsComponent";
import VideoStreamingComponent from "./VideoStreamingComponent";
import { usePresentationDisruption } from "src/hooks/form/usePresentationDisruption";
import SkeletonLoading from "src/components/SkeletonLoading";
import PresentationScreenSkeleton from "src/components/SkeltonLoaders/PresentationScreenSkeleton";
import { handleEmptyPresentation } from "src/store/apps/presentationDisruption";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import SocketService from "src/Services/socket.service";
import PageHeader from "src/components/PageHeader";
import { headersAdmin } from "src/config/navigation";

const RobiGlowIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Robi+Button.png";

const PresentationDisruptionV2 = () => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [param] = useSearchParams();
  const presentationId = param.get("presentation-id");
  const [slideIndex, setSlideIndex] = useState(1)
  const hasFetchedFinalData = useRef(false);
  const [retrying, setRetrying] = useState(false);
  const {
    store,
    ServerlessGetPresentation,
    ServerlessGetPresentationStatus,
    ServerlessGetPresentationSlides,
    ServerlessRetryPresentation,
    applyProgressFromSocket
  } = usePresentationDisruption(null);

  const hasError = store.errorStatus && store.errorStatus !== 'NONE';
  const lastProgressAt = useRef<number>(Date.now());
  const [stuckDetected, setStuckDetected] = useState(false);
  const STUCK_TIMEOUT_MS = 120_000;

  const handleRetry = useCallback(async () => {
    if (!presentationId || retrying) return;
    setRetrying(true);
    setStuckDetected(false);
    hasFetchedFinalData.current = false;
    await ServerlessRetryPresentation(presentationId);
    setRetrying(false);
  }, [presentationId, retrying, ServerlessRetryPresentation]);

  useEffect(() => {
    SocketService.connect();
  }, []);

  useEffect(() => {
    lastProgressAt.current = Date.now();
    setStuckDetected(false);
  }, [store.progressPercent, store.presentationStatus]);

  useEffect(() => {
    if (store.presentationStatus === 'COMPLETE' || store.presentationStatus === 'QUEUED') return;
    const interval = setInterval(() => {
      if (Date.now() - lastProgressAt.current > STUCK_TIMEOUT_MS && store.presentationStatus !== 'COMPLETE') {
        setStuckDetected(true);
      }
    }, 15_000);
    return () => clearInterval(interval);
  }, [store.presentationStatus]);

  useEffect(() => {
    if (!presentationId) return;
    hasFetchedFinalData.current = false;
    setSlideIndex(1);
    setIsLoaded(false);
    ServerlessGetPresentationStatus(presentationId);
  }, [presentationId]);

  useEffect(() => {
    if (!presentationId) return;

    const progressHandler = (payload: any) => {
      if (!payload || payload.presentationId !== presentationId) return;
      applyProgressFromSocket(payload);
      setIsLoaded(true);

      if (payload.status === 'FINALIZING') {
        ServerlessGetPresentation(presentationId);
        ServerlessGetPresentationSlides(presentationId);
      }

      if (payload.status === 'COMPLETE') {
        if (!hasFetchedFinalData.current) {
          hasFetchedFinalData.current = true;
          ServerlessGetPresentation(presentationId);
          ServerlessGetPresentationSlides(presentationId);
        }
      }
    };

    SocketService.on('presentation-progress', progressHandler);
    return () => {
      SocketService.off('presentation-progress', progressHandler);
    };
  }, [presentationId, applyProgressFromSocket, ServerlessGetPresentation, ServerlessGetPresentationSlides]);

  useEffect(() => {
    if (!presentationId) return;
    if (store.presentationStatus === 'COMPLETE' && !hasFetchedFinalData.current) {
      hasFetchedFinalData.current = true;
      ServerlessGetPresentation(presentationId);
      ServerlessGetPresentationSlides(presentationId);
      setIsLoaded(true);
    }
    const midStatuses = ['ADDING_AUDIO', 'FINALIZING', 'PREPARING_MEDIA', 'GENERATING_RECOMMENDATIONS'];
    if (midStatuses.includes(store.presentationStatus) && store.videosList?.length === 0) {
      ServerlessGetPresentationSlides(presentationId);
      ServerlessGetPresentation(presentationId);
      setIsLoaded(true);
    }
  }, [store.presentationStatus, presentationId]);

  useEffect(() => {
    if (store.progressPercent > 0) {
      setIsLoaded(true);
    }
  }, [store.progressPercent]);

  const changeSlide = (slideId: any) => {
    setSlideIndex(slideId)

  }
  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    return () => {
      dispatch(handleEmptyPresentation())
    }
  }, [])

  return (
    <>
      <SkeletonLoading loaded={isLoaded} loader={<PresentationScreenSkeleton />}>
        <div className={Styles.RobiHeadingIcon} >
          <div className="d-flex gap-3 mt-xl-2">
            <div className={Styles.robiglow}>
              <img fetchPriority="high" decoding="async" src={RobiGlowIcon} alt="Robi Glow Icon" id="logo" />
            </div>
            <PageHeader headers={headersAdmin} />
          </div>
          {(hasError || stuckDetected) && (
            <div className={Styles.retryBanner}>
              <span className={Styles.retryMessage}>
                {stuckDetected && !hasError
                  ? 'Generation appears to be stuck — you can retry'
                  : `Something went wrong${store.errorMessage ? `: ${store.errorMessage}` : ''}`}
              </span>
              <button
                className={Styles.retryButton}
                onClick={handleRetry}
                disabled={retrying}
              >
                {retrying ? 'Retrying...' : 'Regenerate'}
              </button>
            </div>
          )}
          <br />
          <Row >
            <Col md={12} lg={12} xl={12} className={Styles.leftSide}>
              <div>
                <div className={Styles.learningCreate}>
                  <Row>
                    <Col md={12}>

                      <VideoStreamingComponent
                        presentationStatus={store.presentationStatus}
                        slideIndex={slideIndex}
                        store={store}
                        changeSlide={changeSlide}
                        presentationId={presentationId}
                      />
                      <TabsComponent
                        slideIndex={slideIndex}
                        changeSlide={changeSlide}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </SkeletonLoading>
    </>
  );
};

export default PresentationDisruptionV2;
