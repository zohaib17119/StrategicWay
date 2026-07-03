import { Row, Col } from "react-bootstrap";
import Heading from "src/components/common/Heading";
const RobiGlowIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Robi+Button.png";
import Styles from "./styles.module.scss";
import global from "src/global.module.scss";
import CallsDetails from "./CallDetails";
import Transcript from "./Transcript";
import EssityAudioPlayer from "./EssityAudioPlayer";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useSalesAssistant } from "src/hooks/form/useSalesAssistant";
import { useEffect, useState } from "react";
import Button from "src/components/common/Button";
import { IoMdArrowBack } from "react-icons/io";
import SkeletonLoading from "src/components/SkeletonLoading";
import EssityCallDetailsLoader from "src/components/SkeltonLoaders/EssityCallDetailsLoader";
import { useCrm } from "src/hooks/form/useCrm";
import { getVapiPrivateKey } from "src/config/env";

const CallCenter = () => {
  const params = useParams();
  const navigate = useNavigate();
  const call_id = params.id;

  const { getCrmCallById, store: { crmCall } } = useCrm(null);

  const [ searchParams ] = useSearchParams();
  let source = searchParams.get('source')  

  const { getSalesAssistantById, salesAssistantStore: { salesAssistant, status } } = useSalesAssistant();
  const [callerDetails, setCallerDetails] = useState({});
  const [CallDetails, setCallDetails] = useState(null);

  useEffect(() => {
    if(source !== "crm"){
      getSalesAssistantById(call_id);
    }
  },[call_id]);

  useEffect(() => {
    if (salesAssistant) {
      setCallerDetails(salesAssistant);
    }
  }, [salesAssistant]);

  const navigateToMainPage = () => {
    navigate(-1);
  }



  const fetChCallDetails = async (callerId) => {
    const response = await fetch(`https://api.vapi.ai/call/${callerId}`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${getVapiPrivateKey()}`
      },
    });
    if(response){
      const body = await response.json();
      setCallDetails(body)
    }
  }

  useEffect(() => {
    if (salesAssistant?.length) {
      // Get Call (GET /call/:id)
      fetChCallDetails(salesAssistant[0]?.callerId)
    }
    if (source === "crm") {
      // Get Call (GET /call/:id)
      getCrmCallById(call_id)
    }
  }, [])

  return (
    <div>
      <Row className="mb-2">
        <Col md={5}>
          <Button
            label="Back"
            size="medium"
            variant="outlined"
            icon={<IoMdArrowBack />}
            iconLocation="before"
            onClick={navigateToMainPage}
          />
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <div className={`${Styles.MyRobiIcon} mt-3`}>
            <div className={`${Styles.robiglow}`}>
              <img fetchPriority="high" decoding="async"src={RobiGlowIcon} alt="Robi Glow Icon" id="logo" />
            </div>
            <Heading
              label="Call Center"
              variant="heading1"
              customClasses="f40 graphik-medium"
            />
          </div>
        </Col>
      </Row>
      <SkeletonLoading
          loaded={status === 'pending' ? false : true}
          loader={<EssityCallDetailsLoader />}
      >
        {/* <Row className="mt-5">
          <Heading label={callerDetails[0]?.contactInfo?.name || "N/A"} variant="heading3" />
          <Col md={12} lg={6}>
            <div>
              <div className={`${global.cardboxshadowqa} mt-2`}>
                <Heading label={"Call Details"} variant="heading4" />
                {callerDetails[0] && <CallsDetails CallData={callerDetails[0]} />}
              </div>
              <div className={`${global.cardboxshadowqa} mt-4`}>
                <Heading label={"Audio Playback"} variant="heading4" />
                {callerDetails[0] && <EssityAudioPlayer recordingurl={callerDetails[0]?.recordingUrl || CallDetails?.recordingUrl} />}
              </div>
            </div>
          </Col>
          <Col md={12} lg={6}>
            <div className={`${global.cardboxshadowqa} mt-2`}>
              <Heading label={"Transcript"} variant="heading4" />
              {callerDetails[0] && <Transcript transcript_id={callerDetails[0]?.transcriptId} fullTranscript={CallDetails?.transcript} />}
            </div>
          </Col>
        </Row> */}
        {
          source === "crm" && crmCall?._id ?
            <Row className="mt-5">
              <Heading label={crmCall?.contactId?.name || "N/A"} variant="heading3" />
              <Col md={12} lg={6}>
                <div>
                  <div className={`${global.cardboxshadowqa} mt-2`}>
                    <Heading label={"Call Details"} variant="heading4" />
                    {crmCall && <CallsDetails CallData={crmCall} />}
                  </div>
                  <div className={`${global.cardboxshadowqa} mt-4`}>
                    <Heading label={"Audio Playback"} variant="heading4" />
                    {crmCall && <EssityAudioPlayer recordingurl={CallDetails?.recordingUrl || CallDetails?.recordingUrl || crmCall?.recording} />}
                  </div>
                </div>
              </Col>
              <Col md={12} lg={6}>
                <div className={`${global.cardboxshadowqa} mt-2`}>
                  <Heading label={"Transcript"} variant="heading4" />
                  {crmCall && <Transcript transcript_id={CallDetails?.transcriptId} fullTranscript={CallDetails?.transcript || crmCall?.recordingTranscript} />}
                </div>
              </Col>
            </Row>
            :
            <Row className="mt-5">
              <Heading label={callerDetails[0]?.contactInfo?.name || "N/A"} variant="heading3" />
              <Col md={12} lg={6}>
                <div>
                  <div className={`${global.cardboxshadowqa} mt-2`}>
                    <Heading label={"Call Details"} variant="heading4" />
                    {callerDetails[0] && <CallsDetails CallData={callerDetails[0]} />}
                  </div>
                  <div className={`${global.cardboxshadowqa} mt-4`}>
                    <Heading label={"Audio Playback"} variant="heading4" />
                    {callerDetails[0] && <EssityAudioPlayer recordingurl={callerDetails[0]?.recordingUrl || CallDetails?.recordingUrl} />}
                  </div>
                </div>
              </Col>
              <Col md={12} lg={6}>
                <div className={`${global.cardboxshadowqa} mt-2`}>
                  <Heading label={"Transcript"} variant="heading4" />
                  {callerDetails[0] && <Transcript transcript_id={callerDetails[0]?.transcriptId} fullTranscript={CallDetails?.transcript} />}
                </div>
              </Col>
            </Row>
        }
      </SkeletonLoading>
    </div>
  );
};

export default CallCenter;
