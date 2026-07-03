import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import { CiVideoOn } from "react-icons/ci";
import Button from "src/components/common/Button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const CreateNewCourse = () => {
  const navigate = useNavigate();
  const [selectValue, setSelectValue] = useState("");

  const handleContinue = () => {
    if (selectValue == "avatar") {
      navigate("/ai-interactive-course-form");
    } else {
      navigate("/video-course-form");
    }
  };

  return (
    <div className={Styles.CreateCourseMainWrapper}>
      <div>
        <Heading label="Create New Course" className="my-4" variant="heading1" />
      </div>
      <div>
        <Heading label="Create an AI Instructor" variant="heading3" />
        <input
          type="radio"
          id="avatar"
          name="course-btn"
          className={Styles.CreateButton}
          onChange={() => setSelectValue("avatar")}
        />
        <label className={Styles.lable} htmlFor="avatar">
          <span><CiVideoOn /></span>
          <span className="f20">Create AI Instructor</span>
        </label>
      </div>

      {/* <div>
        <Heading label="Create an AI Video" variant="heading3" className="f24" />
        <input
          type="radio"
          id="video"
          name="course-btn"
          className={Styles.CreateButton}
          onChange={() => setSelectValue("video")}
        />
        <label className={Styles.lable} htmlFor="video">
          <span><CiVideoOn /> </span>
          <span className="f20">Create AI Video</span>
        </label>
      </div> */}

      <div>
        <Heading label="Create Video Course" variant="heading3" className="f24" />
        <input
          type="radio"
          id="upload"
          name="course-btn"
          className={Styles.CreateButton}
          onChange={() => setSelectValue("upload")}
        />
        <label className={Styles.lable} htmlFor="upload">
          <span><CiVideoOn /></span>
          <span className="f20">Create Video Course</span>
        </label>
      </div>
      <div className="d-flex">
        <Button label="Continue" disable={selectValue == '' ? true : false} color="primary" size="large" onClick={handleContinue} />
        <Button label="Cancel" color="secondary" size="large" onClick={() => navigate("/learning")} />
      </div>
    </div>
  );
};

export default CreateNewCourse;
