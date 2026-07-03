import { useEffect, useState, useRef } from "react";
import Heading from "../../components/common/Heading";
import { Col, Row } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { useCourse } from "../../hooks/form/useCourse";
import { useDispatch, useSelector } from "react-redux";
import Button from "../../components/common/Button";
import SelectWithSearch from "src/components/common/SelectWithSearch";
import { getInstructorsAction } from "src/store/apps/global";
import { AppDispatch } from "src/store";
import { uploadToS3 } from "src/utils/s3";
import { useLearningCategory } from "src/hooks/form/useLearningCategory";
import SearchAndSelectUserInput from "src/components/SearchAndSelectUserInput";
import RenderAvatar from "src/components/common/RenderAvatar";
import { HiMiniXMark } from "react-icons/hi2";
import TextArea from "src/components/common/TextArea";
import SelectOne from "src/components/common/Form/SelectOne";
import Tab from "react-bootstrap/Tab";
import Nav from "react-bootstrap/Nav";
import { HiOutlineUser } from "react-icons/hi";
import { CiImageOn, CiVideoOn } from "react-icons/ci";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, } from 'swiper/modules';
import Input from "src/components/common/Input";
import { CourseVideoPreview } from "src/components/CourseVideoPreview";
import { RxCross2 } from "react-icons/rx";
import { useParams } from "react-router";
import { useAuth } from "src/hooks/useAuth";
import EditCourseLoader from "src/components/SkeltonLoaders/EditCourseLoader";
import { toast } from "react-toastify";
import { useBusiness } from "src/hooks/form/useBusiness";
import { useDepartment } from "src/hooks/form/useDepartment";
import { useRole } from "src/hooks/form/useRoles";
import { isSuccessResponse } from "src/constants/apiResponses";

