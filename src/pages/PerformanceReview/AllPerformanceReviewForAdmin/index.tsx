import { useEffect, useMemo, useState } from 'react'
import Styles from "./style.module.scss"
import { Col, Container, Row } from 'react-bootstrap'
import Heading from 'src/components/common/Heading'
import Search from "src/components/common/Search";
import moment from 'moment';
import { capitalizeUppercaseSentence } from 'src/utils/text';
import RenderAvatar from 'src/components/common/RenderAvatar';
import PaginationComponent from "src/components/Pagination";
import SkeletonLoading from 'src/components/SkeletonLoading';
import UserListLoader from 'src/components/SkeltonLoaders/UserListLoader';
import { useNavigate } from 'react-router-dom';
import { usePerformanceReviewDashboard } from 'src/hooks/form/usePerformanceReview';

const AllPerformanceReviewForAdmin = () => {
    const navigate = useNavigate()

    const {
        status,
        adminDashboardCompletedSelfAssessments,
        fetchAdminDashboardCompletedSelfAssessments,
    } = usePerformanceReviewDashboard();

    const [currentPage, setCurrentPage] = useState(1);
    const userLimit = 10;

    useEffect(() => {
        fetchAdminDashboardCompletedSelfAssessments();
    }, [fetchAdminDashboardCompletedSelfAssessments]);

    const total = adminDashboardCompletedSelfAssessments?.length ?? 0;
    const pagedRows = useMemo(() => {
        const start = (currentPage - 1) * userLimit;
        const end = start + userLimit;
        return (adminDashboardCompletedSelfAssessments ?? []).slice(start, end);
    }, [adminDashboardCompletedSelfAssessments, currentPage]);

    return (
        <>
            <Container fluid className="p-5">
                <Row>
                    <Col md={12} className='py-4'>
                        <Heading label="Performance Review" variant='heading1' />
                    </Col>
                    {/* <Col md={6}>
                    <Search placeholder="Search" icon={true} variant="search1"   />
                </Col> */}
                </Row>
                <Row>
                    <SkeletonLoading loaded={status === "pending" ? false : true} loader={<UserListLoader />}>
                        <div className={Styles.TableMainWrapper}>
                            <table>
                                <thead className={Styles.TableHead}>
                                    <tr>
                                        <th></th>
                                        <th>
                                            <Heading
                                                label={"Name"}
                                                variant="heading4"
                                                className="graphik-reg-i c-gray"
                                            />
                                        </th>
                                        <th>
                                            <Heading
                                                label={"Submitted On"}
                                                variant="heading4"
                                                className="graphik-reg-i c-gray"
                                            />
                                        </th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pagedRows?.map((row: any, index: number) => {
                                        const user = row?.user ?? row?.userId ?? row?.userData ?? {};
                                        const reviewId = row?.reviewId ?? row?._id;
                                        return (
                                            <tr key={index} >
                                                <td>
                                                    <RenderAvatar
                                                        image={user?.profilePicUrl}
                                                        varaint="round"
                                                        name={`${user?.firstName} ${user?.lastName}`}
                                                        size="m-small"
                                                    />
                                                </td>
                                                <td>
                                                    <Heading
                                                        label={`${capitalizeUppercaseSentence(user?.firstName)} ${capitalizeUppercaseSentence(user?.lastName)}` || "N/A"}
                                                        variant="heading4"
                                                        customClasses='graphik-medium'
                                                    />
                                                </td>
                                                <td>
                                                    <Heading
                                                        label={
                                                            row?.updatedAt
                                                                ? moment(row?.updatedAt).format('MM-DD-YYYY')
                                                                : row?.completedAt
                                                                    ? moment(row?.completedAt).format('MM-DD-YYYY')
                                                                    : row?.createdAt
                                                                        ? moment(row?.createdAt).format('MM-DD-YYYY')
                                                                        : "—"
                                                        }
                                                        variant="heading4"
                                                        customClasses="f16 graphik-reg"
                                                    />
                                                </td>

                                                <td
                                                    className="c-primary"
                                                    onClick={() => {
                                                        if (!reviewId) return;
                                                        navigate(`/performance-review/review/${reviewId}`);
                                                    }}
                                                    style={{ cursor: "pointer" }}
                                                >
                                                    <div >
                                                        <Heading
                                                            label="Performance Review"
                                                            variant="heading4"
                                                            customClasses="f14 graphik-medium c-primary"
                                                        />
                                                    </div>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody >
                            </table>
                        </div >
                    </SkeletonLoading>
                    {total ?
                        <div className="dflexCenter justify-content-center">
                            <PaginationComponent currentPage={currentPage} setCurrentPage={setCurrentPage} total={total} limit={userLimit} />
                        </div>
                        : null}
                </Row >
            </Container>

        </>
    )
}

export default AllPerformanceReviewForAdmin