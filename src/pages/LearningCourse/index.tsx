import { useAuth } from "src/hooks/useAuth";
import CreatedCourse from "../Admin/Learning/CreatedCourse";
import MyCourse from "../User/Learning/MyCourse";

function LearningCourse() {
  const { permission } = useAuth();

  return (
    <>
      {permission['learningAdmin'] ? (<CreatedCourse />) : (<MyCourse />)}
    </>
  );
}

export default LearningCourse;
