import { useAuth } from "src/hooks/useAuth";
import LearningCourseDetailAdmin from "src/pages/Admin/Learning/LearningCourseDetailAdmin";
import LearningCourseDetailUser from "src/pages/User/Learning/LearningCourseDetailUser";

const LearningCourseDetail = () => {
  const { permission } = useAuth();

  return (
    permission["learningAdmin"] ? <LearningCourseDetailAdmin /> : <LearningCourseDetailUser />
  );
};

export default LearningCourseDetail;
