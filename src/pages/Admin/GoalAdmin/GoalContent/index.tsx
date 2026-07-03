import { lazy } from 'react';
import { Col, Row } from 'react-bootstrap';
import GoalCard from 'src/components/GoalCard';
const SkeletonLoading = lazy(() => import("src/components/SkeletonLoading"));
import PageSkeletonLoader from "src/components/SkeltonLoaders/TablePaginationLoader";
import { dateFormatShort } from 'src/utils/date';
import Styles from "./styles.module.scss"

const GoalContentComponent = ({ goalAll, status, selectedGoal, setSelectedGoal, notFoundText }) => {
    return (
        <SkeletonLoading loaded={status !== "pending" ? true : false} loader={<PageSkeletonLoader />}>
            <Row>
                {goalAll?.length ? goalAll?.map((elem: { description: string, dueDate: string, percentage: number, title: string, _id: string, status: string },item) => {
                    return (
                        <Col lg={6} key={elem._id}>
                            <div className={Styles.goalWrapper}>
                                <p className={Styles.goalCount}>{item + 1}</p>
                                <GoalCard
                                    survey_title={elem.title}
                                    survey_description={elem.description}
                                    survey_perc={elem.percentage}
                                    survey_status="Complete"
                                    elem_id={elem._id}
                                    DueDate={dateFormatShort(elem.dueDate)}
                                    setSelectedGoal={setSelectedGoal}
                                    selectedGoal={selectedGoal}
                                    status={elem.status}
                                    />
                            </div>
                        </Col>
                    );
                })
                    :
                    <div className={Styles.NotFound}>
                        {notFoundText}
                    </div>
                }
            </Row>
        </SkeletonLoading>
    )
}

export default GoalContentComponent