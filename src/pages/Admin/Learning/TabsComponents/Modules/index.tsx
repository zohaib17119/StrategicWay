import Styles from './styles.module.scss'
import { Swiper, SwiperSlide } from 'swiper/react';
import Button from 'src/components/common/Button'
import { FaPlus } from "react-icons/fa";
import { useCourse } from 'src/hooks/form/useCourse';
import AlgebraThumbnail from 'src/components/LearningCourseAiThumbnail';
import { formatTimeFromMinutes } from 'src/utils/FormatTimeFromMinutes';
import { useNavigate } from 'react-router';
import { useAuth } from 'src/hooks/useAuth';
const exp1 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/stretegicacademy.png";
import GlobalStyles from "src/global.module.scss";
import { GrFormNextLink } from 'react-icons/gr';
import VideoBox from "src/components/common/VideoBox";
import { domainConfig } from "src/hooks/useDomainConfig";
const CourseThumbnail = domainConfig.ai_detail.course_placeholder;

interface ICourse {
  _id: string;
  title: string;
  description: string;
  thumbnailEquation?: string | null;
  thumbnail?: string | null;
  type: "AI" | "PRIVATE" | string;
  createdAt: string;
  totalViewsCount?: number;
  totalDurationInMins?: number | null;
  isArchive?: boolean;
}

interface IModulesTabProps {
  aiCourses: ICourse[];
  privateCourses: ICourse[];
}

const ModulesTab = ({aiCourses,privateCourses}:IModulesTabProps) => {
  const navigate = useNavigate();
  const { ThemeSettings } = useAuth();

  return (
    <div className="my-4">
      <div className={Styles.CreateButtonMainWrapper}>
        <Button
          label="Create New Module"
          variant="outlined"
          color="black"
          size="large"
          icon={<FaPlus />}
          customClasses="AdjustThepaddingOfCreateFormButtonCultureCheck"
          onClick={() => navigate("/create-new-course")}
        />
      </div>
      <div>
        <div className={Styles.CreateModuleHeaderMain}>
          <div className={Styles.CreateModuleHeading}>Interactive Modules</div>
          <div onClick={() => navigate("/learning-courses")} className={Styles.SeeAllButton}>See all <GrFormNextLink /></div>
        </div>
        <div >
          <Swiper
            spaceBetween={50}
            breakpoints={{
              1800: {
                slidesPerView: 4,
              },
              1600: {
                slidesPerView: 3,
              },
              1024: {
                slidesPerView: 2,
              },
              600: {
                slidesPerView: 1,
              },
            }}
          >
            {aiCourses.length ? (aiCourses.slice(0, 8).map((ele, idx) => (
                <SwiperSlide key={idx} onClick={() => navigate(`/interactive-learning-ai?id=${ele._id}`)} className={GlobalStyles.interactiveModules}>
                  <AlgebraThumbnail
                    heading={ele?.title?.split(" ")[0]}
                    subheading1={(() => {
                      const parts = ele?.title?.split(" ") || [];
                      const selected = parts?.slice(1, 3)?.join(" ");
                      return parts?.length > 3 ? selected + " ..." : selected;
                    })()}
                    equation={ele.thumbnailEquation ? ele.thumbnailEquation : "∫ x²dx = x³/3 + C"}
                    thumbnail={ThemeSettings?.ai_detail?.course_placeholder ? ThemeSettings?.ai_detail?.course_placeholder : CourseThumbnail}
                    style={{
                      "--thumb-w": "100%",
                      "--thumb-h": "220px",
                    }}
                  />
                </SwiperSlide>
              ))
          ) : (
            <div className="text-center f18">No Interactive Module Found...</div>
          )}
          </Swiper >
        </div >
      </div >
      <div>
        <div className={Styles.CreateModuleHeaderMain}>
          <div className={Styles.CreateModuleHeading}>Created Modules</div>
          <div onClick={() => navigate("/learning-courses")} className={Styles.SeeAllButton}>See all <GrFormNextLink /></div>
        </div>
        <div className={Styles.CoursesliderMain}>
          <Swiper
            spaceBetween={20}
            breakpoints={{
              1800: {
                slidesPerView: 4,
              },
              1600: {
                slidesPerView: 3,
              },
              1024: {
                slidesPerView: 2,
              },
              600: {
                slidesPerView: 1,
              },
            }}
          >
             {privateCourses.length ? ( privateCourses.slice(0, 8).map((ele, idx) => (
                <SwiperSlide key={idx} onClick={() => navigate(`/learning-course/${ele._id}`)}>
                  <div className={`${Styles.Courseslider} `}>
                    <div className={Styles.unfinishedModuleMainWrapper}>
                      <div className={Styles.unfinishedModuleMain} style={{ display: "contents" }}>
                        <div className={Styles.ThumbnailMainWrapper}>
                          <VideoBox poster={ele?.thumbnail} source={exp1} />
                          <div className={Styles.CourseDuration}>{formatTimeFromMinutes(ele?.totalDurationInMins)} </div>
                        </div>
                        <div className={Styles.CourseDetailMainWrapper}>
                          <div>
                            <div className={Styles.CourseHeading}>Course</div>
                            <div className={Styles.CourseName}>{ele.title}</div>
                          </div>
                          <div>
                            <div className={Styles.CourseViews}>{ele?.totalViewsCount ? ele.totalViewsCount > 1 ? `${ele.totalViewsCount} viewers` : `${ele.totalViewsCount} view` : "0 view"}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))
            ) : (
              <div className="text-center f18">No Created Module Found...</div>
            )}
          </Swiper>
        </div>
      </div>
    </div >
  )
}

export default ModulesTab