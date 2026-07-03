import { useState, memo, useEffect } from "react";
import Button from "../Button";
import Heading from "../Heading";
import Styles from "./styles.module.scss";
import { capitalizeUppercaseSentence } from "src/utils/text";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { FiLock } from "react-icons/fi";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { useAuth } from "src/hooks/useAuth";
const image = "https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2"
const EmailIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Email Icon.png"
const PhoneIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Phone Icon.png"
const LinkedinIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/LinkedIn Icon.png"

interface EngagementProspectCardProps {
  EmployeeName?: string,
  Designation?: string,
  Location?: string,
  Label?: string,
  ProfileImage?: string,
  EmployeeEmail?: string,
  LinkedInUrl?: string,
  PhoneNumber?: any
  HandlePeoplesAddToSequenceList?: any
}
function EngagementProspectCard({ EmployeeName, ProfileImage, EmployeeEmail, LinkedInUrl, Designation, Location, Label, PhoneNumber, HandlePeoplesAddToSequenceList, ...people }: EngagementProspectCardProps,) {
  const [isImageValid, setIsImageValid] = useState(true);
  const { permission, user } = useAuth();

  const checkSequencePermissionByRole =  checkpermissionFunction(permission, "sequencesAdmin", user?.role_code)


  useEffect(() => {
    if (ProfileImage) {
      const img = new Image();
      img.src = ProfileImage;
      img.onload = () => setIsImageValid(true);
      img.onerror = () => setIsImageValid(false);
    } else {
      setIsImageValid(false);
    }
  }, [ProfileImage]);

  return (
    <>
      <div className={`${Styles.ProspectCardMain} `}>
        <Heading label={Label} className={Styles.FunctionHeading} variant="heading6" />
        <div className={Styles.CompanyDetailMainWrapper}>
          <div className={Styles.CompanyImage}>
            {!isImageValid ?
              <img fetchPriority="high" decoding="async"src={image} alt="Profile Image" />
              :
              <img fetchPriority="high" decoding="async"src={ProfileImage} alt="Profile Image" />
            }
          </div>
          <div className={Styles.CompanyDetailMain}>
            <div className={Styles.CompanyName}>{capitalizeUppercaseSentence(EmployeeName)}</div>
            <div className={Styles.CompanyField}>{capitalizeUppercaseSentence(Designation)}</div>
          </div>
        </div>
        <div className={Styles.LocationMain}>
          <div className={Styles.LocationHeading}>Location</div>
          <div className={Styles.LocationAddress}>{Location}</div>
        </div>
        <div className={Styles.ButtonMainWrapper}>
          {
            checkSequencePermissionByRole === 'show' ? (
              <Button label={"Add to Sequence"} onClick={(event) => {
                event.stopPropagation()
                HandlePeoplesAddToSequenceList(people)
              }} variant="filled" className="f14" />
            ) : checkSequencePermissionByRole === 'lock' ? (
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip className={`lockTooltipGlobalBtn`}> Upgrade to get Access</Tooltip>}
              >
                <span> <Button iconLocation="after"
                  icon={<FiLock className="f13" />}
                  label={"Add to Sequence"} variant="filled"
                  className="f13" disable
                /> </span>
              </OverlayTrigger>
            ) : null
          }

          <div className={Styles.ContactsIconsMain}>
            {EmployeeEmail?.length ?
              <div className={Styles.EmailIconMain} onClick={() => { window.open(`mailto:${EmployeeEmail}`, "_blank"); }}>
                <img fetchPriority="high" decoding="async"src={EmailIcon} alt="EmailIcon" />
              </div> : null}
            {PhoneNumber && PhoneNumber[0]?.sanitized_number?.length ?
              <div className={Styles.PhoneIconMain} onClick={() => { window.open(`tel:${PhoneNumber[0]?.sanitized_number}`, "_blank") }}>
                <img fetchPriority="high" decoding="async"src={PhoneIcon} alt="PhoneIcon" />
              </div> : null}
            {LinkedInUrl?.length ?
              <div className={Styles.LinkedinIconMain} onClick={(event) => {
                event.stopPropagation()
                window.open(LinkedInUrl)
              }} >
                <img fetchPriority="high" decoding="async"src={LinkedinIcon} alt="LinkedinIcon" />
              </div> : null}
          </div>
        </div>
      </div>
    </>

  );
}

export default memo(EngagementProspectCard);
