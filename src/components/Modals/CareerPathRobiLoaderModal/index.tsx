import { useEffect, useState } from "react";
import { Modal, Row, Col } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom";
import { useCareerPath } from "src/hooks/form/useCareerPath";
import { useAuth } from "src/hooks/useAuth";
import { useGetCategoriesQuery } from "src/Services/RTK/CategoriesService";
const RobiBlackIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/robiIcon.png"
import Button from 'src/components/common/Button'

const CareerPathRobiLoaderModal = ({ show, onHide }) => {
    const navigate = useNavigate()
    const { permission } = useAuth()
    const { data: categories = [] } = useGetCategoriesQuery({ isAdmin: !!permission?.BCSAdmin },{ refetchOnMountOrArgChange: false });
    const { getAllCareerPathAiRecommendation, } = useCareerPath();
    const [progress, setProgress] = useState(0);
    const lifeExperiences = categories[0]?.subCategories[1]?.questions?.answers?.answer?.map((el) => el?.title) || []
    const workSkills = categories[1]?.subCategories[0]?.questions?.answers?.answer?.map((el) => el?.title) || []

    useEffect(() => {
        if (!show) return;

        getAllCareerPathAiRecommendation({
            lifeExperiences: lifeExperiences?.join(" "),
            workSkills: workSkills?.join(" "),
        });

        setProgress(0);

        let interval = setInterval(() => {
            setProgress((oldProgress) => {
                if (oldProgress >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        onHide && onHide();
                        navigate("/careerpath/career-recommendations");
                    }, 500);
                    return 100;
                }
                return oldProgress + 5;
            });
        }, 45000 / 20);

        return () => clearInterval(interval);
    }, [show, onHide, navigate]);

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
            <Row className="p-0 m-0">
                <Col className="p-0 m-0">
                    <div className={Styles.LoaderMessage}>Please wait, Robi is analyzing possible career paths for you.</div>
                </Col>
            </Row>
            <Row className="p-0 m-0">
                <div className={Styles.RobiIconMain}>
                    <img fetchPriority="high" decoding="async"src={RobiBlackIcon} alt="RobiIcon" />
                </div>
            </Row>
            <Row className="mb-2">
                <div className={Styles.taskProgressMain}>
                    <div className={`${Styles.taskProgressbar}`}>
                        <div className={Styles.ProgressBar}>
                            <div className={Styles.ProgressBarDone} style={{ backgroundColor: "#2394AE", width: `${progress}%` }}></div>
                        </div>
                    </div>
                </div>
            </Row>
            <Row className="mt-2 p-0 m-0">
                <div className={` ${Styles.ActionButtonWrapper} p-0 m-0`}>
                    <Button
                        label="Cancel"
                        onClick={() => {
                            setProgress(0);
                            onHide();
                        }}
                        variant="filled"
                        color="secondary"
                    />

                </div>
            </Row>
        </Modal>
    )
}

export default CareerPathRobiLoaderModal