import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import CountCard from "src/components/common/CountCard";
import Styles from "./styles.module.scss";
import { IoSpeedometerOutline } from "react-icons/io5";
import { BsEmojiSmile, BsEmojiNeutral, BsEmojiFrown } from "react-icons/bs";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { ImSpinner8 } from "react-icons/im";
import { useSports } from "src/hooks/form/useSports";
import UpcomingMatcheups from "../UpcomingMatcheups/UpcomingMatcheups";
import { sportsDashboardHandler } from "src/store/apps/auth";
import { AppDispatch, useAppSelector } from "src/store";
import SkeletonLoading from "src/components/SkeletonLoading";
import DashboardBadgeSkeletonLoader from "src/components/SkeltonLoaders/DashboardBadgeSkeletonLoader/DashboardBadgeSkeletonLoader";
import { useGds } from "src/hooks/form/useGds";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import IconButton from "src/components/common/IconButton";
import { FiLock } from "react-icons/fi";
import { useAuth } from "src/hooks/useAuth";
import BookkeepingService from "src/Services/bookkeeping.service";
import { domainConfig } from "src/hooks/useDomainConfig";

const SadEmoji = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/SadEmoji.png"
const HappyEmoji = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/HappyEmoji.png"
const AccelatorEmoji = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/AccelatorEmoji.png"
const PatientEmoji = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/PatientEmoji.png"

// Bussiness Executive Dashboard Icons
const Revenue_TargetEmoji = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Revenue_Target.png"
const Revenue_GeneratedEmoji = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Revenue_Generated.png"
const Cash_CollectedEmoji = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Cash_Collected.png"
const Cash_BalanceEmoji = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Cash_Balance.png"

const widgetsData = [
  { title: 'AR Discrepancies', value: '0' },
  { title: 'AP Discrepancies', value: '8' },
  { title: '100% Matched Records ', value: '0' },
  { title: 'Match Rate', value: '94%' },

];

