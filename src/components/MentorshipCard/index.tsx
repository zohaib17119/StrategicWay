import { useState, useEffect } from "react";
import Styles from "./styles.module.scss";
import { Row, Col } from "react-bootstrap";
import BasicInfo from "../BasicInfo";
import { GiWorld } from "react-icons/gi";
import { GiIdea } from "react-icons/gi";
import { FaRegLightbulb } from "react-icons/fa";
import MentorsServices from "src/Services/mentors.service";
import SkillsList from "../SkillsList";
import { MentorDesignation, MentorStatus, MentorInterface, } from "../../types/mentors";
import EditMentorshipPreferences from "../EditMentorshipPreferences";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import { useDispatch, useSelector } from "react-redux";
import { useBusiness } from "src/hooks/form/useBusiness";
import { FaPencilAlt } from "react-icons/fa";
import { useAuth } from "src/hooks/useAuth";
import { useGetCategoriesQuery } from "src/Services/RTK/CategoriesService";
import Button from "../common/Button";
import Heading from "../common/Heading";

const MentorshipCard = (props: { mentorshipPage: boolean; }) => {

  const [currentUserMentorInfo, setCurrentUserMentorInfo] = useState<MentorInterface>(null);
  const [editMentorshipVisible, setEditMentorshipVisible] = useState(() => false);
  const dispatch = useDispatch<AppDispatch>();
  const { culture_groups } = useSelector((state: RootState) => state.global);
  const { getBusinessUsers, store: { users } } = useBusiness(null)
  const session = useAppSelector((state) => state.auth.session);
  const { permission, user } = useAuth();
  const { data: categories = [] } = useGetCategoriesQuery({ isAdmin: !!permission?.BCSAdmin },{ refetchOnMountOrArgChange: false });

  useEffect(() => {
    fetchCurrentUserMentorInfo();
  }, []);

  const applyForMentorship = async () => {
    const response = await MentorsServices.add({
      // @ts-ignore: Ignoring TSLint Warnings
      userId: user["_id"],
      // @ts-ignore: Ignoring TSLint Warnings
      name: user["name"],
      email: session["users"][0]["userId"],
      description: defaultDescription,
      designation: MentorDesignation.MANAGER,
      status: MentorStatus.APPROVED,
      timestamp: Date.now().toString(),
    });
    setCurrentUserMentorInfo(response.data.data);
  };

  const fetchCurrentUserMentorInfo = async () => {
    try {
      // @ts-ignore: Ignoring TSLint Warnings
      const response = await MentorsServices.getMentor(user["_id"]);
      setCurrentUserMentorInfo(() => response.data.data);
    } catch (err) {
      console.log(err);
    }
  };
  const defaultDescription = user?.bio;



  return (
    <div className={Styles.mentorshipCard}>
      {!props.mentorshipPage && <Row>
        <Col sm={9}>
          {!props.mentorshipPage && (
            <Heading label={`Mentorship`} variant="heading4" />
          )}
        </Col>
        <Col sm={2}>
          <Button
            icon={<FaPencilAlt />}
            variant="outlined"
            size="changeProfileBtn"
            onClick={() => setEditMentorshipVisible(true)}
          />
        </Col>
      </Row>}

      {editMentorshipVisible && <EditMentorshipPreferences
        show={editMentorshipVisible}
        setShow={setEditMentorshipVisible}
        openToMentorship={currentUserMentorInfo ? true : false}
      />}

      {props.mentorshipPage && <BasicInfo
        mentorshipPage={props.mentorshipPage}
        userImg={session["users"][0]["avatarCustomUrl"]}
        // @ts-ignore: Ignoring TSLint Warnings
        userName={user["name"]}
        designation="Manager"
        openToMentorship={currentUserMentorInfo ? true : false}
        handleApplyForMentorship={applyForMentorship}
      />}

      {!props.mentorshipPage && <Row className="mt-3">
        <p className={Styles.description}>{defaultDescription}</p>
      </Row>}

      <hr className={Styles.menHR} />

      <SkillsList
        categoryName="Professional Skills"
        skills={user?.skills?.length ? user?.skills?.map((skill, index) => {
          return {
            label: skill?.title,
            key: index,
            icon: <FaRegLightbulb />,
          }
        }) : []}
      />
      <hr className={Styles.menHR} />
      <SkillsList
        categoryName="Life Experience"
        skills={user?.lifeExperience?.length ? user?.lifeExperience?.map((skill, index) => {
          return {
            label: skill?.title,
            key: index,
            icon: <GiWorld />,
          }
        }) : []}
      />
      <hr className={Styles.menHR} />
      <SkillsList
        categoryName="Culture Groups"
        skills={user?.cultureGroup?.length ? user?.cultureGroup?.map((skill, index) => {
          return {
            label: skill?.title,
            key: index,
            icon: <GiIdea />,
          }
        }) : []}
      />
    </div>
  );
};
export default MentorshipCard;
