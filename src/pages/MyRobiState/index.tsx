import { useEffect } from "react";
import Heading from "src/components/common/Heading";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Button from "src/components/common/Button";
import Styles from "./styles.module.scss";
import global from "src/global.module.scss";
import ConsultantsTable from "./Component/ConsultantsTable";
import CallAnalysis from "./Component/CallAnalysis";
import { IoMdArrowBack } from "react-icons/io";
import { useRobiChatBot } from "src/hooks/form/UseRobiBot";
import { useAuth } from "src/hooks/useAuth";

const RobiGlowIcon =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Robi+Button.png";

const hostname = window.location.hostname;
const subdomain = hostname.split(".")[0] || hostname.split(":")[0];

const RobiInfoCard = ({ item, onClick }) => (
  <div
    className={`${Styles.RobiCallInfoCards}`}
    onClick={onClick}
  >
    <Heading label={item.label} variant="heading4" customClasses="p-0 f28" />
    <Heading
      label={item.value}
      variant="heading3"
      customClasses="p-0 f20 c-black graphik-reg"
    />
    {subdomain === "gds" ? (
      <Heading
        label={item.status}
        variant="heading2"
        customClasses={`p-0 f20 c-gray`}
      />
    ) : (
      <Link to="/onboarding-plans">
        <Heading
          label={item.status}
          variant="heading2"
          customClasses={`p-0 cursor-pointer f20 c-primary`}
        />
      </Link>
    )}
  </div>
);

const CallInfoCard = ({ item }) => (
  <div
    className={`${Styles.MainCallCards} ${global.cardboxshadowqa}`}
    style={{ cursor: "pointer" }}
  >
    <Heading label={item.label} variant="heading4" customClasses="p-0 f20" />
    <Heading
      label={item.value}
      variant="heading3"
      customClasses="p-0 f24 c-primary"
    />
    <Heading
      label={`${item.percentage}%`}
      variant="heading2"
      customClasses={`p-0 f14 ${item.percentage > 0 ? "c-primary" : "c-red"}`}
    />
  </div>
);

const MyRobiState = () => {
  const [param] = useSearchParams();
  const navigate = useNavigate();
  const { user: authUser } = useAuth()

  //My RObi API
  const { getRobiCallSessions } = useRobiChatBot();
  useEffect(() => {
    const fetchRobiCallSessions = async () => {
      const dataBody = {
        businessId: authUser.businessId,
      };
      try {
        const response = await getRobiCallSessions(dataBody);
      } catch (error) {
        console.error(error);
      }
    };
    fetchRobiCallSessions();
  }, []);

  const RobiInfo = [
    {
      label: "Robi Minutes",
      value: "16 Minutes Left",
      status: "Purchase minutes",
    },
    { label: "Current Plan", value: "Professional Plan", status: "Upgrade" },
  ];

  const callsInfo = [
    { label: "Call Minutes", value: "16", percentage: -17.41 },
    { label: "Calls", value: "27", percentage: +18.19 },
    { label: "Total Spent", value: "$42.58", percentage: -27.04 },
    { label: "Avg Cost Per Call", value: "$0.08", percentage: +12.71 },
  ];

  const handleCardClick = (path) => navigate(path);

  return (
    <div className={Styles.MainSectionWrapper}>
      <div className={Styles.MyRobiHeaderMainWrapper}>
        <div className={Styles.MyRobiIcon}>
          <div className={`${Styles.robiglow}`}>
            <img fetchPriority="high" decoding="async"src={RobiGlowIcon} alt="Robi Glow Icon" id="logo" />
          </div>
          <Heading
            label="Robi"
            variant="heading1"
            customClasses="f40 graphik-medium"
          />
        </div>
        <Button
          label="Back to home"
          size="medium"
          variant="transparent"
          icon={<IoMdArrowBack />}
          iconLocation="before"
          customClasses="f20 mt-3 px-4 py-2"
          onClick={() => navigate("/")}
        />
      </div>
      <div className={Styles.MyRobiMainSectionWrapper}>
        <div className={Styles.RobiInfo}>
          {RobiInfo.map((item, index) => (
            <RobiInfoCard key={index} item={item} onClick={handleCardClick} />
          ))}
        </div>
        <div className={Styles.MainCallCardsBody}>
          {callsInfo.map((item, index) => (
            <CallInfoCard key={index} item={item} />
          ))}
        </div>
        <div>
          <Heading
            label="Call Analysis"
            variant="heading1"
            customClasses="f28 graphik-medium mt-4"
          />
          <div className="mt-4">
            <CallAnalysis />
          </div>
        </div>
        <div>
          <Heading
            label="Consultants Table"
            variant="heading1"
            customClasses="f28 graphik-medium mt-4"
          />
          <div className="mt-4">
            <ConsultantsTable />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyRobiState;
