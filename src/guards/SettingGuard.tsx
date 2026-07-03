// @ts-nocheck
import { Outlet, Navigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { findRouteInArray, getRequiredPermission } from "src/business/Auth";
import Loader from "src/components/Loader";
import { routeConstants } from "src/constants/routerConst";
import { useAuth } from "src/hooks/useAuth";
import { useAppSelector } from "src/store";

const SettingGuard = () => {
  const { permission, user, loginStatus } = useAuth();

  const location = useLocation();
  const requiredPermission = getRequiredPermission(
    location.pathname,
    location.search
  );
  if (loginStatus === "pending") return <Loader />;
  if (!user) return <Navigate to="/auth/login" replace />;
  if (requiredPermission) {
    if (Array.isArray(requiredPermission)) {
      const hasSome = requiredPermission.some((perm) => permission[perm]);
      if (!hasSome) {
        window.localStorage.setItem("un-authorized-toast", "true");
        window.localStorage.setItem(
          "route-for-authorization",
          JSON.stringify(requiredPermission)
        );
        history.back();
        return toast.error("You do not have permission to access this page");
      }
    } else {
      if (!permission[requiredPermission]) {
        window.localStorage.setItem("un-authorized-toast", "true");
        window.localStorage.setItem(
          "route-for-authorization",
          requiredPermission
        );
        history.back();
        return toast.error("You do not have permission to access this page");
      }
    }
  }
  return <Outlet></Outlet>;
};

export default SettingGuard;
