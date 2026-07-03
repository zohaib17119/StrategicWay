import { useAuth } from "src/hooks/useAuth";
import AdminLearning from "src/pages/Admin/Learning";
import UserLearning from "src/pages/User/Learning";

function Learning() {
  const { permission } = useAuth();

  return (
    <>
      {permission['learningAdmin'] ? (<AdminLearning />) : (<UserLearning />)}
    </>
  );
}

export default Learning;