const BadgesCards = ({ generatePDF, generatePNG, pdfDownloadLoading, pngDownloadLoading, value, BadgeLoading, generateXLS, xlsDownloadLoading }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { getUpComingMatches, store: { upComingMatches, teamData, status, upcomingMatchStatus } } = useSports(null);
  const { store: { newDashboardData, newDashboardDataStatus } } = useGds();
  const [isOpen, setIsOpen] = useState(null);
  const [hasInitialized, setHasInitialized] = useState(false);
  const handleMouseEnter = (dropdownId: any) => () => setIsOpen(dropdownId);
  const handleMouseLeave = () => setIsOpen(null);
  const { permission, user, ThemeSettings } = useAuth();
  const hostname = window.location.hostname;
  const subdomain = hostname.split(".")[0] || hostname.split(":")[0];

  const selectedDashboard = useAppSelector((state) => state.auth.selectedDashboard);
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);
  const { detractor, eNpsScore, passive, promotor, NpsScore } = value;
  let upcomingMatch;
  const dashboardRow = newDashboardData?.data?.[0] ?? {};
  const [financialBadges, setFinancialBadges] = useState<any[]>([]);
  const [financialLoading, setFinancialLoading] = useState(false);

  const formatCurrency = (raw: any) => {
    if (raw === null || raw === undefined) return "$0";
    if (typeof raw === "string") return raw.length ? raw : "$0";
    if (typeof raw === "number") {
      try {
        return raw.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
      } catch {
        return `$${raw.toLocaleString()}`;
      }
    }
    return String(raw);
  };

  // Include all sports modules that should show upcoming matches
  if (selectedSportsModule === 'washington-wizards' ||
    selectedSportsModule === 'minnesota-timberwolves' ||
    selectedSportsModule === 'la-clippers' ||
    selectedSportsModule === 'atlanta-hawks'

  ) {

  }
  else if (selectedSportsModule === 'philadelphia-phillies' ||
    selectedSportsModule === 'atlanta-braves'
  ) {
    upcomingMatch = upComingMatches?.data

  }

  useEffect(() => {
    if (selectedDashboard === "Sports IQ") {
      getUpComingMatches();

    }

  }, [selectedSportsModule]);

  useEffect(() => {
    let isActive = true;
    const loadFinancialBadges = async () => {
      if (selectedDashboard !== "Financial Dashboard") return;
      setFinancialLoading(true);
      try {
        const response = await BookkeepingService.getFinancialDashboard();
        if (!isActive) return;
        setFinancialBadges(response?.data?.data?.kpiCards ?? []);
      } catch {
        if (!isActive) return;
        setFinancialBadges([]);
      } finally {
        if (!isActive) return;
        setFinancialLoading(false);
      }
    };

    loadFinancialBadges();
    return () => {
      isActive = false;
    };
  }, [selectedDashboard]);
  // sameer check it
  const switchCase = () => {
    switch (selectedDashboard) {
      case "Sports IQ":
        return (
          <SkeletonLoading
            loaded={upcomingMatchStatus === "pending" ? false : true}
            loader={<DashboardBadgeSkeletonLoader count={4} />}
          >
            <UpcomingMatcheups upComingMatches={upcomingMatch} />
          </SkeletonLoading>
        );
      case "RCM Dashboard":
        return (
          <>
            <SkeletonLoading
              loaded={newDashboardDataStatus === "pending" ? false : true}
              loader={<DashboardBadgeSkeletonLoader count={3} />}
            >


              <CountCard
                emoji={PatientEmoji}
                icon={<BsEmojiNeutral />}
                count={newDashboardData.data?.[0]?.disc_per ? `${newDashboardData.data?.[0]?.disc_per}%` : "0"}
                subHeading={widgetsData ? widgetsData[1]?.title : "0"}
              />


              <CountCard
                emoji={HappyEmoji}
                icon={<BsEmojiSmile />}
                count={newDashboardData.data?.[0]?.per_100_count ? `${newDashboardData.data?.[0]?.per_100_count}` : "0"}
                subHeading={widgetsData ? widgetsData[2]?.title : "0"}
              />

              <CountCard
                emoji={AccelatorEmoji}
                icon={<IoSpeedometerOutline />}
                count={newDashboardData.data?.[0]?.match_per ? `${newDashboardData.data?.[0]?.match_per}%` : "0%"}
                subHeading={widgetsData ? widgetsData[3]?.title : "0"} />

            </SkeletonLoading>


          </>

        );
      case "Financial Dashboard":
        return (
          <SkeletonLoading
            loaded={financialLoading ? false : true}
            loader={<DashboardBadgeSkeletonLoader count={4} />}
          >
            <CountCard
              emoji={Revenue_TargetEmoji}
              count={formatCurrency(
                financialBadges?.find((card) => card?.label === "Revenue Target")?.value
                ?? dashboardRow?.revenue_target
                ?? dashboardRow?.revenueTarget
              )}
              subHeading="Revenue Target"
            />
            <CountCard
              emoji={Revenue_GeneratedEmoji}
              count={formatCurrency(
                financialBadges?.find((card) => card?.label === "Revenue Generated")?.value
                ?? dashboardRow?.revenue_generated
                ?? dashboardRow?.revenueGenerated
              )}
              subHeading="Revenue Generated"
            />
            <CountCard
              emoji={Cash_CollectedEmoji}
              count={formatCurrency(
                financialBadges?.find((card) => card?.label === "Cash Collected")?.value
                ?? dashboardRow?.cash_collected
                ?? dashboardRow?.cashCollected
              )}
              subHeading="Cash Collected"
            />
            <CountCard
              emoji={Cash_BalanceEmoji}
              count={formatCurrency(
                financialBadges?.find((card) => card?.label === "Cash Balance")?.value
                ?? dashboardRow?.cash_balance
                ?? dashboardRow?.cashBalance
              )}
              subHeading="Cash Balance"
            />
          </SkeletonLoading>
        );
      case "Employer NPS":
      case "Customer NPS":
        return <>
          <SkeletonLoading
            loaded={BadgeLoading === "pending" ? false : true}
            loader={<DashboardBadgeSkeletonLoader count={4} />}
          >
            {permission["detractors"] ? (
              <CountCard
                emoji={ThemeSettings?.detractors_icon ?? SadEmoji}
                icon={<BsEmojiFrown />}
                count={detractor ? detractor?.toFixed(0) : "0"}
                subHeading="Detractors"
              />
            ) : null}
            {permission["passives"] ? (
              <CountCard
                emoji={ThemeSettings?.passives_icon ?? PatientEmoji}
                icon={<BsEmojiNeutral />}
                count={passive ? passive?.toFixed(0) : "0"}
                subHeading="Passives"
              />
            ) : null}
            {permission["Promoters"] ? (
              <CountCard
                emoji={ThemeSettings?.promoters_icon ?? HappyEmoji}
                icon={<BsEmojiSmile />}
                count={promotor ? promotor?.toFixed(0) : "0"}
                subHeading="Promoters"
              />
            ) : null}
            {permission["NPSENPS"] ? (
              <CountCard
                emoji={ThemeSettings?.NPS_icon ?? AccelatorEmoji}
                icon={<IoSpeedometerOutline />}
                count={eNpsScore ? eNpsScore?.toFixed(0) : NpsScore ? NpsScore?.toFixed(0) : "0"}
                subHeading={
                  selectedDashboard === "Employer NPS"
                    ? subdomain === "tuskegee"
                      ? "NPS"
                      : "eNPS"
                    : selectedDashboard === "Customer NPS"
                      ? "NPS"
                      : ""
                }
              />
            ) : null}
          </SkeletonLoading>
        </>
      default:
        break;
    }
  }
  const handleDashboardClick = (dashboard: string) => {
    dispatch(sportsDashboardHandler(dashboard));
  };

  // Configuration for dashboard items with modifiers
  const dashboardItems = [
    { title: "Employer NPS", modifier: "employeeDashboard" },
    { title: "Customer NPS", modifier: "customerDashboard" },
    { title: "Sports IQ", modifier: "sportsIQDashboard" },
    { title: "RCM Dashboard", modifier: "rcmDashboard" },
    { title: "Financial Dashboard", modifier: "bookKeeping" },
  ].filter(item => {
    // Hide "Sports IQ" if subdomain is "gds"
    if (subdomain === "gds" && item.title === "Sports IQ") {
      return false;
    }
    return true;
  });

  // Configuration for export items with modifiers
  const exportItems = [
    { title: "PDF", modifier: "pdf" },
    { title: "XLS", modifier: "xls" },
  ];

  useEffect(() => {
    const employeeNpsStatus = checkpermissionFunction(permission, "employeeDashboard", user?.role_code);
    const customerNpsStatus = checkpermissionFunction(permission, "customerDashboard", user?.role_code);
    const sportsIQStatus = checkpermissionFunction(permission, "sportsIQDashboard", user?.role_code);
    const rcmDashboardStatus = checkpermissionFunction(permission, "rcmDashboard", user?.role_code);
    const financialStatus = checkpermissionFunction(permission, "bookKeeping", user?.role_code);

    if (domainConfig?.isstretegic && financialStatus === "show" && !hasInitialized) {
      dispatch(sportsDashboardHandler("Financial Dashboard"));
      setHasInitialized(true);
      return;
    }

    // Mark as initialized after first run
    if (!hasInitialized) {
      setHasInitialized(true);
    }

    // If all standard dashboards are locked/hidden but financial is available, default to Financial Dashboard
    if ((employeeNpsStatus === "lock" || employeeNpsStatus === "hide") &&
      (customerNpsStatus === "lock" || customerNpsStatus === "hide") &&
      (sportsIQStatus === "lock" || sportsIQStatus === "hide") &&
      (rcmDashboardStatus === "lock" || rcmDashboardStatus === "hide") &&
      financialStatus === "show") {
      dispatch(sportsDashboardHandler("Financial Dashboard"));
    }
    // Case 1: If employeeNps, customerNps, and sportsIQ are all locked or hidden, show RCM Dashboard
    else if ((employeeNpsStatus === "lock" || employeeNpsStatus === "hide") &&
      (customerNpsStatus === "lock" || customerNpsStatus === "hide") &&
      (sportsIQStatus === "lock" || sportsIQStatus === "hide") &&
      rcmDashboardStatus === "show") {
      dispatch(sportsDashboardHandler("RCM Dashboard"));
    }
    // Case 2: If employeeNps and customerNps are locked/hidden, show RCM Dashboard
    else if ((employeeNpsStatus === "lock" || employeeNpsStatus === "hide") &&
      (customerNpsStatus === "lock" || customerNpsStatus === "hide") &&
      rcmDashboardStatus === "show") {
      dispatch(sportsDashboardHandler("RCM Dashboard"));
    }
    // Case 3: If employeeNps is locked/hidden, show RCM Dashboard
    else if ((employeeNpsStatus === "lock" || employeeNpsStatus === "hide") &&
      rcmDashboardStatus === "show") {
      dispatch(sportsDashboardHandler("RCM Dashboard"));
    }
    // Case 4: If customerNps is locked/hidden, show RCM Dashboard (this might be redundant with the case below)
    else if ((customerNpsStatus === "lock" || customerNpsStatus === "hide") &&
      rcmDashboardStatus === "show") {
      dispatch(sportsDashboardHandler("RCM Dashboard"));
    }

    // Case 5: If rcmDashboard, employeeNps, and sportsIQ are locked/hidden, show customerNps
    else if ((rcmDashboardStatus === "lock" || rcmDashboardStatus === "hide") &&
      (employeeNpsStatus === "lock" || employeeNpsStatus === "hide") &&
      (sportsIQStatus === "lock" || sportsIQStatus === "hide") &&
      customerNpsStatus === "show") {
      dispatch(sportsDashboardHandler("Customer NPS"));
    }
    // Case 6: If rcmDashboard, customerNps, and sportsIQ are locked/hidden, show employeeNps
    else if ((rcmDashboardStatus === "lock" || rcmDashboardStatus === "hide") &&
      (customerNpsStatus === "lock" || customerNpsStatus === "hide") &&
      (sportsIQStatus === "lock" || sportsIQStatus === "hide") &&
      employeeNpsStatus === "show") {
      dispatch(sportsDashboardHandler("Employer NPS"));
    }
    // Case 7: If rcmDashboard, customerNps, and employeeNps are locked/hidden, show sportsIQ
    else if ((rcmDashboardStatus === "lock" || rcmDashboardStatus === "hide") &&
      (customerNpsStatus === "lock" || customerNpsStatus === "hide") &&
      (employeeNpsStatus === "lock" || employeeNpsStatus === "hide") &&
      sportsIQStatus === "show") {
      dispatch(sportsDashboardHandler("Sports IQ"));
    }
    // Default: If no conditions met and employeeNps is available, show it as the default
    else if (employeeNpsStatus === "show" && !selectedDashboard) {
      dispatch(sportsDashboardHandler("Employer NPS"));
    }
  }, [permission, user?.role_code, selectedDashboard, domainConfig?.isstretegic]);

  return (
    <div className={Styles.BadgesComponentMainWrapper}>
      <div className={Styles.BadgesComponentBadgeSideMainWrapper}>
        <div className={Styles.BadgesComponentBadgeSideMain}>
          {switchCase()}
        </div>
      </div>
      <div className={Styles.BadgesComponentButtonSide}>
        {/* {permission["exportData"] ? ( */}
        <div
          onMouseEnter={handleMouseEnter("switchBtn")}
          onMouseLeave={handleMouseLeave}
          className={Styles.DropdownMainWrapper}>
          <div className={Styles.DropdownMain}
          >
            <div className={Styles.DropdownName}>{subdomain === "tuskegee" ? "NPS" : selectedDashboard?.length ? selectedDashboard : "Switch Dashboard"}</div>
            <div className={Styles.DropdownIcon}>
              {isOpen === "switchBtn" ?
                <IoIosArrowUp />
                :
                <IoIosArrowDown />
              }
            </div>
          </div>
          {
            isOpen === "switchBtn" ? (
              <div className={Styles.DropdownMenuMain}>
                {dashboardItems.map((item) => {
                  const checkPermissionByRole = checkpermissionFunction(permission, item.modifier, user?.role_code);

                  // Hide the item if permission is "hide"
                  if (checkPermissionByRole === "hide") return null;

                  // Show locked state if permission is "lock"
                  if (checkPermissionByRole === "lock") {
                    return (
                      <div
                        key={item.title}
                        id="cursor-not-allowed"
                        className={`${Styles.DropdownMenuName} d-flex justify-content-between c-gray`}
                      >
                        {item.title}
                        <IconButton
                          icon={<FiLock className={`${Styles.lockIcon} mx-2 f15 c-gray`} />}
                          content="Upgrade to get access"
                          customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                          tooltipPlacement="auto"
                        />
                      </div>
                    );
                  }
                  if (item?.title === "Employer NPS") {
                    return (
                      <div
                        key={item.title}
                        className={Styles.DropdownMenuName}
                        onClick={() => handleDashboardClick(item.title)}
                      >
                        {subdomain === "tuskegee" ? 'NPS' : item.title}
                      </div>
                    )
                  }

                  return (
                    <div
                      key={item.title}
                      className={Styles.DropdownMenuName}
                      onClick={() => handleDashboardClick(item.title)}
                    >
                      {item.title}
                    </div>
                  );
                })}
              </div>
            ) : null}
        </div>
        <div
          onMouseEnter={handleMouseEnter("exportbtn")}
          onMouseLeave={handleMouseLeave}
          className={Styles.DropdownMainWrapper}>
          <div className={Styles.DropdownMain}
          >
            <div className={Styles.DropdownName}>Export Dashboard</div>
            <div className={Styles.DropdownIcon}>
              {isOpen === "exportbtn" ?
                <IoIosArrowUp />
                :
                <IoIosArrowDown />
              }
            </div>
          </div>
          {isOpen === "exportbtn" ? (
            <div className={Styles.DropdownMenuMain}>
              {exportItems.map((item) => {
                const checkPermissionByRole = checkpermissionFunction(
                  permission,
                  item.modifier,
                  user?.role_code
                );

                // Hide the item if permission is "hide"
                if (checkPermissionByRole === "hide") return null;

                // Show locked state if permission is "lock"
                if (checkPermissionByRole === "lock") {
                  return (
                    <div
                      key={item.title}
                      id="cursor-not-allowed"
                      className={`${Styles.DropdownMenuName} d-flex justify-content-between c-gray`}
                    >
                      {item.title}
                      <IconButton
                        icon={<FiLock className={`${Styles.lockIcon} mx-2 f15 c-gray`} />}
                        content="Upgrade to get access"
                        customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                        tooltipPlacement="auto"
                      />
                    </div>
                  );
                }

                return (
                  <div
                    key={item.title}
                    className={Styles.DropdownMenuName}
                    onClick={() => {
                      if (item.title === "PDF") generatePDF();
                      if (item.title === "XLS") generateXLS();
                    }}
                  >
                    {item.title}
                    {item.title === "PDF" && pdfDownloadLoading === true ? (
                      <span className={Styles.spinner}>
                        <ImSpinner8 className="f20 c-primary" />
                      </span>
                    ) : item.title === "XLS" && xlsDownloadLoading === true ? (
                      <span className={Styles.spinner}>
                        <ImSpinner8 className="f20 c-primary" />
                      </span>
                    ) : ""}
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </div >
  )
}

export default BadgesCards
