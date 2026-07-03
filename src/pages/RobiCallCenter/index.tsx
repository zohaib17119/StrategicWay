import { useEffect, useState } from "react";
import Heading from "src/components/common/Heading";
import global from "src/global.module.scss";
import Styles from './styles.module.scss'
import RobiCallsTable from "./Components/RobiCallsTable";
import { useCrm } from "src/hooks/form/useCrm";
import { IoCallOutline } from "react-icons/io5";
import { PiVoicemailLight } from "react-icons/pi";
import VoiceMailTable from "./Components/RobiVoiceMailTable";
import { useAuth } from "src/hooks/useAuth";
import CallsTab from "./Components/CallsTab";

const RobiGlowIcon =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Robi+Button.png";

const CallInfoCard = ({ label, value }: { label: string, value: string }) => (
  <div
    className={`${Styles.MainCallCards} ${global.cardboxshadowqa}`}
  >
    <Heading label={label} variant="heading4" customClasses="p-0 f20" />
    <Heading
      label={value}
      variant="heading3"
      customClasses="p-0 f24 c-primary"
    />
  </div>
);

const RobiCallCenter = () => {
  const [activeTab, setActiveTab] = useState("calls"); // calls = calls, voice-mail = voicemail
  const { user } = useAuth()
  const {
      getCrmActivity,
      store: { contact }
  } = useCrm(null);

  const {
    getRobiCallCenterStats,
    store: { robiCallStats },
  } = useCrm(null);

  useEffect(() => {
    if (user?.businessId) {
      getRobiCallCenterStats(user.businessId)
    }
  }, []);

  useEffect(() => {
      if (!contact?._id) return
      getCrmActivity(contact?._id)
  }, [contact])

  return (
    <div className={Styles.MainSectionWrapper}>
      <div className={Styles.MyRobiHeaderMainWrapper}>
        <div className={Styles.MyRobiIcon}>
          <div className={`${Styles.robiglow}`}>
            <img fetchPriority="high" decoding="async"src={RobiGlowIcon} alt="Robi Glow Icon" id="logo" />
          </div>
          <Heading
            label="Robi Call Center"
            variant="heading1"
            customClasses="f40 graphik-medium singleLineText"
          />
        </div>
      </div>
      <div className={Styles.MyRobiMainSectionWrapper}>
        <div className={Styles.MainCallCardsBody}>
          <CallInfoCard label="Calls Made" value={robiCallStats?.totalCalls || '0'} />
          <CallInfoCard label="Actions" value={robiCallStats?.totalActions || '0'} />
          <CallInfoCard label="Average Talk Time" value={robiCallStats?.averageTalkTimeString || '0 s'} />
          <CallInfoCard label="Amount Spent" value={robiCallStats?.totalAmountSpent || '0'} />
        </div>
        {/* Tabs Section */}
        <div className={Styles.tabsContainer}>
          <div className={Styles.tabsWrapper}>
            <div
              className={`${Styles.tab} ${activeTab === "calls" ? Styles.activeTab : ""}`}
              onClick={() => setActiveTab("calls")}
            >
              <IoCallOutline />
              <span>Robi Calls</span>
            </div>
            <div
              className={`${Styles.tab} ${activeTab === "recordings" ? Styles.activeTab : ""}`}
              onClick={() => setActiveTab("recordings")}
            >
              <IoCallOutline />
              <span>Robi Recording</span>
            </div>
            <div
              className={`${Styles.tab} ${activeTab === "voice-mail" ? Styles.activeTab : ""}`}
              onClick={() => setActiveTab("voice-mail")}
            >
              <PiVoicemailLight />
              <span>Voice Mail</span>
            </div>
          </div>
          <div className={Styles.tabContent}>
            {activeTab === "calls" && (
              <div className="mt-1">
                <CallsTab contactInfo={contact}/>
              </div>
            )}
            {activeTab === "recordings" && (
              <div className="mt-1">
                <RobiCallsTable />
              </div>
            )}
            {activeTab === "voice-mail" && (
              <div className="mt-1">
                <VoiceMailTable />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RobiCallCenter;