import { useState } from "react";
import { Modal, Row, Col } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom";
import { useCareerPath } from "src/hooks/form/useCareerPath";
import { useGoals } from "src/hooks/form/useGoals";
import { AppDispatch } from "src/store";
import { useDispatch } from "react-redux";
import { CareerPathUpdate } from "src/store/apps/BCSanswers";
import { handleCareerPathModalToggle } from "src/store/apps/categories";
import { toast } from "react-toastify";
import { useAuth } from "src/hooks/useAuth";
import { useGetCategoriesQuery } from "src/Services/RTK/CategoriesService";
import Button from 'src/components/common/Button'

const ConfirmCareerPathModal = ({ show, onHide, selectedRecommendation }) => {
    const navigate = useNavigate()
    const dispatch = useDispatch<AppDispatch>()
    const { permission } = useAuth()
    const { data: categories = [] } = useGetCategoriesQuery({ isAdmin: !!permission?.BCSAdmin},{ refetchOnMountOrArgChange: false });
    const question = categories[0]?.subCategories[2]?.questions || []
    const { addGoalWithTask, } = useGoals(null);
    const { store: { status, career }, getAllCareerPathAiTask, addCareerJobLevels, getAllCareerPathLevels, updateCareerPath } = useCareerPath();
    const [isLoading, setIsloading] = useState(false)
    const getDueDate = () => {
        const currentDate = new Date();
        currentDate.setMonth(currentDate.getMonth() + 2);
        return currentDate.toISOString().split('T')[0];
    };

    const GenerateAiTasks = async () => {
        setIsloading(true)
        try {
            await getAllCareerPathLevels();
            const { payload: { data } } = await getAllCareerPathAiTask({ title1: selectedRecommendation?.level[0]?.title, title2: selectedRecommendation?.level[1]?.title })
            const Modifiedtask = data?.map((task: any) => {
                return {
                    ...task,
                    dueDate: getDueDate(),
                    percentage: 0,
                    source: "CAREER_PATH",
                }
            });


            if (Modifiedtask?.length) {
                const bodyData = {
                    title: selectedRecommendation?.level[0]?.title,
                    departmentIds: [],
                    dueDate: getDueDate(),
                    description: selectedRecommendation?.level[0]?.description,
                    keyResults: selectedRecommendation?.level?.map((el) => el?.title),
                    percentage: 0,
                    source: "CAREER_PATH",
                    tasks: Modifiedtask,
                }
                const performanceGoal = await addGoalWithTask(bodyData, false, false);

                const body = {
                    jobLevels: selectedRecommendation?.level?.map((item, index) => {
                        return {
                            title: item?.title || "",
                            description: item?.description || "",
                            order: index + 1,
                            status: index === 0 ? "ACTIVE" : "INACTIVE",
                        };
                    }),
                };

                if (career?.jobLevels?.length) {
                    await updateCareerPath(body, career?._id)
                } else {
                    await addCareerJobLevels(body)
                }
                const answerBody = {
                    answer: { currentRole: selectedRecommendation?.level[0]?.title, careerGoal: selectedRecommendation?.level[3]?.title, performanceGoalId: performanceGoal?.data?._id },
                    question: question?._id,
                }
                dispatch(CareerPathUpdate({ ...answerBody, dispatch }))

                dispatch(handleCareerPathModalToggle())
                setIsloading(false)
                navigate("/brand-culture-strategy",)

            }
        } catch (error) {
            setIsloading(false)
            toast.error("Something Went Worng")
        }
    }

    return (
        <Modal
            show={show}
            onHide={() => onHide()}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            dialogClassName={Styles.AddGoalModal}
            contentClassName={Styles.AddGoalModalBody}
            scrollable
            size="lg"
            className="rounded-5"
        >
            <Row className="p-0 m-0 mb-2">
                <Col className="p-0 m-0">
                    <Heading label="Confirm Career Path" variant="heading3" customClasses="graphik-semibold" />
                </Col>
            </Row>
            <Row className="p-0 m-0 mb-1">
                <div className={Styles.Description}>
                    <p>You are about to set your career path to <span>{selectedRecommendation?.title}.</span></p>
                    <p>You will enable the performance Goal <span>Get a Promotion</span>, and Robi will provide you with tailored recommendations</p>
                </div>
            </Row>
            <Row className="mt-2 p-0 m-0">
                <Col className={` ${Styles.ActionButtonWrapper} p-0 m-0`}>
                    <label className={Styles.CheckBoxMain} htmlFor="">
                        <input type="checkbox" />
                        <span>
                            i'm open to other career opportunities
                        </span>
                    </label>
                    <Button label="Confirm"
                        onClick={() => GenerateAiTasks()}
                        variant="filled"
                        color="primary"
                        isLoading={isLoading}
                        disable={isLoading}
                    />
                    <Button label="Cancel"
                        onClick={() => onHide()}
                        variant="filled"
                        color="secondary"

                    />
                </Col>
            </Row>
        </Modal>
    )
}

export default ConfirmCareerPathModal