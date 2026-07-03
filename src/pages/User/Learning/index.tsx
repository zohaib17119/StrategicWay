import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Styles from "./styles.module.scss";
import VideoBox from "src/components/common/VideoBox";
import { GrFormNextLink } from "react-icons/gr";
import { useCourse } from "src/hooks/form/useCourse";
import { Swiper, SwiperSlide } from 'swiper/react';
import AlgebraThumbnail from "src/components/LearningCourseAiThumbnail";
import { useAuth } from "src/hooks/useAuth";
import { formatTimeFromMinutes } from "src/utils/FormatTimeFromMinutes";
import Loading from "src/components/Loading";
const exp1 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/exp1.png";
import UserLearningBanner from "src/components/UserLearningBanner";
import UserLearningFooter from "../../../components/UserLearningFooter";
import GlobalStyles from "src/global.module.scss";
import { domainConfig } from "src/hooks/useDomainConfig";
const CourseThumbnail = domainConfig.ai_detail.course_placeholder;

function UserLearning() {
  const navigate = useNavigate();
  const [aiCourses, setAiCourses] = useState([]);
  const [privateCourses, setPrivateCourses] = useState([]);


  // @ts-ignore
  const { getCourses, store: { courses: learningCourses, status } } = useCourse(null)
  const { ThemeSettings } = useAuth();

  // useEffect(() => {
  //   dispatch(getInstructorsAction(dispatch));
  // }, []);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const aiRes = await getCourses(`?page=1&limit=10&type=AI`);
        if (aiRes?.payload?.data?.items) {setAiCourses(aiRes.payload.data.items);}
        const privateRes = await getCourses(`?page=1&limit=10&type=PRIVATE`);
        if (privateRes?.payload?.data?.items) {setPrivateCourses(privateRes.payload.data.items);}
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };
    fetchCourses();
  }, []);

  return (
    <>
      <Loading
        loaded={status === "pending" ? false : true}
        loaderContainerClass=""
        loaderWrapperClass=""
      >

        <div className={Styles.LearningMainWrapper}>
          <div className={Styles.LearningHeaderSection}>
            <div className={Styles.LearningMainHeading}>Learning</div>
          </div>
          <UserLearningBanner />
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
                {/* @ts-ignore */}
                  {aiCourses?.filter(el => !el?.isArchive)?.length ? aiCourses?.filter(el => !el?.isArchive)?.map((ele: any, idx: number) => {
                  return (
                    <SwiperSlide key={idx} onClick={() => navigate(`/interactive-learning-ai?id=${ele._id}`)} className={`${GlobalStyles.interactiveModules} cursor-pointer`}>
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
                      <div className={Styles.CourseDetailMainWrapper}>
                        <div>
                          <div className={Styles.CourseHeading}>Course</div>
                          <div className={Styles.CourseName}>{ele.title}</div>
                        </div>
                        <div>
                          <div className={Styles.CourseViews}>{ele?.totalViewsCount ? ele.totalViewsCount > 1 ? `${ele.totalViewsCount} viewers` : `${ele.totalViewsCount} view` : "0 view"}</div>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                }) : <div className="text-center f18">No Interactive Module Found...</div>}
              </Swiper>
            </div>
          </div>
          {privateCourses?.filter((el) => !el?.isArchive)?.length ? <div>
            <div className={Styles.CreateModuleHeaderMain}>
              <div className={Styles.CreateModuleHeading}>Explore Courses</div>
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
                {/* @ts-ignore */}
                  {privateCourses?.filter(el => !el?.isArchive)?.length ? privateCourses?.filter(el => !el?.isArchive)?.map((ele: any, idx: number) => {
                  return (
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
                  );
                }) : <div className="text-center f18">No Created Module Found...</div>}
              </Swiper>
            </div>
          </div> : null}
          <div className="mt-5">
            <UserLearningFooter />
          </div>
        </div >
      </Loading>
    </>
  );
}

export default UserLearning;
