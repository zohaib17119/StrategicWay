import { useEffect, useState } from "react";
import Heading from "src/components/common/Heading";
import { useNavigate, useSearchParams } from "react-router-dom";
import Button from "src/components/common/Button";
import global from "src/global.module.scss";
import { IoMdArrowBack } from "react-icons/io";
import Styles from './styles.module.scss'
import EditConsultantCallForm from "../EditConsultantCallForm";

const RobiGlowIcon =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Robi+Button.png";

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
  </div>
);

const EditConsultant = () => {
  const [param] = useSearchParams();
  const navigate = useNavigate();

  const callsInfo = [
    { label: "Call Mode", value: "9,328" },
    { label: "Actions", value: "47,234" },
    { label: "Average Talk Time", value: "17.4min" },
    { label: "Amount Spent", value: "$52.7k" },
  ];

  return (
    <div className={Styles.MainSectionWrapper}>
      <div className={Styles.MyRobiHeaderMainWrapper}>
        <div className={Styles.MyRobiIcon}>
          <div className={`${Styles.robiglow}`}>
            <img fetchPriority="high" decoding="async"src={RobiGlowIcon} alt="Robi Glow Icon" id="logo" />
          </div>
          <Heading
            label="Edit Consultant"
            variant="heading1"
            customClasses="f40 graphik-medium"
          />
        </div>
        <Button
          label="Back to my robi"
          size="medium"
          variant="transparent"
          icon={<IoMdArrowBack />}
          iconLocation="before"
          customClasses="f20 mt-3 px-4 py-2"
          onClick={() => navigate("/my-robi")}
        />
      </div>
      <div className={Styles.MyRobiMainSectionWrapper}>
        {/* <div className={Styles.MainCallCardsBody}>
          {callsInfo.map((item, index) => (
            <CallInfoCard key={index} item={item} />
          ))}
        </div> */}
        <div>
        <div className="mt-4">
          <EditConsultantCallForm
            check={true}
            setCheck={true}
            contactInfo={[]}
          />
        </div>
        </div>
      </div>
    </div>
  );
};

export default EditConsultant;
