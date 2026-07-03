import { useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import VideoBox from "../../components/common/VideoBox";
const exp1 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/exp1.png";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useCourse } from "src/hooks/form/useCourse";
import { dateFormat } from "src/utils/date";
import AlgebraThumbnail from "../LearningCourseAiThumbnail";
import { useAuth } from "src/hooks/useAuth";
import { Col, Row } from "react-bootstrap";
import { domainConfig } from "src/hooks/useDomainConfig";
import GlobalStyles from "src/global.module.scss";
import RelatedCourseDropdown from "../RelatedCourseDropdown";
import { useInfiniteScroll } from "src/hooks/useInfiniteScroll";

const CourseThumbnail = domainConfig.ai_detail.course_placeholder;

function RecentCourses() {
  const navigate = useNavigate();
  const { id: paramCourseId } = useParams();
  const [searchParams] = useSearchParams();
  const queryCourseId = searchParams.get("id");
  
  const courseId = paramCourseId || queryCourseId;
  const { ThemeSettings, user } = useAuth()
  const { store: { relatedCourses, relatedCourseStatus, relatedCoursesPage, relatedCoursesHasMore }, GetRelatedCourses, } = useCourse(null);
  const [bestMatchFilter, setBestMatchFilter] = useState<any | null>(null);
  const [typeFilter, setTypeFilter] = useState<any | null>(null);
  const [durationFilter, setDurationFilter] = useState<any | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Get current filters
  const getCurrentFilters = () => {
    const filters = {
      sort: bestMatchFilter?.id || 'best',
      type: typeFilter?.id || 'all',
      duration: durationFilter?.id || null
    };
    
    // Remove null/undefined values
    Object.keys(filters).forEach(key => {
      if (filters[key] === null || filters[key] === undefined) {
        delete filters[key];
      }
    });
    
    return filters;
  };

  // Load more related courses
  const loadMoreRelatedCourses = async () => {
    if (isLoadingMore || !relatedCoursesHasMore || !courseId) return;
    
    setIsLoadingMore(true);
    try {
      await GetRelatedCourses(courseId, getCurrentFilters(), relatedCoursesPage + 1, true);
    } finally {
      setIsLoadingMore(false);
    }
  };

  // Infinite scroll for related courses
  useInfiniteScroll({
    hasMore: relatedCoursesHasMore,
    isLoading: isLoadingMore || relatedCourseStatus === "pending",
    onLoadMore: loadMoreRelatedCourses,
  });

  // Load related courses when component mounts or filters change
  useEffect(() => {
    if (courseId) {
      GetRelatedCourses(courseId, getCurrentFilters(), 1, false);
    }
  }, [courseId, bestMatchFilter, typeFilter, durationFilter]);

  const bestMatchOptions = [
    { id: "best", label: "Best match" },
    { id: "newest", label: "Newest" },
    { id: "oldest", label: "Oldest" },
    { id: "most_viewed", label: "Most viewed" },
    { id: "least_viewed", label: "Least viewed" },
  ];

  const typeOptions = [
    { id: "PUBLIC", label: "Public" },
    { id: "PRIVATE", label: "Private" },
    { id: "AI", label: "AI" },
  ];

  const durationOptions = [
    { id: "le10", label: "≤ 10 min" },
    { id: "10to30", label: "10–30 min" },
    { id: "gt30", label: "30+ min" },
  ];

  console.log("RecentCourses - paramCourseId:", paramCourseId);
  console.log("RecentCourses - queryCourseId:", queryCourseId);
  console.log("RecentCourses - final courseId:", courseId);
  console.log("relatedCourses:", relatedCourses);
  const visibleCourses = relatedCourses?.filter(course => user?.role_code === "ADMIN" || !course?.isArchive );
  return (
    <>
      <div className={Styles.RecentTabCoursesMainWrapper}>
        <div className={Styles.RelatedCourseMainHeading}>Related Courses</div>
        <div >
          <div className={Styles.DropDrownWrapper}>
            <RelatedCourseDropdown
              items={bestMatchOptions}
              value={bestMatchFilter}
              onChange={setBestMatchFilter}
              placeholder="Best Match"
              showAllOption
            />
            <RelatedCourseDropdown
              items={typeOptions}
              value={typeFilter}
              onChange={setTypeFilter}
              placeholder="Type"
              showAllOption
            />
            <RelatedCourseDropdown
              items={durationOptions}
              value={durationFilter}
              onChange={setDurationFilter}
              placeholder="Duration"
              showAllOption
            />
          </div>
          <div className={Styles.RecentCoursesListMainWrapper}>
            {relatedCourseStatus === 'pending' && visibleCourses.length === 0 ? (
              <div className="text-center f18">Loading related courses...</div>
            ) : (
              <>
                {visibleCourses?.length ? visibleCourses?.map((ele: any, idx: number) => {
                  return (
                    <Row className="align-items-center my-3 cursor-pointer" key={idx} onClick={() => navigate(ele?.type === "AI" ? `/interactive-learning-ai?id=${ele._id}` : `/learning-course/${ele._id}`)}>
                      <Col className={GlobalStyles.relatedCourses}>
                        {ele?.type === "AI" ?
                          <AlgebraThumbnail
                            isSmall={true}
                            heading={ele?.title?.split(" ")[0]}
                            subheading1={(() => {
                              const parts = ele?.title?.split(" ") || [];
                              const selected = parts?.slice(1, 3)?.join(" ");
                              return parts?.length > 3 ? selected + " ..." : selected;
                            })()}
                            equation={ele?.thumbnailEquation || "∫ x²dx = x³/3 + C"}
                            thumbnail={ThemeSettings?.ai_detail?.course_placeholder ? ThemeSettings?.ai_detail?.course_placeholder : CourseThumbnail}
                            style={{
                              "--thumb-w": "100%",
                            }}
                          />
                          :
                          <div className={Styles.recentVideoTxt}>
                            <VideoBox
                              source={ele?.videoUrl || exp1}
                              poster={ele?.thumbnail || CourseThumbnail}
                            />
                          </div>
                        }
                      </Col>
                      <Col>
                        <div className={Styles.CourseDetailMainWrapper}>
                          <div>
                            <div className={Styles.CourseHeading}>Course</div>
                            <div className={Styles.CourseName}>{ele.title}</div>
                          </div>
                          <div>
                            <div className={Styles.CourseViews}>{ele?.totalViewsCount || 0} viewers. {dateFormat(ele.createdAt)}</div>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  );
                }) : <div className="text-center f18">
                  {courseId ? "No Related Courses Found..." : "No Courses Available..."}
                </div>}
                
                {/* Loading spinner when loading more items */}
                {isLoadingMore && (
                  <div className="text-center py-3">
                    <div className="spinner-border text-primary" role="status" style={{ width: '1.5rem', height: '1.5rem' }}>
                      <span className="visually-hidden">Loading more...</span>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default RecentCourses;