import { Outlet, Navigate, useLocation } from "react-router-dom";
import Loader from "src/components/Loader";
import { useAuth } from "src/hooks/useAuth";

const GuestGuard = () => {
  const { user, permission, loginStatus, OTPDetails } = useAuth();
  const { pathname } = useLocation();
  if (loginStatus === "idle" || loginStatus === "pending") return <Loader customLoaderContainer="" customLoaderWrapper="" />;

  const isFullyAuthed = Boolean(user);

  if (isFullyAuthed) {
    return pathname === "/robi-ai" ? <Outlet /> : <Navigate to={"/robi-ai"} replace />;
  }

  return <Outlet />;
};

export default GuestGuard;
