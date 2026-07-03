import { useEffect, useState } from "react";
import SkeletonLoading from "src/components/SkeletonLoading";
import { Row, Col } from "react-bootstrap";
import Heading from 'src/components/common/Heading';
import MentorshipPageLoader from "src/components/SkeltonLoaders/MentorshipPageLoader";
import PageHeader from "src/components/PageHeader";
import { headersAdmin } from "src/config/navigation";
import MentorMenteeCard from "src/components/MentorMenteeCard";
import { IoChevronBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { useMentorship } from "src/hooks/form/useMentorship";
import PaginationComponent from "src/components/Pagination";

const MenteesList = () => {

    const {
        getMentees,
        store: { mentees, total }
    } = useMentorship();

    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1)

    useEffect(() => {
        getMentees({ page: currentPage, limit: 10, query: "" });
    }, []);


    return (
        <>
            <SkeletonLoading
                loaded={true}
                loader={<MentorshipPageLoader />}
            >
                <Row className="d-flex align-items-center mb-2">
                    <Col md={12}>
                        <PageHeader headers={headersAdmin} label="Mentorship" />
                    </Col>
                </Row>

                <Row>
                    <Col md={12}>
                        <Row>
                            <Col md={12} className="mt-4">
                                <span className="f24 cursor-pointer" onClick={() => navigate('/mentorship')}> <IoChevronBack /> </span>
                                <Heading label="Your Mentees" variant="heading4" customClasses="mt-4" />
                            </Col>
                        </Row>
                        <Row className="mt-4">
                            {
                                mentees?.length ?
                                    mentees?.slice(0, 4).map((ele) => {
                                        return (
                                            <Col md={6} className="mt-3" key={ele?._id}>
                                                <MentorMenteeCard
                                                    mentorTopLeftHeading="Mentee"
                                                    mentorTopLeftHeadingColor="yellow"
                                                    user={ele?.mentee}
                                                    key={ele?._id}
                                                />
                                            </Col>
                                        )
                                    })
                                    :
                                    <p className="mt-2 f16 c-gray">You currently have no mentees.</p>
                            }
                        </Row>
                        <Row className="mt-4">
                            {
                                mentees?.length && total > 10 ?
                                    <div className="dflexCenter justify-content-center mt-2">
                                        <PaginationComponent currentPage={currentPage} setCurrentPage={setCurrentPage} total={total - 1} limit={10} />
                                    </div>
                                    :
                                    ''
                            }
                        </Row>
                    </Col>

                </Row>
            </SkeletonLoading>
        </>
    );
};

export default MenteesList;
