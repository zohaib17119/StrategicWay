import { ProgressBar } from "react-bootstrap";
import { toast } from "react-toastify";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import moment from "moment";
import Button from "src/components/common/Button";
import Styles from "./styles.module.scss";
import "./Campaign.css";
import Heading from "src/components/common/Heading";

enum UserRole {
  Admin = "ADMIN",
  User = "USER",
}

const CampaignInfo = ({
  info,
  index,
  tabIndex,
  changeCurrentCampaignStatus,
  navigate,
  openIndex,
  setOpenIndex,
  setSelectedCampaignInfoForPublishing,
  toggleCampaignPublishPopup,
  toggleCampaignArchivePopup,
  campaignTransactionPointsInfo,
  setCampaignPublishPopup,
  user,
}) => {
  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const campaignStatus = [];
  if (info?.status == "Resumed") {
    campaignStatus?.push({
      name: "Pause",
    });
    campaignStatus?.push({
      name: "Archive",
    });
  }
  if (info?.status == "Pause") {
    campaignStatus?.push({
      name: "Resume",
    });
    campaignStatus?.push({
      name: "Archive",
    });
  }
  if (info?.status == "Published") {
    campaignStatus?.push({
      name: "Archive",
    });
    campaignStatus?.push({
      name: "Pause",
    });
  }
  const colorStatus = {
    Active: "c-primary",
    Pending: "c-yellow",
    Completed: "c-secondary",
    Pause: "c-black",
  };

  const calculatePercentage = (startDate, endDate, status) => {
    if (status != "Published") return 0;

    const startDateTime = moment(startDate);
    const endDateTime = moment(endDate);
    const presentDateTime = moment();

    // Calculate total number of days
    const totalDays = endDateTime.diff(startDateTime, "days");

    // Calculate number of days passed from start date to present date
    const daysPassed = presentDateTime.diff(startDateTime, "days");

    // if startDate has days left then just return 0.
    if (presentDateTime.isBefore(startDateTime)) {
      return 0;
    } else if (presentDateTime.isAfter(endDateTime)) {
      // Campaign Ended
      return 100;
    } else if (presentDateTime.isSame(endDateTime, "day")) {
      return 100;
    } else {
      // Present date is between start and end date
      return Math.round((daysPassed / totalDays) * 100);
    }
  };

  const calculateDays = (startDate, endDate, showProgress = false) => {
    const startDateTime = moment(startDate);
    const endDateTime = moment(endDate);
    const presentDateTime = moment();

    // Days left
    const daysLeft = endDateTime.diff(presentDateTime, "days");

    // if startDate has days left then just return empty string.
    if (presentDateTime.isBefore(startDateTime)) {
      return "";
    } else if (presentDateTime.isAfter(endDateTime)) {
      // Campaign Ended
      return "";
    } else if (presentDateTime.isSame(endDateTime, "day")) {
      return "";
    } else {
      // Present date is between start and end date
      return `${daysLeft} days left`;
    }
  };

  const progressBarColor = (startDate, endDate, status) => {
    if (calculatePercentage(startDate, endDate, status) == 100) {
      return "completedClass";
    } else return "yellow";
  };

  const dynamicButtonLabels = (info) => {
    if (
      calculatePercentage(
        info?.plan?.schedule?.startDate,
        info?.plan?.schedule?.endDate,
        info?.status
      ) === 100
    ) {
      return "Completed";
    } else if (info?.status == "Published") {
      return "Archive";
    } else if (info?.status == "Resumed") {
      return "Archive";
    } else if (info?.status == "Pause") {
      return "Archive";
    } else if (info?.status == "Archive") {
      return "Archived";
    } else {
      return "Publish";
    }
  };

  const changeCampaignStatus = (id, campaignStatus) => {
    // if business has logo then allow to publish
    if (!user?.business?.logo) {
      toast.error("Please upload business logo first.");
      return;
    }

    if (
      campaignStatus !== "" &&
      String(campaignStatus)?.toLowerCase() ==
        String(info?.status)?.toLowerCase()
    )
      return toast.error("Please select other status to change");
    if (
      campaignStatus !== "" &&
      String(campaignStatus)?.toLowerCase() !== "published"
    ) {
      changeCurrentCampaignStatus(id, campaignStatus, true);
    } else if (
      campaignStatus !== "" &&
      String(campaignStatus)?.toLowerCase() !==
        String(info?.status)?.toLowerCase()
    ) {
      const currentDate = new Date();
      const campaignEndDate = new Date(info?.plan?.schedule?.endDate);
      const currentDateMilliSeconds = currentDate?.getTime();
      const campaignEndDateMilliSeconds = campaignEndDate?.getTime();
      if (campaignEndDateMilliSeconds >= currentDateMilliSeconds) {
        toggleCampaignPublishPopup();
        setSelectedCampaignInfoForPublishing({
          id,
          campaignStatus,
          info,
        });
      } else {
        return toast.error(
          "Please Update The End Date To Publish The Campaign"
        );
      }
    }
  };
  const navigateToDetails = (id) => {
    navigate(`/campaign/detail/${id}`);
  };
  const checkPointsAvailableThenPublish = async (): Promise<void> => {
    if (info?.status == "Archive") return;
    else if (info?.status == "Published") {
      await changeCurrentCampaignStatus(info?._id, "Pause", false);
      setSelectedCampaignInfoForPublishing({
        id: info?._id,
        campaignStatus: "Archive",
        info,
      });
      toggleCampaignArchivePopup();
      return;
    } else if (info?.status == "Resumed" || info?.status == "Pause") {
      setSelectedCampaignInfoForPublishing({
        id: info?._id,
        campaignStatus: "Archive",
        info,
      });
      toggleCampaignArchivePopup();
      return;
    }
    const requiredPoints = Number(info?.plan?.budget) * 100;
    const pointsToRedeem = campaignTransactionPointsInfo?.pointsToReedem;
    const points = campaignTransactionPointsInfo?.points;
    const pointsAvailable =  user?.type === UserRole.Admin ? Number(pointsToRedeem) : Number(points) // Number(pointsToRedeem);
    canPublishCampaign(user?.type, pointsAvailable, requiredPoints);
  };
  const canPublishCampaign = (userType, pointsAvailable, requiredPoints) => {
    if (pointsAvailable >= requiredPoints) {
      changeCampaignStatus(info?._id, "Published");
    } else {
      setCampaignPublishPopup(true);
      toast.error("Don't have enough points to publish the campaign");
    }
  };
  return (
    <>
      <tr key={`campaign-row-${index + 1}`}>
        <td
          onClick={() => navigateToDetails(info?._id)}
          className="cursor-pointer"
        >
          <Heading label={info?.plan?.campaignName} variant="heading5" className="f20 graphik-medium"/>
          <div className="d-flex align-items-center f12 graphik-light c-gray">
            <span className="me-2">
              {moment.utc(info?.plan?.schedule?.startDate).format("YYYY MMM DD")}
            </span>
            <span className="me-2">-</span>
            <span className="me-2">
              {moment.utc(info?.plan?.schedule?.endDate).format("YYYY MMM DD")}
            </span>
          </div>
        </td>
        <td>
          <h4 className={`${info?.status} f20 graphik-medium`}>
            {calculatePercentage(
              info?.plan?.schedule?.startDate,
              info?.plan?.schedule?.endDate,
              info?.status
            ) === 100 ? (
              <span className={`${Styles.text_completed}`}>Completed</span>
            ) : tabIndex == 0 ? (
              <select
                name="campaign_status_dropdown"
                className={`campaign_dropdown ${colorStatus[info?.status]}`}
                onChange={(e) =>
                  changeCampaignStatus(info?._id, e.target.value)
                }
              >
                <option value="">{info?.status}</option>
                {campaignStatus?.map((status, index) => {
                  return (
                    <option
                      value={status?.name}
                      key={`camapign-option-status-${index}`}
                    >
                      {status?.name}
                    </option>
                  );
                })}
              </select>
            ) : calculatePercentage(
                info?.plan?.schedule?.startDate,
                info?.plan?.schedule?.endDate,
                info?.status
              ) === 100 ? (
              <span className={`${Styles.text_completed}`}>Completed</span>
            ) : (
              info?.status
            )}
          </h4>
        </td>
        <td>
          <div className="progress-text d-flex align-items-center justify-content-between">
            <p>{`$ ${info?.campaignGroupId?.data?.length > 0 ? info?.campaignGroupId?.data[0]?.deliveryStats?.total.cost : 0} out of $ ${info?.plan?.budget} Budget`}</p>
            <p>{`${calculateDays(
              info?.plan?.schedule?.startDate,
              info?.plan?.schedule?.endDate
            )}`}</p>
          </div>
          <div>
            <ProgressBar
              variant={progressBarColor(
                info?.plan?.schedule?.startDate,
                info?.plan?.schedule?.endDate,
                info?.status
              )}
              className={`bg_completed`}
              now={calculatePercentage(
                info?.plan?.schedule?.startDate,
                info?.plan?.schedule?.endDate,
                info?.status
              )}
              max={100}
              role="progressbar"
            ></ProgressBar>
          </div>
        </td>
        <td className="text-center">
          <Heading label={info?.impression} variant="heading5" className="f20 graphik-medium"/>
        </td>
        <td className="text-center">
          <Heading label={info?.reach} variant="heading5" className="f20 graphik-medium"/>
        </td>
        <td className="text-center">
          <Heading label={info?.click} variant="heading5" className="f20 graphik-medium"/>
        </td>
        <td>
          <Button
            variant="filled"
            label={dynamicButtonLabels(info)}
            color={
              calculatePercentage(
                info?.plan?.schedule?.startDate,
                info?.plan?.schedule?.endDate,
                info?.status
              ) === 100
                ? "saveBtn"
                : "primary"
            }
            size="medium"
            type="button"
            onClick={() => checkPointsAvailableThenPublish()}
          />
        </td>
        <td>
          {info?.campaignGroupId ? (
            openIndex >= 0 && openIndex === index ? (
              <FaChevronUp onClick={() => handleToggle(index)} />
            ) : (
              <FaChevronDown onClick={() => handleToggle(index)} />
            )
          ) : null}
        </td>
      </tr>
    </>
  );
};

export default CampaignInfo;