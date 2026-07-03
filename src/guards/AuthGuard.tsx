import { Outlet, Navigate, useLocation } from "react-router-dom";
import Loader from "src/components/Loader";
import { BusinessStatus } from "src/enums/businessStatus";
import { getRequiredPermission } from "src/business/Auth";
import { useAuth } from "src/hooks/useAuth";
import { toast } from "react-toastify";

const LOGIN_PATH = "/auth/login";
const SETTINGS_PATH = "/setting";
const VENDOR_LANDING = "/vendor-log";
const ALLOWED_VENDOR_ROUTES = ["/vendor-log", "/text-editor-for-vendor", "/view-vendors-log-for-VendorOnly"];


const AuthGuard = () => {
  const { user, permission, handleLogout, loginStatus } = useAuth();
  const location = useLocation();
  const from = location.pathname + location.search;

  if (loginStatus === "idle" || loginStatus === "pending") return <Loader customLoaderContainer="" customLoaderWrapper="" />;


  if (!user) return <Navigate to={LOGIN_PATH} replace state={{ from }} />;

  const isSettingsRoute = location.pathname.startsWith(SETTINGS_PATH);

  
  /////-> if onboarding is not completed persist user on setting module until onboarding is completeed till route setting/manage-business?step=6
  if (user?.business?.status !== BusinessStatus.active) {
    return isSettingsRoute
      ? <Outlet />
      : <Navigate to={SETTINGS_PATH} replace state={{ from }} />;
  }


  if (permission?.vendorLogs && user?.role_code !== "ADMIN") {
    if (!ALLOWED_VENDOR_ROUTES.includes(location.pathname)) {
      return <Navigate to={VENDOR_LANDING} replace state={{ from }} />;
    }
  }

  const requiredPermission = getRequiredPermission(location.pathname, location.search);

  if (requiredPermission) {
    const ok = Array.isArray(requiredPermission)
      ? requiredPermission.some((p) => permission?.[p])
      : Boolean(permission?.[requiredPermission]);
    if (!ok) {
      history.back();
      return toast.error("You do not have permission to access this page");
    }
  }

  if (location.pathname === "/brand-culture-strategy") {
    const isAdmin = user?.role_code === "ADMIN";
    const okForAdmin = permission?.cultureCheckEmployerFacing;
    const okForUser = permission?.personalCultureCheck;
    if ((isAdmin && !okForAdmin) || (!isAdmin && !okForUser)) {
      history.back();
      return toast.error("You do not have permission to access this page");
    }
  }
  return <Outlet />;
};

export default AuthGuard;
