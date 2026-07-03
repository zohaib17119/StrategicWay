/* eslint-disable @typescript-eslint/no-explicit-any */
import Styles from "./styles.module.scss";
import Group from "../Group";
import Heading from "../Heading";

const isnt1 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/stretegicacademy.png";
interface ICourse {
  show_instructor?: boolean,
  eliipsesTitle?: boolean,
  customClasses?: string,
  course?: any,
  courseTitle?: any,
  cTitle?: any,
  views?: any,
  courseStatus?: any,
  instructorImg?: any,
  InstructorName?: any,
  insSub?: any,
  duration?: any,
  lesson?: any,
  variant?: string,
  fontVariant?: string,
}

const CourseTitleDesc = ({ fontVariant, variant, show_instructor = false, eliipsesTitle = false, customClasses = 'customClasses', ...props }: ICourse) => {
  return (
    <div className={`${Styles.expbox}  ${Styles.borderless}  ${Styles.uploadVideo} ${Styles[customClasses]}`}>
      <div className={Styles.contentbox}>
        <h4 className={`${Styles.CAY}  ${Styles.colorgreenay2} ${props.course === 'video' ? 'c-yellow' : ''}  `}>
          {props.course}
        </h4>
        <Heading label={props.courseTitle} className={`graphik-semibold oneline-text f24`} />
        <div className="f16 graphik-reg"> {props.cTitle}
          <p className="mt-2 text-end">{props.views}</p>
        </div>

        {
          props.courseStatus !== 'PUBLIC' && show_instructor ?
            <div className={Styles.courseBottom}>
              <Group
                image={props.instructorImg}
                instName={props.InstructorName}
                heading={props.InstructorName}
                subHeading={props.insSub}
                variant={variant}
                fontVariant={fontVariant}
              />
              <div className={Styles.courseinfo}>
                <p className='graphik-semibold text-right'>{props.duration} / Lesson</p>
                <p className='graphik-reg text-right'>{props.lesson} lessons</p>
              </div>
            </div>
            :
            <div className={Styles.grpImg}>
              <img fetchPriority="high" decoding="async"loading="lazy" src={isnt1} alt="img" />
            </div>
        }
      </div>
    </div>
  );
};

export default CourseTitleDesc;
