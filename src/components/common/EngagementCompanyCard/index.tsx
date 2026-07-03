import {  memo } from "react";
import Button from "../Button";
import Heading from "../Heading";
import Styles from "./styles.module.scss";
import { capitalizeUppercaseSentence } from "src/utils/text";
import { useNavigate } from "react-router-dom";
import { Trimmer } from "src/utils/trimmer";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { FiLock } from "react-icons/fi";
import { useAuth } from "src/hooks/useAuth";
const LinkedinIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/LinkedIn Icon.png"
interface EngagementCompanyCardProps {
  ProfileImage?: string
  CompanyName?: string,
  CompanyDescription?: string,
  LinkedInUrl?: string,
  CompanyField?: string,
  Location?: string,
  EmployeesCount: string,
  Label?: string,
}

function EngagementCompanyCard({ ProfileImage, CompanyName, CompanyDescription, LinkedInUrl, CompanyField, Location, EmployeesCount, Label, ...organization }: EngagementCompanyCardProps) {
  const navigate = useNavigate()
  const { permission, user } = useAuth();
  const checkSequencePermissionByRole = checkpermissionFunction(permission, "sequencesAdmin", user?.role_code)

  return (
    <>

      <div className={`${Styles.EngagementCompanyCardMain}`} onClick={() => {
        // @ts-ignore
        organization?.primary_domain?.length ? navigate(`/engagement/?domain=${organization?.primary_domain}`) : null
      }}>
        <Heading label={Label} className={Styles.FunctionHeading} variant="heading6" />
        <div className={Styles.CompanyDetailMainWrapper}>
          <div className={Styles.CompanyImage}>
            <img fetchPriority="high" decoding="async"src={ProfileImage} alt="Profile Image" />
          </div>
          <div className={Styles.CompanyDetailMain}>
            <div className={Styles.CompanyName}>{capitalizeUppercaseSentence(CompanyName)}</div>
            {CompanyField?.length ?
              <div className={Styles.CompanyField}>{capitalizeUppercaseSentence(CompanyField)}</div>
              : null}
          </div>
        </div>
        {CompanyDescription?.length ?
          <p className={Styles.RecommendationDescription}>{Trimmer(CompanyDescription, 500)}</p>
          : null}
        {EmployeesCount?.length ?
          <div className={Styles.HashTagMain}>
            <div className={Styles.HashTag}># Employees</div>
            <div className={Styles.HashTagCount}>{EmployeesCount}</div>
          </div> : null}
        {!Location?.includes("undefined") ?
          <div className={Styles.LocationMain}>
            <div className={Styles.LocationHeading}>Location</div>
            <div className={Styles.LocationAddress}>{Location}</div>
          </div> : null}
        <div className={Styles.ButtonMainWrapper}>
          {
            checkSequencePermissionByRole === 'show' ? (
              <Button label={"Create a Sequence"} variant="filled"
                className="f14"
                onClick={(event) => {
                  event.stopPropagation()
                  navigate("/sequence/create-sequence")
                }} />
            ) : checkSequencePermissionByRole === 'lock' ? (
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip className={`lockTooltipGlobalBtn`}> Upgrade to get Access</Tooltip>}
              >
                <span> <Button iconLocation="after"
                  icon={<FiLock />}
                  label={"Create a Sequence"} variant="filled"
                  className="f14" disable
                /> </span>
              </OverlayTrigger>
            ) : null
          }
          {LinkedInUrl?.length ?
            <div className={Styles.LinkedInIconMain}>
              <img fetchPriority="high" decoding="async"src={LinkedinIcon} alt="LinkedinIcon" onClick={(event) => {
                event.stopPropagation()
                window.open(LinkedInUrl)
              }} />
            </div> : null}
        </div>
      </div>
    </>
  );
}

export default memo(EngagementCompanyCard);
