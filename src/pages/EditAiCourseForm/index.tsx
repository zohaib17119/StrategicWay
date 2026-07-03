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
import requests from "../../Services/http.service"
import CloneVoiceModal from "src/components/Modals/CloneVoiceModal";
import CoursePreviewModal from "src/components/Modals/CoursePreviewModal";
import InputField from "src/components/common/Form/InputField";
import TextArea from "src/components/common/TextArea";
import axios from "axios";
import AiLearningAvatarLoader from "src/components/SkeltonLoaders/AiLearningAvatarLoader";
import { useAuth } from "src/hooks/useAuth";
import Loading from "src/components/Loading";
import { useCourse } from "src/hooks/form/useCourse";
import { useParams } from "react-router";

function EditAiCourseForm() {
  const { id } = useParams()
  const { ThemeSettings } = useAuth();
  const { CreateCourse, form: { control, handleSubmit, setValue }, store: { course } } = useCourse(id);
  console.log(course, "course")
  const [AvatarList, setAvatarList] = useState([])
  const [SelectedAvatar, setSelectedAvatar] = useState({
    normal_preview: null,
    pose_id: null
  })
  const [SelectedAvatarVoice, setSelectedAvatarVoice] = useState(null);
  const [avatarVoice, setAvatarVoice] = useState([]);
  const [showCloneVoiceModal, setShowCloneVoiceModal] = useState(false);
  const [showCouresPreviewModal, setShowCouresPreviewModal] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false)
  const [selectedInviteUsers, setSelectedInviteUsers] = useState([]);
  const [selectedInviteDepartments, setSelectedInviteDepartments] = useState([]);
  const [selectedInviteRoles, setSelectedInviteRoles] = useState([]);
  const [avatarLoading, setAvatarLoading] = useState(false);

  const onSubmit = async (data: any) => {
    setSubmitLoading(true)
    let userIds: string[] = selectedInviteUsers.map((user: any) => user._id)
    let departmentIds: string[] = selectedInviteDepartments.map((department: any) => department._id)
    let roleIds: string[] = selectedInviteRoles.map((role: any) => role._id)

    // This knowledgebase functionality is hide temporary 

    if (!SelectedAvatar?.pose_id) {
      setSubmitLoading(false)
      return toast.error("Please select Avatar before submit this course")
    }

    let bodyData = {
      ...data,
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
      setSubmitLoading(false)
    } catch (error) {
      setSubmitLoading(false)
      toast.error("Failed to create course. Please try again.");
      console.log(error);
    }
  };


  const HandleSelectAvatar = (avatar) => {
    setSelectedAvatar(avatar);
  };

  async function fetchHeygenVoices() {
    try {
      const response = await requests.get("/heygen/fetchHeygenVoices");
      let voices = response?.data.data.map((item: any) => ({
        label: `NAME:${item.name} | GENDER:${item.gender} | LANGUAGE:${item.language}`,
        value: item.voice_id,
      }));
      console.log(voices, "voices")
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
    if (!course?._id) return
    setValue("title", course?.title)
    // @ts-ignore
    setValue("description", course?.description)
    // @ts-ignore

    setValue("prompt", course?.prompt)

    setSelectedAvatar({
      normal_preview: course?.avatar?.normal_preview,
      pose_id: course?.avatar?.pose_id
    })
    setSelectedAvatarVoice(course?.voiceId)
    console.log(course, "course")
  }, [course?._id])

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
        <div className={Styles.CreateAiCourseMainWrapper}>
          <Heading label="Edit Module" variant="heading1" />
          <form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col md={8}>
                <div className={Styles.CourseTitle}>
                  <InputField control={control} varaint="borderBottom" name="title" label="Title of the Module " customClass="labelTextTransformationNone" placeholder="Module Title" />
                </div>
                <div className={Styles.CourseDetail}>
                  <TextArea required={true} control={control} labelfontSize="f20" name="description" label="Course Details" variant='borderBottom' placeholder={`Write a description for your module that outlines what ${ThemeSettings?.ai_detail?.name === "Booker" ? "students" : "employees"} will learn. This will also guide ${ThemeSettings?.ai_detail?.name === "Booker" ? "Booker" : "Robi"} on the key topics to cover in the module.`} />
                </div>
                <div className={Styles.CoursePrompt}>
                  <TextArea required={true} control={control} labelfontSize="f20" name="prompt" placeholder="Describe what you want to focus on (e.g., 'Focus on quadratic equations and graphing functions with real-life examples')" label="Prompt" variant='borderBottom' />
                </div>
              </Col>
              <Col md={4}>
                <Tab.Container id="left-tabs-example" defaultActiveKey="avatar" >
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
                        <Button isLoading={submitLoading} disabled={submitLoading} type="submit" label="Update Module" />
                      </div>
                    </div>

                    <div className={Styles.tabBtns}>
                      <Nav variant="pills" className="flex-column">
                        <Nav.Item>
                          <Nav.Link eventKey="avatar">
                            <HiOutlineUser /> <span>Avatar</span>
                          </Nav.Link>
                        </Nav.Item>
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

export default EditAiCourseForm;