function EditCourseForm() {
  const { id } = useParams()
  const dispatch = useDispatch<AppDispatch>();
  const fileRefs = useRef<Array<HTMLInputElement | null>>([]);

  const { getLearningCategory, addLearningCategory, store: { learningcategories } } = useLearningCategory();
  const { CreateCourse ,getSingleCourse} = useCourse(id);

  // const { instructors } = useSelector((state: any) => state.global);
  const { getBusinessUsers, store: { users: allUsers } } = useBusiness(null)
  const { getDepartments, store: { departments: allDepartments } } = useDepartment(null)
  const { getRoles, store: { roles: allRoles } } = useRole(null)
  const { ThemeSettings } = useAuth()
  const [SubmitLoading, setSubmitLoading] = useState(false)
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);
  const [getCoureseLoading, setGetCoureseLoading] = useState(false)
  const [selectedInviteUsers, setSelectedInviteUsers] = useState([]);
  const [selectedInviteDepartments, setSelectedInviteDepartments] = useState([]);
  const [selectedInviteRoles, setSelectedInviteRoles] = useState([]);
  const [courseThumbnail, setCourseThumbnail] = useState({})
  const [CourseData, setCourseData] = useState({
    numberOfLessons: null,
    title: "",
    description: "",
    learningCategoryId: "",
  })
  const [LessonData, setLessonData] = useState([{
    index: null,
    title: "",
    description: "",
    file: null,
    videoUrl: null
  }])
  const [errors, setErrors] = useState({
    title: "",
    description: "",
    learningCategoryId: "",
    numberOfLessons: "",
    courseThumbnail: "",
    assignees: "",
    lessons: []
  });



  const getVideoDuration = (file: File): Promise<number> => {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const video = document.createElement("video");

      video.preload = "metadata";
      video.src = url;

      video.onloadedmetadata = () => {
        URL.revokeObjectURL(url);
        resolve(video.duration / 60);
      };

      video.onerror = (e) => {
        reject("Error loading video");
      };
    });
  };

  const validateForm = () => {
    const newErrors: any = {
      title: "",
      description: "",
      learningCategoryId: "",
      numberOfLessons: "",
      courseThumbnail: "",
      assignees: "",
      lessons: []
    };
    let isValid = true;
    if (!CourseData.title.trim()) {
      newErrors.title = "Title is required";
      isValid = false;
    }
    if (!CourseData.description.trim()) {
      newErrors.description = "Description is required";
      isValid = false;
    }else if (CourseData.description.trim().length < 5) {
      newErrors.description = "Description must be at least 5 characters";
      isValid = false;
    }
    if (!CourseData.learningCategoryId) {
      newErrors.learningCategoryId = "Category is required";
      isValid = false;
    }
    if (selectedInviteUsers.length === 0 && selectedInviteDepartments.length === 0 && selectedInviteRoles.length === 0) {
      newErrors.assignees = "Please assign the course to at least one user, department, or role";
      isValid = false;
    }
    if (!CourseData.numberOfLessons || CourseData.numberOfLessons <= 0) {
      newErrors.numberOfLessons = "Number of lessons must be at least 1";
      isValid = false;
    }
    if (!courseThumbnail) {
      newErrors.courseThumbnail = "Course thumbnail is required";
      isValid = false;
    }
    if (CourseData.numberOfLessons > 0) {
      const lessonErrors = LessonData.map((lesson, index) => {
        const lessonError: any = {};
        if (!lesson.title?.trim()) {
          lessonError.title = `Lesson ${index + 1} title is required`;
          isValid = false;
        }
        if (!lesson.description?.trim()) {
          lessonError.description = `Lesson ${index + 1} description is required`;
          isValid = false;
        }
        if (!lesson.file && !lesson.videoUrl) {
          lessonError.file = `Lesson ${index + 1} video is required`;
          isValid = false;
        }
        return lessonError;
      });
      newErrors.lessons = lessonErrors;
    }
    setErrors(newErrors);
    return isValid;
  };

  const HandleClick = async (e) => {
    e.preventDefault()
        if (!validateForm()) {
          const firstError = Object.keys(errors).find(key => {
            if (key === 'lessons') {
              return errors.lessons.some(lesson => Object.keys(lesson).length > 0);
            }
            return errors[key];
          });
    
          if (firstError) {
            toast.error("Please fill in all required fields");
          }
          return;
        }
    const attchmentsUrl = [];
    try {
      setSubmitLoading(true)
      let thumbnailUrl = courseThumbnail;
      if (courseThumbnail instanceof File) {
        const { data: { source } } = await uploadToS3(courseThumbnail);
        thumbnailUrl = source;
      }
      let userIds: string[] = selectedInviteUsers.map((user: any) => user._id)
      let departmentIds: string[] = selectedInviteDepartments.map((department: any) => department._id)
      let roleIds: string[] = selectedInviteRoles.map((role: any) => role._id)
      const updatedLessons = [...LessonData];

      for (let i = 0; i < updatedLessons.length; i++) {
        const file = updatedLessons[i]?.file;
        if (file) {
          const {
            data: { source: fileUrl },
          } = await uploadToS3(file);
          const { file: _, ...rest } = updatedLessons[i];
          //  @ts-ignore
          updatedLessons[i] = {
            ...rest,
            videoUrl: fileUrl,
          };
        }
      }

      const payload = {
        ...CourseData,
        thumbnail: thumbnailUrl,
        type: "PRIVATE",
        attachments: attchmentsUrl,
        assigneeUserIds: userIds,
        assigneeDepartmentIds: departmentIds,
        assigneeRoleIds: roleIds,
        lessons: updatedLessons,
      }

      console.log(payload, "payload")
      await CreateCourse(payload)
      setSubmitLoading(false);
    } catch (error) {
      console.log(error.message, "error");
      setSubmitLoading(false);
    }

  }

  const handleCourseThumbmail = (e) => {
    const file = e.target.files[0]
    setCourseThumbnail(file)
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "numberOfLessons") {
      if (value === "") {
        setCourseData((prev) => ({ ...prev, numberOfLessons: "" }));
        setErrors((prev) => ({
          ...prev,
          numberOfLessons: "Number of lessons is required",
        }));
        return;
      }

      const num = Number(value);

      // Invalid / less than 1
      if (Number.isNaN(num) || num < 1) {
        setCourseData((prev) => ({ ...prev, numberOfLessons: num }));
        setErrors((prev) => ({
          ...prev,
          numberOfLessons: "Number of lessons must be at least 1",
        }));
        return;
      }

      // Valid value (>= 1)
      setCourseData((prev) => ({ ...prev, numberOfLessons: num }));
      setErrors((prev) => ({ ...prev, numberOfLessons: "" }));
      return;
    }

    // Default for other fields
    setCourseData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleLessonChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
    const { name, value } = e.target;
    setLessonData((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [name]: value, index };
      return next;
    });
    setErrors((prev: any) => {
      if (!prev.lessons?.[index]?.[name]) return prev;
      const nextErrors = { ...prev };
      nextErrors.lessons = [...prev.lessons];
      nextErrors.lessons[index] = {
        ...nextErrors.lessons[index],
        [name]: "",
      };
      return nextErrors;
    });
  };

  const handleBlur = (e) => {
    if (e.target.name === "numberOfLessons") {
      const value = e.target.value;
      if (value === "" || Number(value) < 1) {
        setCourseData((prev) => ({ ...prev, numberOfLessons: 1 }));
        setErrors((prev) => ({ ...prev, numberOfLessons: "" }));
      }
    }
  };

  const handleLessonFile = async (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const file = e.target.files?.[0] ?? null;
    const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
    const durationMinutes = await getVideoDuration(file);

    setLessonData((prev: any[]) => {
      const next = [...prev];
      next[index] = {
        ...next[index],
        file,
        sizeInMbs: sizeMB,
        durationInMins: durationMinutes.toFixed(2),
        index
      };
      return next;
    });
    setErrors((prev: any) => {
    if (!prev.lessons?.[index]?.file) return prev;
    const nextErrors = { ...prev };
    nextErrors.lessons = [...prev.lessons];
    nextErrors.lessons[index] = {
      ...nextErrors.lessons[index],
      file: "",
    };
    return nextErrors;
    });
  };

  const clearLessonFile = (index: number) => {
    setLessonData((prev: any[]) => {
      const next = [...prev];
      next[index] = { ...next[index], file: null, videoUrl: null };
      return next;
    });
    const el = fileRefs.current[index];
    if (el) el.value = "";
  };

  const handleCreateCategory = async (categoryName: string) => {
    const trimmedCategoryName = categoryName.trim();

    if (!trimmedCategoryName) return;

    try {
      setIsCreatingCategory(true);
      const { payload }: any = await addLearningCategory({ name: trimmedCategoryName });

      if (!isSuccessResponse(payload)) return;

      const createdCategory = payload?.data?.entity?.[0] || payload?.data?.entity || payload?.data?.result || payload?.data;

      if (createdCategory?._id) {
        setCourseData((prev) => ({ ...prev, learningCategoryId: createdCategory._id }));
        setErrors((prev) => ({ ...prev, learningCategoryId: "" }));
      } else {
        await getLearningCategory();
      }
    } catch (error: any) {
      console.log(error?.message || error, "create category error");
    } finally {
      setIsCreatingCategory(false);
    }
  };

  useEffect(() => {
    const n = Number(CourseData?.numberOfLessons);
    if (!n || n < 1) return;
    setLessonData((prev) => {
      const updated = [...prev];
      if (n > updated.length) {
        for (let i = updated.length; i < n; i++) {
          updated.push({
            index: i,
            title: "",
            description: "",
            file: null,
            videoUrl: null,
          });
        }
      } else if (n < updated.length) {
        updated.splice(n);
      }
      return updated;
    });
  }, [CourseData?.numberOfLessons]);

  useEffect(() => {
    try{
      setGetCoureseLoading(true);
      getBusinessUsers({ page: 1, limit: 1000, query: '' });
      getDepartments();
      getRoles();
      getLearningCategory();
    }catch(error){
      setGetCoureseLoading(false);
      console.log(error, "error")
    }
  }, []);

  useEffect(() => {
    if (!id) return;
    
    if (!allUsers?.length || !allDepartments?.length || !allRoles?.length) {
      console.log("Waiting for data to load...");
      return;
    }
  const loadCourse = async () => {
    try {
      const data = await getSingleCourse(id);
      if (!data) return;
      setCourseData({
        title: data?.title,
        description: data?.description,
        learningCategoryId: data?.learningCategoryId,
        numberOfLessons: data?.lessons?.length || 1
      });
      setCourseThumbnail(data?.thumbnail || null);
      setLessonData(
        data?.lessons?.map((l, i) => ({
          index: i,
          title: l?.title,
          description: l?.description,
          file: null,
          videoUrl: l?.videoUrl
        }))
      );

      if (data?.assigneeUserIds?.length) {
        const filteredUsers = allUsers.filter(user => data?.assigneeUserIds.includes(user._id) );
        setSelectedInviteUsers(filteredUsers);
      }
      
      if (data?.assigneeDepartmentIds?.length) {
        const filteredDepts = allDepartments.filter(dept => data?.assigneeDepartmentIds.includes(dept._id) );
        setSelectedInviteDepartments(filteredDepts);
      }
      
      if (data?.assigneeRoleIds?.length) {
        const filteredRoles = allRoles.filter(role => data?.assigneeRoleIds.includes(role._id) );
        setSelectedInviteRoles(filteredRoles);
      } 
    } catch (error) {
      console.error("Failed to load course", error);
    } finally {
      setGetCoureseLoading(false);
    }
    };
    loadCourse();
  }, [id, allUsers, allDepartments, allRoles]);

  return (
    <>
      <div className={Styles.CreateCourseMainWrapper}>
        <Heading label="Edit New Courses" variant="heading1" />
        {getCoureseLoading ? <EditCourseLoader  /> :
        <form onSubmit={HandleClick}>
          <Row>
            <Col md={8}>
              <div className="my-3">
                <Input label="Title of the Module" value={CourseData?.title} name="title" placeholder={"Module Title"} onChange={handleChange} />
                {errors.title && <p className="c-red f14 mt-1">{errors.title}</p>}
              </div>
              <div className={Styles.selectBox}>
                <label className="f24 c-primary">Category</label>
                <SelectOne
                  variant="bottomOutline"
                  value={ learningcategories?.find( (cat: any) => cat._id === CourseData.learningCategoryId ) || null }
                  options={learningcategories}
                  onChange={(el) => {
                    setCourseData({ ...CourseData, learningCategoryId: el._id });
                    setErrors((prev) => ({ ...prev, learningCategoryId: "" }));
                  }}
                  addable={true}
                  onCreateOption={handleCreateCategory}
                  createOptionLabel={(inputValue) => `Create new category "${inputValue}"`}
                  isCreatingOption={isCreatingCategory}
                  name="learningCategoryId"
                  placeholder="Category"
                  noOptionMessage="Category does not exists"
                />
                {errors.learningCategoryId && <p className="c-red f14 mt-1">{errors.learningCategoryId}</p>}
              </div>
              {/* <div className={Styles.AssignCourse}>
                <SelectWithSearch
                  placeholder="Search People"
                  label="Instructor"
                  options={instructors}
                  name="instructorId"
                  searchKey="firstName"
                  state={CourseData}
                  onSelect={setCourseData} />
              </div> */}
              <div className={Styles.AssignCourse}>
                <label htmlFor="video_title" className="f20"> Assign Course </label>
                <SearchAndSelectUserInput
                  searchField={`firstName,lastName`}
                  resultArray={selectedInviteUsers}
                  resultDepartmentArray={selectedInviteDepartments}
                  resultRolesArray={selectedInviteRoles}
                  setResultArray={(users) => {
                    setSelectedInviteUsers(users);
                    if (users.length || selectedInviteDepartments.length || selectedInviteRoles.length) {
                      setErrors((prev) => ({ ...prev, assignees: "" }));
                    }
                  }}
                  setResultDepartmentArray={(depts) => {
                    setSelectedInviteDepartments(depts);
                    if (depts.length || selectedInviteUsers.length || selectedInviteRoles.length) {
                      setErrors((prev) => ({ ...prev, assignees: "" }));
                    }
                  }}
                  setResultRoleArray={(roles) => {
                    setSelectedInviteRoles(roles);
                    if (roles.length || selectedInviteUsers.length || selectedInviteDepartments.length) {
                      setErrors((prev) => ({ ...prev, assignees: "" }));
                    }
                  }}
                  endPoint="/user/user-profile/search"
                  placeholder="Search People, departments, roles, etc."
                  varaint="round"
                  layoutType="normal"
                  customClass="userSearchInputCustomClass"
                  icon={true}
                  isDepartment={true}
                  isRole={true}
                />
                {errors.assignees && ( <p className="c-red f14 mt-1">{errors.assignees}</p> )}
                <div className={Styles.SelectedUserContainer}>
                  {selectedInviteUsers.map((user, index) => (
                    <div key={user._id} className={`${Styles.SelectedUserBox} d-flex`}>
                      <div className="d-flex align-items-center gap-2">
                        <RenderAvatar image={user.profilePicUrl} name={`${user.firstName} ${user.lastName}`} varaint="round" size="xx-small" />
                        <p className="f20 graphik-reg"> {user.firstName} {user.lastName} </p> </div>
                      <span className="cursor-pointer onhover-c-primary" onClick={() => setSelectedInviteUsers( selectedInviteUsers.filter((_, i) => i !== index) ) } > <HiMiniXMark /> </span>
                    </div>
                  ))}
                  {selectedInviteDepartments.map((department, index) => (
                    <div key={department._id} className={`${Styles.SelectedUserBox} d-flex`}>
                      <div className="d-flex align-items-center gap-2">
                        <RenderAvatar name={department.title} varaint="round" size="xx-small" />
                        <p className="f20 graphik-reg">{department.title}</p>
                      </div>
                      <span className="cursor-pointer onhover-c-primary" onClick={() => setSelectedInviteDepartments( selectedInviteDepartments.filter((_, i) => i !== index) ) } > <HiMiniXMark /> </span>
                    </div>
                  ))}
                  {selectedInviteRoles.map((role, index) => (
                    <div key={role._id} className={`${Styles.SelectedUserBox} d-flex`}>
                      <div className="d-flex align-items-center gap-2">
                        <RenderAvatar name={role.name} varaint="round" size="xx-small" />
                        <p className="f20 graphik-reg">{role.name}</p>
                      </div>
                      <span className="cursor-pointer onhover-c-primary" onClick={() => setSelectedInviteRoles( selectedInviteRoles.filter((_, i) => i !== index) ) } > <HiMiniXMark /> </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="my-3">
                <Input
                  label="Number of Lessons"
                  type="number"
                  value={CourseData?.numberOfLessons}
                  name="numberOfLessons"
                  placeholder={"Number of Lessons"}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                 {errors.numberOfLessons && (
                    <p className="c-red f14 mt-1">
                      {errors.numberOfLessons}
                    </p>
                  )}
              </div>
              <div className={Styles.CourseDetail}>
                <TextArea labelfontSize="f20" value={CourseData?.description} name="description" label="Course Description" variant='borderBottom' placeholder={`Write a description for your module that outlines what ${ThemeSettings?.ai_detail?.name === "Booker" ? "students" : "employees"} will learn. This will also guide ${ThemeSettings?.ai_detail?.name === "Booker" ? "Booker" : "Robi"} on the key topics to cover in the module.`} onChange={handleChange} />
                {errors.description && <p className="c-red f14 mt-1" >{errors.description}</p>}
              </div>
              <div>
                <Heading label="Course Thumbnail" variant="heading3" customClasses="c-primary" />
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/jpg"
                  id="avatar"
                  name="course-btn"
                  className={Styles.CoureThumbnailInput}
                  onChange={(e) => handleCourseThumbmail(e)}
                />
                <label className={Styles.CoureThumbnailMainWrapper} htmlFor="avatar">
                  {/* @ts-ignore */}
                  {courseThumbnail ?
                    <div className={Styles.CoureThumbnail}>
                      {/* @ts-ignore */}
                      <img fetchPriority="high" decoding="async" src={courseThumbnail instanceof File ? URL.createObjectURL(courseThumbnail) : courseThumbnail} alt="Upload Course Thumbnail" />
                    </div>
                    :
                    <>
                      <span><CiImageOn /></span>
                      <span className="f20">Upload Course Thumbnail</span>
                    </>
                  }
                </label>
                {errors.courseThumbnail && <p className="c-red f14 mt-1">{errors.courseThumbnail}</p>}
              </div>
            </Col>
            <Col md={4}>
              <Tab.Container id="left-tabs-example" defaultActiveKey="lession" >
                <div className="d-flex justify-content-between">
                  <div className={Styles.tabContentWrapper}>
                    <div className={`generateLessonSlider`}>
                      <Swiper navigation modules={[Pagination, Navigation]}>
                        {(!CourseData?.numberOfLessons || CourseData?.numberOfLessons < 1) && (
                          <div className="f18 c-red p-4">Number of lessons is required!</div>
                        )}
                        {Array.from({ length: CourseData?.numberOfLessons || 0 }).map((_, index) => {
                          const inputId = `lesson-file-${index}`;

                          return (
                            <SwiperSlide key={index}>
                              <div className={`${Styles.CourseName} mt-2`}>
                                Lesson {index + 1} of {CourseData?.numberOfLessons}
                              </div>

                              <div className="my-3">
                                <Input
                                  label="Title of the Lesson"
                                  value={LessonData[index]?.title || ""}
                                  name="title"
                                  placeholder="Lesson Title"
                                  onChange={(e: any) => handleLessonChange(e, index)}
                                />
                                {errors?.lessons?.[index]?.title && ( <p className="c-red f14 mt-1"> {errors?.lessons[index]?.title} </p> )}
                              </div>

                              <div className={Styles.CourseDetail}>
                                <TextArea
                                  onChange={(e: any) => handleLessonChange(e, index)}
                                  value={LessonData[index]?.description || ""}
                                  labelfontSize="f20"
                                  name="description"
                                  label="Lesson Description"
                                  variant="borderBottom"
                                  placeholder="What will the instructor cover in this lesson?"
                                />
                                {errors?.lessons?.[index]?.description && ( <p className="c-red f14 mt-1"> {errors?.lessons[index]?.description} </p> )}
                              </div>
                              <div>
                                <Heading label="Upload" variant="heading3" className="c-primary" />
                                <input
                                  type="file"
                                  id={inputId}
                                  name={`lesson-file-${index}`}
                                  className={Styles.CreateButton}
                                  accept="video/*"
                                  onChange={(e: any) => handleLessonFile(e, index)}
                                  ref={(el) => (fileRefs.current[index] = el)}   // <-- IMPORTANT
                                />
                               {LessonData[index]?.file || LessonData[index]?.videoUrl ? (
                                  <div className={Styles.CousePreviewMainWrapper}>
                                    <div onClick={() => clearLessonFile(index)} className={Styles.clearBtn}>
                                      <RxCross2 />
                                    </div>
                                    {LessonData[index]?.file && (
                                    <CourseVideoPreview file={LessonData[index].file} />
                                    )}
                                    {!LessonData[index]?.file && LessonData[index]?.videoUrl && (
                                      <video
                                        key={LessonData[index]?.videoUrl}
                                        src={LessonData[index]?.videoUrl}
                                        controls
                                      />
                                    )}
                                  </div>
                                ) : (
                                  <label className={Styles.lable} htmlFor={inputId}>
                                    <span><CiVideoOn /></span>
                                    <span className="f20">Upload Video</span>
                                  </label>
                                )}
                              </div>
                              {errors.lessons?.[index]?.file && ( <p className="c-red f14 mt-1"> {errors.lessons[index].file} </p> )}
                            </SwiperSlide>
                          );
                        })}
                      </Swiper>

                    </div>

                    <div className={Styles.SubmitButton}>
                      <Button type="submit" label="Edit Module" isLoading={SubmitLoading} disable={SubmitLoading} />
                    </div>
                  </div>

                  <div className={Styles.tabBtns}>
                    <Nav variant="pills" className="flex-column">
                      <Nav.Item>
                        <Nav.Link eventKey="lession">
                          <HiOutlineUser /> <span>Lession</span>
                        </Nav.Link>
                      </Nav.Item>
                    </Nav>
                  </div>
                </div>
              </Tab.Container>
            </Col>
          </Row>
        </form>
      }    
      </div >
    </>
  );
}

export default EditCourseForm;
