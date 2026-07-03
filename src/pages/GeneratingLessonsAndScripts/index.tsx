
import { useEffect, useState } from "react";
import Heading from 'src/components/common/Heading';
import { Spinner } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { useLearningAI } from "src/hooks/form/useLearningAI";
import Styles from "./styles.module.scss";
import LessonComponent from "./components/LessonComponent";
import { Swiper, SwiperSlide } from "swiper/react";
import { toast } from "react-toastify";
import Button from 'src/components/common/Button'
import { Navigation, Pagination, } from 'swiper/modules';
import { useCourse } from "src/hooks/form/useCourse";

const GeneratingLessonsAndScripts = () => {
  const { id } = useParams();
  const { store: { course: courseDetails }, CreateAiBulkCourse } = useCourse(id)
  const { store: { lessons }, generateLessons, CreateLessonsHook } = useLearningAI(null);
  const [loading, setLoading] = useState(false)
  const [submitLoading, setSubmitLoading] = useState(false)
  const generatedCount = lessons?.filter((lesson) => lesson?.script?.length > 0)?.length;

  const generateLessonsAndScripsHandler = async () => {
    if ('_id' in courseDetails) {
      setLoading(true)
      try {
        await generateLessons({ moduleTitle: courseDetails?.title, courseDescription: courseDetails?.description, prompt: courseDetails?.prompt })
      } catch (error) {
        console.log(error);
        setLoading(false)
        toast.error("Lesson generation failed. Try again.")
      }
    } else {
      alert('course not fetch')
    }
  }
  console.log([...lessons], "lessons")
  const createLessonsHandler = async () => {
    if ('_id' in courseDetails) {
      setSubmitLoading(true)
      try {
        await CreateAiBulkCourse(id, {
          lessons: lessons.map(({ id, ...rest }) => ({
            ...rest,
          }))
        })
        setSubmitLoading(false)
      } catch (error) {
        setSubmitLoading(false)
        console.log(error)
        toast.error("Failed to save lesson. Try again.");
      }
    }
  }

  useEffect(() => {
    if (lessons?.length > 0) {
      setLoading(false)
    }
  }, [lessons])

  return (
    <>
      <div className={Styles.GenerateLessonMainWrapper}>
        <Heading label="Generate Lessons & Scripts" variant="heading1" />
        <div className="d-flex justify-content-between mt-3 mb-2">
          <div>
            <div className={Styles.CourseNameHeading}>Course Title</div>
            <div className={Styles.CourseName}>{courseDetails?.title}</div>
            <div className={Styles.CourseDescriptionHeading}>Course Description</div>
            <div className={Styles.CourseDescription}>{courseDetails?.description}</div>
          </div>
          <div>
            <Button isLoading={loading} disabled={loading} type="submit" label="Generate Lessons" onClick={() => generateLessonsAndScripsHandler()} />
            {lessons?.length > 0 ? <Button color="primary" isLoading={submitLoading} disabled={submitLoading} type="submit" label="Save Lessons" onClick={() => createLessonsHandler()} /> : null}
          </div>
        </div>
        {lessons?.length > 0 ?
          <div className={`generateLessonSlider`}>
            <div className={Styles.CourseNameHeading}>Generated Lessons</div>
            <div className={`${Styles.CourseName} mt-2`}>Generated: {generatedCount}/{lessons?.length}</div>
            <Swiper navigation={true} modules={[Pagination, Navigation]} >
              {lessons?.map((item: any, index: number) => (
                <SwiperSlide key={index}>
                  <div className={`${Styles.CourseName} mt-2`}>Lesson {`${index + 1} of ${lessons?.length}`}</div>
                  <LessonComponent lessonDetails={item} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          :
          <>
            {loading ? <div className={Styles.GeneratingLessonHeading}>Generating Lessons... <Spinner /></div> : <div className={Styles.GeneratingLessonHeading}>No Lesson Created...</div>}
          </>
        }
      </div>


    </>

  );
};

export default GeneratingLessonsAndScripts;
