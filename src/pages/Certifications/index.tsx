import AdminCertification from "src/pages/Admin/Learning/Certifications"
import UserCertification from "src/pages/User/Learning/Certifications"
import { useAuth } from "src/hooks/useAuth";

const Certifications = () => {
  const { permission } = useAuth();
  return (
    <>
      {permission['certificationsAdmin'] ? (<AdminCertification />) : (<UserCertification />)}
    </>
  );
};

export default Certifications;
