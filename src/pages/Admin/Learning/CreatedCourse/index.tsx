import { useEffect } from "react";
import Styles from "./styles.module.scss";
import CreatedModules from "src/pages/CourseDetailCard";
import { useCourse } from "src/hooks/form/useCourse";
import { useSearchParams } from "react-router-dom";
import Heading from "src/components/common/Heading";
import { Tab, Tabs } from 'react-bootstrap'

const CreatedCourse = () => {
  const [param, setParam] = useSearchParams()
  const courseType = param.get('courseType') || "ALL"
  const { getCourses, store: { courses, status } } = useCourse(null)

  useEffect(() => {
    getCourses(`?page=${1}&limit=${10}&includeInstructor=${true}&type=${courseType === "ALL" ? "" : courseType}&searchText=${""}&learningCategoryId=${""}`);
  }, [courseType]);

  return (
    <>
      <div className="my-4">
        <Heading label={"Created Modules"} variant="heading1" className="graphik-medium" />
      </div>
      <Tabs
        defaultActiveKey={"ALL"}
        transition={false}
        activeKey={courseType}
        className="LearningCourse-Navigation-Tabs"
        onSelect={(key) => setParam({ courseType: key })}
      >
        <Tab eventKey="ALL" title="All" >
          <div className={Styles.CourseMainWrapper}>
            {status === "pending" ? <div className={Styles.NotFound}>Loading...</div> : courses && courses?.length > 0 ? courses?.map((course) => {
              return (
                <CreatedModules
                  key={course?._id}
                  title={course?.title}
                  description={course?.description}
                  thumbnail={course?.thumbnail}
                  thumbnailEquation={course?.thumbnailEquation}
                  instructorImage={course?.instructor?.image}
                  instructorName={course.instructor?.name}
                  duration={course?.totalDurationInMins}
                  type={course?.type}
                  id={course._id}
                  status={course?.status}
                  progressPercentage={course?.progressPercentage}
                />
              )
            }) : <div className={Styles.NotFound}>You do not have any course.</div>}
          </div>

        </Tab>
        <Tab eventKey="PRIVATE" title="Created" >
          <div className={Styles.CourseMainWrapper}>
            {status === "pending" ? <div className={Styles.NotFound}>Loading...</div> : courses && courses?.length > 0 ? courses?.map((course) => {
              return (
                <CreatedModules
                  key={course?._id}
                  title={course?.title}
                  description={course?.description}
                  thumbnail={course?.thumbnail}
                  thumbnailEquation={course?.thumbnailEquation}
                  instructorImage={course?.instructor?.image}
                  instructorName={course.instructor?.name}
                  duration={course?.totalDurationInMins}
                  type={course?.type}
                  id={course._id}
                  status={course?.status}
                  progressPercentage={course?.progressPercentage}
                />
              )
            }) : <div className={Styles.NotFound}>You do not have any course.</div>}
          </div>

        </Tab>
        <Tab eventKey="AI" title="Recommended" >
          <div className={Styles.CourseMainWrapper}>
            {status === "pending" ? <div className={Styles.NotFound}>Loading...</div> : courses && courses?.length > 0 ? courses?.map((course) => {
              return (
                <CreatedModules
                  key={course?._id}
                  title={course?.title}
                  description={course?.description}
                  thumbnail={course?.thumbnail}
                  thumbnailEquation={course?.thumbnailEquation}
                  instructorImage={course?.instructor?.image}
                  instructorName={course.instructor?.name}
                  duration={course?.totalDurationInMins}
                  type={course?.type}
                  id={course._id}
                  status={course?.status}
                  progressPercentage={course?.progressPercentage}
                />
              )
            }) : <div className={Styles.NotFound}>You do not have any course.</div>}
          </div>
        </Tab>
      </Tabs>
    </>
  );
};

export default CreatedCourse;
