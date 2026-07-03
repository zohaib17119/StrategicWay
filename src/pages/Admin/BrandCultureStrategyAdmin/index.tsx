import { useEffect } from "react";
import Styles from "./styles.module.scss"
import { useDispatch, } from "react-redux";
import { possesCardsFetchAction, } from "src/store/apps/global";
import { AppDispatch, } from "src/store";
import Loading from "src/components/Loading";
import EmployeeFacing from "./EmployeeFacing";
import CustomerFacing from "./CustomerFacing";
import { useSearchParams } from "react-router-dom";
const EmployeeFacingIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Employee Icon.png"
const CustomerFacingIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Customer Icon.png"
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import IconButton from "src/components/common/IconButton";
import { FiLock } from "react-icons/fi";
import { useAuth } from "src/hooks/useAuth";
import { useGetCategoriesQuery } from "src/Services/RTK/CategoriesService";

function BrandCultureStrategyAdmin() {
  const dispatch = useDispatch<AppDispatch>();
  const { permission, user } = useAuth();
  const [param, setParam] = useSearchParams()
  let facing = param.get("facing") || "EMPLOYEE"
  // isLoading: first fetch or no cached data — do not use isFetching here or save-triggered refetch unmounts the whole form and wipes widget state
  const { isLoading } = useGetCategoriesQuery({ isAdmin: true, facing: facing }, { refetchOnMountOrArgChange: false, refetchOnReconnect: false, refetchOnFocus: false });
  // `posses_cards` is one global list from GET .../possescards?facing= — refetch whenever tab changes or EMPLOYEE cards stay mounted under CUSTOMER answers.
  useEffect(() => {
    void dispatch(possesCardsFetchAction({ facing }));
  }, [dispatch, facing]);

  const checkPermissionForEmployeeFacing = checkpermissionFunction(permission, "cultureCheckEmployerFacing", user?.role_code)
  const checkPermissionForCustomerFacing = checkpermissionFunction(permission, "cultureCheckCustomerFacing", user?.role_code)

  return (
    <>
      <div className={Styles.HeadingMainWrapper}>
        <div className={Styles.MainHeading}>Brand Culture Strategy</div>

        <div className={Styles.FacingTabsMainWrapper} >
          {
            checkPermissionForEmployeeFacing === 'show' ? (
              <div
                className={`${Styles.FacingTabsMain} ${facing === "EMPLOYEE" ? Styles.Active : null}`} onClick={() => { setParam({ facing: "EMPLOYEE" }) }}>
                <img fetchPriority="high" decoding="async"src={EmployeeFacingIcon} alt="" />
                <div className={Styles.EmployeeFacingHeading}>Employee-Facing</div>
              </div>
            ) : checkPermissionForEmployeeFacing === 'lock' ? (
              <div id="cursor-not-allowed"
                className={`c-gray ${Styles.FacingTabsMain} ${facing === "EMPLOYEE" ? Styles.Active : null}`}>
                <img fetchPriority="high" decoding="async"src={EmployeeFacingIcon} alt="" />
                <div className={Styles.EmployeeFacingHeading}>Employee-Facing</div>
                <IconButton
                  icon={<FiLock className={`${Styles.lockIcon} mx-2 f15 c-gray`} />}
                  content="Upgrade to get access"
                  customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                  tooltipPlacement="top"
                />
              </div>
            ) : null
          }

          {
            checkPermissionForCustomerFacing === 'show' ? (
              <div className={`${Styles.FacingTabsMain} ${facing === "CUSTOMER" ? Styles.Active : null}`} onClick={() => { setParam({ facing: "CUSTOMER" }) }}>
                <img fetchPriority="high" decoding="async"src={CustomerFacingIcon} alt="" />
                <div className={Styles.CustomerFacingHeading}>Customer-Facing</div>
              </div>
            ) : checkPermissionForCustomerFacing === 'lock' ? (
              <div id="cursor-not-allowed"
                className={`c-gray ${Styles.FacingTabsMain} ${facing === "CUSTOMER" ? Styles.Active : null}`}
              >
                <img fetchPriority="high" decoding="async"src={CustomerFacingIcon} alt="" />
                <div className={Styles.CustomerFacingHeading}>Customer-Facing</div>
                <IconButton
                  icon={<FiLock className={`${Styles.lockIcon} mx-2 f15 c-gray`} />}
                  content="Upgrade to get access"
                  customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                  tooltipPlacement="top"
                />
              </div>
            ) : null
          }

        </div>
      </div>
      <Loading
        loaded={!isLoading}
        loaderContainerClass="loaderContainerStyle"
        loaderWrapperClass=""
      >
        {facing === "EMPLOYEE" ? <EmployeeFacing />
          : facing === "CUSTOMER" ? <CustomerFacing />
            : null}
      </Loading>
    </>
  );
}

export default BrandCultureStrategyAdmin;
