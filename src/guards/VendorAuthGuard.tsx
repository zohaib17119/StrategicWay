import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "src/hooks/useAuth";
import Loader from "src/components/Loader";
import { getRequiredPermission } from "src/business/Auth";
import { useToast } from "src/hooks/useToast";

const VendorAuthGuard = () => {
  const { permission, user, loginStatus, handleLogout } = useAuth();

  const toast = useToast();
  const location = useLocation();
  const requiredPermission = getRequiredPermission(location.pathname, location.search);


  if (loginStatus === "pending") return <Loader />;
  if (!user) return <Navigate to="/auth/login" replace />;
  if (user?.isDeleted) {
    handleLogout();
  }

  // ✅ Vendor Logs Lockdown
  const allowedVendorRoutes = ["/vendor-log", "/text-editor-for-vendor", "/view-vendors-log-for-VendorOnly"];

  if (permission["vendorLogs"] && user?.role_code !== "ADMIN") {
    if (!allowedVendorRoutes.includes(location.pathname)) {
      return <Navigate to="/vendor-log" replace />;
    }
  }

  // ✅ Permission based route guard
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
        return toast.open("You do not have permission to access this page");
      }
    } else {
      if (!permission[requiredPermission]) {
        window.localStorage.setItem("un-authorized-toast", "true");
        window.localStorage.setItem(
          "route-for-authorization",
          requiredPermission
        );
        history.back();
        return toast.open("You do not have permission to access this page");
      }
    }
  }

  // ✅ Default redirect for vendor root
  if (location.pathname === "/") {
    return <Navigate to="/vendor-log" replace />;
  }

  return <Outlet />;
};

export default VendorAuthGuard;
