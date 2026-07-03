import { useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import { Row, Col } from "react-bootstrap";
import { HiOutlineUser } from "react-icons/hi";
import Tab from "react-bootstrap/Tab";
import Nav from "react-bootstrap/Nav";
import Button from 'src/components/common/Button'
import { toast } from "react-toastify";
import Heading from "src/components/common/Heading";
import { IoMdResize } from "react-icons/io";
import RenderAvatar from "src/components/common/RenderAvatar";
import { HiMiniXMark, HiOutlineTv } from "react-icons/hi2";
import { MdNavigateBefore, MdNavigateNext } from "react-icons/md";
import requests from "../../Services/http.service";
import { ServerlessSharedLearningAi } from "src/Services/httpServerless.service";
import CloneVoiceModal from "src/components/Modals/CloneVoiceModal";
import SearchAndSelectUserInput from "src/components/SearchAndSelectUserInput";
import CoursePreviewModal from "src/components/Modals/CoursePreviewModal";
import InputField from "src/components/common/Form/InputField";
import TextArea from "src/components/common/TextArea";
import SelectOne from "src/components/common/Form/SelectOne";
import axios from "axios";
import { getVapiPrivateKey } from "src/config/env";
import AiLearningAvatarLoader from "src/components/SkeltonLoaders/AiLearningAvatarLoader";
import { useAuth } from "src/hooks/useAuth";
import Loading from "src/components/Loading";
import { useCourse } from "src/hooks/form/useCourse";
import { useLearningAI } from "src/hooks/form/useLearningAI";
import instance from "src/Services/httpRobi.service";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from 'swiper/modules';
import Input from "src/components/common/Input";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

function CreateAiVideoHeygen() {
  const { ThemeSettings } = useAuth();
  const { CreateCourse, form: { control, handleSubmit } } = useCourse(null);

  const [AvatarList, setAvatarList] = useState([])
  const [SelectedAvatar, setSelectedAvatar] = useState({
    normal_preview: null,
    pose_id: null
  })
  const { store: { lessons }, generateLessons, CreateLessonsHook } = useLearningAI(null);
  const [SelectedAvatarVoice, setSelectedAvatarVoice] = useState(null);
  const [avatarVoice, setAvatarVoice] = useState([]);
  const [showCloneVoiceModal, setShowCloneVoiceModal] = useState(false);
  const [showCouresPreviewModal, setShowCouresPreviewModal] = useState(false);
  const [uploadedAssets, setUploadedAssets] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false)
  const [generateLoading, setGenerateLoading] = useState(false)
  const [selectedInviteUsers, setSelectedInviteUsers] = useState([]);
  const [selectedInviteDepartments, setSelectedInviteDepartments] = useState([]);
  const [selectedInviteRoles, setSelectedInviteRoles] = useState([]);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [generatedLessons, setGeneratedLessons] = useState([]);
  const [activeTab, setActiveTab] = useState("avatar");
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [errors, setErrors] = useState({
    title: "",
    description: "",
    prompt: "",
    voice: "",
    avatar: "",
    assignees: ""
  });

  const [CourseData, setCourseData] = useState({
    title: "",
    description: "",
    prompt: ""
  })

  const uploadKnowledgeBaseHandler = async (file: any) => {
    const form = new FormData();
    form.append("file", uploadedAssets);
    try {
      const responseUrl = await axios.post('https://api.vapi.ai/file', form, {
        headers: {
          Authorization: `Bearer ${getVapiPrivateKey()}`,
          'Content-Type': 'multipart/form-data'
        }
      })
      if (responseUrl.status == 201) {
        return responseUrl.data
      } else {
        return null
      }
    } catch (error) {
      console.error(error)
      return null
    }
  }

  const validateForm = () => {
    const newErrors: any = {
      title: "",
      description: "",
      prompt: "",
      voice: "",
      avatar: "",
      assignees: ""
    };

    let isValid = true;

    // Validate title - use CourseData state instead of form data
    if (!CourseData.title || !CourseData.title.trim()) {
      newErrors.title = "Title is required";
      isValid = false;
    }

    // Validate description - use CourseData state instead of form data
    if (!CourseData.description || !CourseData.description.trim()) {
      newErrors.description = "Course description is required";
      isValid = false;
    }

    // Validate prompt - use CourseData state instead of form data
    if (!CourseData.prompt || !CourseData.prompt.trim()) {
      newErrors.prompt = "Prompt is required";
      isValid = false;
    }

    // Validate avatar selection
    if (!SelectedAvatar?.pose_id) {
      newErrors.avatar = "Please select an avatar";
      isValid = false;
    }

    // Validate assignees (at least one user, department, or role)
    if (selectedInviteUsers.length === 0 && selectedInviteDepartments.length === 0 && selectedInviteRoles.length === 0) {
      newErrors.assignees = "Please assign the course to at least one user, department, or role";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleGenerateLessons = async () => {
    // Validate required fields before generating lessons
    if (!CourseData.title.trim()) {
      toast.error("Title is required");
      return;
    }
    if (!CourseData.description.trim()) {
      toast.error("Course description is required");
      return;
    }
    if (!CourseData.prompt.trim()) {
      toast.error("Prompt is required");
      return;
    }

    setGenerateLoading(true);
    try {
      const response = await ServerlessSharedLearningAi.post(`/learning-ai/generate-lessons-knowledgebase`, {
        moduleTitle: CourseData?.title,
        courseDescription: CourseData?.description,
        prompt: CourseData?.prompt
      });

      if (response?.data?.data?.length === 0) {
        setGenerateLoading(false)
        toast.error("Something went wrong in generating lessons. Please try again.");
        return
      }

      setGeneratedLessons(response?.data?.data);
      setCurrentLessonIndex(0);
      toast.success(`${response?.data?.data?.length} lessons generated successfully!`);
      setActiveTab("lessons");
      setGenerateLoading(false);
    } catch (e) {
      setGenerateLoading(false)
      toast.error("Failed to generate lessons. Please try again.");
    }
  };

  const handleRegenerateLessons = async () => {
    if (window.confirm("Are you sure you want to regenerate lessons? This will replace the current lessons.")) {
      setGeneratedLessons([]);
      setCurrentLessonIndex(0);
      await handleGenerateLessons();
    }
  };

  const onSubmit = async (data: any) => {
    // Validate form before submission using CourseData state
    if (!validateForm()) {
      return;
    }

    // Check if lessons are generated
    if (generatedLessons.length === 0) {
      toast.error("Please generate lessons before creating the course");
      return;
    }

    let userIds: string[] = selectedInviteUsers.map((user: any) => user._id)
    let departmentIds: string[] = selectedInviteDepartments.map((department: any) => department._id)
    let roleIds: string[] = selectedInviteRoles.map((role: any) => role._id)

    // This knowledgebase functionality is hide temporary 

    if (!SelectedAvatar?.pose_id) {
      return toast.error("Please select Avatar before submit this course");
    }

    setSubmitLoading(true);

    // Use CourseData state for the body data instead of form data
    let bodyData = {
      title: CourseData.title,
      description: CourseData.description,
      prompt: CourseData.prompt,
      lessons: [...generatedLessons],
      assigneeUserIds: [...userIds],
      voiceId: SelectedAvatarVoice,
      language: 'EN',
      assigneeDepartmentIds: [...departmentIds],
      assigneeRoleIds: [...roleIds],

      avatarId: SelectedAvatar?.pose_id,
      type: "AI",
    }
    try {
      await CreateCourse(bodyData)
    } catch (error) {
      setSubmitLoading(false)
      toast.error("Failed to create course. Please try again.");
    }
  };

  const handleCourseChange = (e) => {
    setCourseData({ ...CourseData, [e.target.name]: e.target.value });
    // Clear error for the field being changed
    setErrors(prev => ({ ...prev, [e.target.name]: "" }));
  }

  const handleLessonChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
    const { name, value } = e.target;
    setGeneratedLessons((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [name]: value };
      return next;
    });
  };

  const handlePreviousLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
    }
  };

  const handleNextLesson = () => {
    if (currentLessonIndex < generatedLessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
    }
  };

  const HandleSelectAvatar = (avatar) => {
    setSelectedAvatar(avatar);
    // Clear avatar error when selected
    setErrors(prev => ({ ...prev, avatar: "" }));
  };

  async function fetchHeygenVoices() {
    try {
      const response = await requests.get("/heygen/fetchHeygenVoices");
      let voices = response?.data.data.map((item: any) => ({
        label: `NAME:${item.name} | GENDER:${item.gender} | LANGUAGE:${item.language}`,
        value: item.voice_id,
      }));
      setAvatarVoice(voices)
      return response?.data?.data;
    } catch (error) {
      console.log("error fetchHeygenVoices", error);
    }
  }

  async function fetchHeygenAvatar() {
    setAvatarLoading(true)
    try {
      if (ThemeSettings?.interactive_avatars?.length) {
        setAvatarList(ThemeSettings?.interactive_avatars)
        setAvatarLoading(false)
        setSelectedAvatar(ThemeSettings?.interactive_avatars[0])
        return ThemeSettings?.interactive_avatars;
      } else {
        const response = await requests.get("/heygen/fetchHeygenAvatars");
        setAvatarList(response?.data?.data)
        setAvatarLoading(false)
        setSelectedAvatar(response?.data?.data[0])
        return response?.data?.data;
      }
    } catch (error) {
      setAvatarLoading(false)
      console.log("error fetchHeygenAvatar", error);
    }
  }

  useEffect(() => {
    fetchHeygenVoices();
    fetchHeygenAvatar();
  }, [])

  return (
    <>
      <Loading
        loaded={true}
        loaderContainerClass="loaderContainerStyle"
        loaderWrapperClass=""
      >
        <div className={`${Styles.CreateAiCourseMainWrapper} CreateAiCourseMainWrapperStyle`}>
          <Heading label="Create New Module" variant="heading1" />
          <form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col lg={8}>
                <div className={Styles.CourseTitle}>
                  <Input
                    label="Title of the Module"
                    value={CourseData?.title}
                    name="title"
                    placeholder="Module Title"
                    onChange={handleCourseChange}
                    disabled={generateLoading}
                  />
                  {errors.title && <div style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.title}</div>}
                </div>
                <div className={Styles.AssignCourse}>
                  <label htmlFor="video_title" className="f20">Assign Course</label>
                  <SearchAndSelectUserInput
                    searchField={`firstName,lastName`}
                    resultArray={selectedInviteUsers}
                    resultDepartmentArray={selectedInviteDepartments}
                    resultRolesArray={selectedInviteRoles}
                    setResultArray={(users) => {
                      setSelectedInviteUsers(users);
                      if (users.length > 0 || selectedInviteDepartments.length > 0 || selectedInviteRoles.length > 0) {
                        setErrors(prev => ({ ...prev, assignees: "" }));
                      }
                    }}
                    setResultDepartmentArray={(depts) => {
                      setSelectedInviteDepartments(depts);
                      if (depts.length > 0 || selectedInviteUsers.length > 0 || selectedInviteRoles.length > 0) {
                        setErrors(prev => ({ ...prev, assignees: "" }));
                      }
                    }}
                    setResultRoleArray={(roles) => {
                      setSelectedInviteRoles(roles);
                      if (roles.length > 0 || selectedInviteUsers.length > 0 || selectedInviteDepartments.length > 0) {
                        setErrors(prev => ({ ...prev, assignees: "" }));
                      }
                    }}
                    endPoint="/user/user-profile/search"
                    label=""
                    varaint={"round"}
                    placeholder="Search People, departments, roles, etc."
                    layoutType="normal"
                    customClass="userSearchInputCustomClass"
                    icon={true}
                    isDepartment={true}
                    isRole={true}
                  />
                  {errors.assignees && <div style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.assignees}</div>}
                  <div className={Styles.SelectedUserContainer}>
                    {selectedInviteUsers?.map((user, i) => {
                      return (
                        <>
                          <div key={user._id} className={`${Styles.SelectedUserBox} d-flex`}>
                            <div className="d-flex align-items-center gap-2">
                              <div className="p-1">
                                <RenderAvatar image={user?.profilePicUrl} name={`${user?.firstName} ${user?.lastName}`} varaint="round" size="xx-small" />
                              </div>
                              <p className="f20 graphik-reg"> {user?.firstName} {user?.lastName} </p>
                            </div>
                            <span className="cursor-pointer onhover-c-primary" onClick={() => setSelectedInviteUsers([...selectedInviteUsers.filter((item: any, index: any) => index !== i)])} > <HiMiniXMark /> </span>
                          </div >
                        </>
                      )
                    })}
                    {selectedInviteDepartments?.map((department, i) => {
                      return (
                        <>
                          <div key={department._id} className={`${Styles.SelectedUserBox} d-flex`}>
                            <div className="d-flex align-items-center gap-2">
                              <div className="p-1">
                                <RenderAvatar name={`${department?.title}`} varaint="round" size="xx-small" />
                              </div>
                              <p className="f20 graphik-reg"> {department?.title}  </p>
                            </div>
                            <span className="cursor-pointer onhover-c-primary" onClick={() => setSelectedInviteDepartments([...selectedInviteDepartments.filter((item: any, index: any) => index !== i)])} > <HiMiniXMark /> </span>
                          </div >
                        </>
                      )
                    })}
                    {selectedInviteRoles?.map((role, i) => {
                      return (
                        <>
                          <div key={role._id} className={`${Styles.SelectedUserBox} d-flex`}>
                            <div className="d-flex align-items-center gap-2">
                              <div className="p-1">
                                <RenderAvatar name={`${role?.name}`} varaint="round" size="xx-small" />
                              </div>
                              <p className="f20 graphik-reg"> {role?.name}</p>
                            </div>
                            <span className="cursor-pointer onhover-c-primary" onClick={() => setSelectedInviteRoles([...selectedInviteRoles.filter((item: any, index: any) => index !== i)])} > <HiMiniXMark /> </span>
                          </div >
                        </>                      )
                    })}
                  </div>
                </div>
                <div className={Styles.CourseDetail}>
                  <TextArea 
                    required={true} 
                    labelfontSize="f20" 
                    name="description" 
                    label="Course Details" 
                    variant='borderBottom' 
                    placeholder={`Write a description for your module that outlines what ${ThemeSettings?.ai_detail?.name === "Booker" ? "students" : "employees"} will learn. This will also guide ${ThemeSettings?.ai_detail?.name === "Booker" ? "Booker" : "Robi"} on the key topics to cover in the module.`}
                    value={CourseData?.description}
                    onChange={handleCourseChange}
                    disabled={generateLoading}
                  />
                  {errors.description && <div style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.description}</div>}
                </div>
                <div className={`d-flex justify-content-between w-100`} >
                  <div className={Styles.selectBox}>
                    <label className="f24 c-primary">Voice</label>
                    <SelectOne
                      variant="bottomOutline"
                      options={avatarVoice}
                      customClasses={Styles.voiceDiv}
                      onChange={(e) => {
                        setSelectedAvatarVoice(e?.value);
                        setErrors(prev => ({ ...prev, voice: "" }));
                      }}
                      placeholder="Select Voice"
                      noOptionMessage="Voice does not exists"
                    />
                    {errors.voice && <div style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.voice}</div>}
                  </div>
                </div>
                <div className={Styles.CoursePrompt}>
                  <TextArea 
                    required={true} 
                    labelfontSize="f20" 
                    name="prompt" 
                    placeholder="Describe what you want to focus on (e.g., 'Focus on quadratic equations and graphing functions with real-life examples')" 
                    label="Prompt" 
                    variant='borderBottom'
                    value={CourseData?.prompt}
                    onChange={handleCourseChange}
                    disabled={generateLoading}
                  />
                  {errors.prompt && <div style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.prompt}</div>}
                </div>
                {/* <div className={Styles.CourseKnowledgeBase}>
                  <label htmlFor="video_title">Knowledge Base</label>
                  <p className="f20 graphik-reg c-gray">Upload documents with information you want Robi to understand and teach in the course.</p>
                </div>
                <div className="mb-5">
                  <FileUploader
                    multiple={true}
                    customClass="simpleButton"
                    labelOftheButton="Upload File"
                    acceptExtension={"pdf/*"}
                    getUploadedFile={(e) => {
                      setUploadedAssets(e.target.files[0]);
                    }}
                  />
                  {uploadedAssets?.name ? (
                    <div className={`d-flex my-1 gap-2 align-items-center`}>
                      <FaFile className="f16 c-primary graphik-reg" />
                      <p className="f16 c-primary graphik-reg">{uploadedAssets.name}</p>
                      <RxCross1 onClick={() => { setUploadedAssets(null); }} className="cursor-pointer c-gray f16 graphik-reg" />
                    </div>
                  ) : null}
                </div> */}
              </Col>
              <Col lg={4}>
                <Tab.Container id="left-tabs-example" activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
                  <div className="d-flex justify-content-between">
                    <div className={Styles.tabContentWrapper}>
                      <div className={Styles.tabContent}>
                        <Tab.Content>
                          <Tab.Pane eventKey="avatar">
                            {avatarLoading ? <AiLearningAvatarLoader /> : (
                              <div className={`${Styles.avatarMain} ${"d-flex"}`}>
                                {AvatarList?.map((avatar: any) => {
                                  return (
                                    <div key={avatar?.pose_id} className={`${Styles.avatarImg} ${Styles.imgboxBordered}`}>
                                      <img
                                        loading="lazy"
                                        src={avatar?.normal_preview}
                                        alt={avatar?.pose_name}
                                        onClick={() => HandleSelectAvatar(avatar)}
                                      />
                                    </div>
                                  );
                                })
                                }
                              </div>
                            )}
                            {errors.avatar && <div style={{ color: 'red', fontSize: '14px', marginTop: '10px', textAlign: 'center' }}>{errors.avatar}</div>}
                          </Tab.Pane>
                          <Tab.Pane eventKey="lessons">
                            {generatedLessons.length === 0 ? (
                              <div className="f18 c-gray text-center">No lessons generated yet!</div>
                            ) : (
                              <div className={Styles.lessonContainer}>
                                <div className={Styles.lessonHeader}>
                                  <button
                                    type="button"
                                    className={Styles.navButton}
                                    onClick={handlePreviousLesson}
                                    disabled={currentLessonIndex === 0}
                                  >
                                    <MdNavigateBefore />
                                  </button>
                                  <button
                                    type="button"
                                    className={Styles.navButton}
                                    onClick={handleNextLesson}
                                    disabled={currentLessonIndex === generatedLessons.length - 1}
                                  >
                                    <MdNavigateNext />
                                  </button>
                                  <div className={Styles.lessonCounter}>
                                    Lesson {currentLessonIndex + 1} of {generatedLessons.length}
                                  </div>
                                </div>

                                <div className={Styles.lessonContent}>
                                  <div className={Styles.lessonTitleSection}>
                                    <label className={Styles.lessonLabel}>Lesson Title</label>
                                    <TextArea
                                      value={generatedLessons[currentLessonIndex]?.title || ""}
                                      name="title"
                                      placeholder="Lesson Title"
                                      variant="borderBottom"
                                      onChange={(e: any) => handleLessonChange(e, currentLessonIndex)}
                                      disabled={true}
                                    />
                                  </div>

                                  <div className={Styles.lessonDescriptionSection}>
                                    <label className={Styles.lessonLabel}>Course Details</label>
                                    <TextArea
                                      onChange={(e: any) => handleLessonChange(e, currentLessonIndex)}
                                      value={generatedLessons[currentLessonIndex]?.description || ""}
                                      name="description"
                                      variant="NoBorders"
                                      disabled={true}
                                      placeholder="Lesson description..."
                                    />
                                  </div>
                                </div>
                              </div>
                            )}
                          </Tab.Pane>
                        </Tab.Content>
                      </div>
                      <Heading color="primary" label="Preview" variant="heading3" />
                      <div className={`${Styles.aiVideoThumbailBox} ${Styles.imgboxBordered} ${Styles.aiVideoThumbailBoxImg}`} >
                        {SelectedAvatar?.normal_preview ?
                          <img
                            loading="lazy"
                            src={SelectedAvatar?.normal_preview}
                            alt="thumbnail"
                          /> :
                          <div className="d-flex justify-content-center align-items-center bg-black w-100 h-100 " style={{ color: 'white' }}>
                            <p>Please Select Avatar</p>
                          </div>}
                      </div>
                      <p className="text-center  my-2 f16 c-primary" >
                        <span onClick={() => setShowCouresPreviewModal(true)} className="cursor-pointer"> Preview Interactive Avatar <IoMdResize /> </span>
                      </p>
                      <div className={Styles.SubmitButton}>
                        {generatedLessons.length === 0 ? (
                          <Button 
                            isLoading={generateLoading} 
                            disable={generateLoading || submitLoading} 
                            type="button" 
                            label="Generate Lessons" 
                            onClick={handleGenerateLessons}
                          />
                        ) : (
                          <div className={Styles.buttonGroup}>
                            <Button 
                              isLoading={generateLoading} 
                              disable={generateLoading || submitLoading} 
                              type="button" 
                              label="Regenerate Lessons" 
                              onClick={handleRegenerateLessons}
                            />
                            <Button 
                              isLoading={submitLoading} 
                              disable={submitLoading || generateLoading} 
                              type="submit" 
                              label="Create Module" 
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className={Styles.tabBtns}>
                      <Nav variant="pills" className="flex-column">
                        <Nav.Item>
                          <Nav.Link eventKey="avatar">
                            <HiOutlineUser /> <span>Avatar</span>
                          </Nav.Link>
                        </Nav.Item>
                        {generatedLessons.length > 0 && (
                          <Nav.Item>
                            <Nav.Link eventKey="lessons">
                              <HiOutlineTv  /> <span>Lessons</span>
                            </Nav.Link>
                          </Nav.Item>
                        )}
                      </Nav>
                    </div>
                  </div>
                </Tab.Container>
              </Col>
            </Row>
          </form>
        </div>

      </Loading>
      <CloneVoiceModal
        show={showCloneVoiceModal}
        setShow={setShowCloneVoiceModal}
      />
      <CoursePreviewModal
        imgSrc={SelectedAvatar?.normal_preview}
        show={showCouresPreviewModal}
        setShow={setShowCouresPreviewModal}
        handleClick={() => setShowCloneVoiceModal(false)}
      />
    </>
  );
}

export default CreateAiVideoHeygen;
