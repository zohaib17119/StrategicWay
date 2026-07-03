import AdminSurvey from "../Admin/Survey";
import UserSurvey from "../User/Survey";
import { useAuth } from "src/hooks/useAuth";

function Surveys() {
  const { permission } = useAuth();

  return (
    <>
      {permission['SurveysAdmin'] ? (<AdminSurvey />) : (<UserSurvey />)}
    </>
  );
}

export default Surveys;
