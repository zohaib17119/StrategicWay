import { Col, Row } from "react-bootstrap";
import Styles from "src/pages/User/Survey/styles.module.scss";
import SkeletonLoading from "src/components/SkeletonLoading";
import PageSkeletonLoader from "src/components/SkeltonLoaders/PageSkeletonLoader";
import { HiOutlineChevronLeft } from "react-icons/hi";
import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';
const surveyImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/s-img.png'

function UserSurvey({ handleStart, selectedSurvey, setParentMode, status }) {
    return (
        <>
            <SkeletonLoading loaded={true} loader={<PageSkeletonLoader />}>
                <div className="d-flex align-items-center gap-2">
                    <HiOutlineChevronLeft className='f24 arrow-icon cursor-pointer' onClick={() => setParentMode("select")} />
                    <Heading label="Start Survey" variant="heading1" />
                </div>
                <Row>
                    <Col md={12}>
                        <div>
                            <div className={` ${'dflexCenter'} ${Styles.surveyBox}`}>
                                <div className={Styles.serveyImg}>
                                    <img fetchPriority="high" decoding="async"loading="lazy" src={surveyImg} alt="survey" className={Styles.box} />
                                </div>
                                {/* <div className={`${Styles.surveyCntent} ms-4`}>
                                    <h3 className={Styles.surveyName}> {selectedSurvey?.surveyTemplateId?.title} </h3>
                                    <p className={`f18 mt-4`}> {selectedSurvey?.surveyTemplateId?.description} </p>
                                </div> */}
                            </div>

                        </div>
                    </Col>
                    <Col md={6}>
                        <div className={Styles.startBtn}>
                            <Button onClick={handleStart} label='Start the Survey' size="large" variant="secondary" isLoading={status == "pending" ? true : false} disable={status == "pending" ? true : false} />
                        </div>
                    </Col>
                </Row>
            </SkeletonLoading>
        </>
    );
}

export default UserSurvey;