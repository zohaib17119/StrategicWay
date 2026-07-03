import { useEffect, useState } from 'react'
import Styles from "./style.module.scss"
import { Col, Row } from 'react-bootstrap'
import Heading from 'src/components/common/Heading'
import Search from "src/components/common/Search";
import moment from 'moment';
import { capitalizeUppercaseSentence } from 'src/utils/text';
import RenderAvatar from 'src/components/common/RenderAvatar';
import { useBusiness } from 'src/hooks/form/useBusiness';
import PaginationComponent from "src/components/Pagination";
import SkeletonLoading from 'src/components/SkeletonLoading';
import UserListLoader from 'src/components/SkeltonLoaders/UserListLoader';
import { useNavigate } from 'react-router-dom';

const DirectReports = () => {
    const navigate = useNavigate()

    const { getBusinessUsers, store: { users, total, status } } = useBusiness(null)
    const [currentPage, setCurrentPage] = useState(1)
    const userLimit = 10
    useEffect(() => {
        getBusinessUsers({ page: currentPage, limit: userLimit, })
    }, [currentPage])
    return (
        <>
            <Row>
                <Col md={6}>
                    <Heading label="Direct Reports" variant='heading1' customClasses='f28 ' />
                </Col>
                <Col md={6}>
                    <Search placeholder="Search" icon={true} variant="search1" iconColor="primary" customClasses="AjustTheWidthSearch" />
                </Col>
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
                                            label={"Job Title"}
                                            variant="heading4"
                                            className="graphik-reg-i c-gray"
                                        />
                                    </th>
                                    <th>
                                        <Heading
                                            label={"Date Hired"}
                                            variant="heading4"
                                            className="graphik-reg-i c-gray"
                                        />
                                    </th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {users?.map((user, index) => {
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
                                                    label={capitalizeUppercaseSentence(user?.position)}
                                                    variant="heading4"
                                                    customClasses="f16 graphik-reg"
                                                />
                                            </td>

                                            <td>
                                                <Heading
                                                    label={moment(user?.hireDate).format('MM-DD-YYYY ')}
                                                    variant="heading4"
                                                    customClasses="f16 graphik-reg"
                                                />
                                            </td>

                                            <td
                                                className="c-primary"
                                                onClick={() => navigate(`/performance-review/dashboard/${user?._id}`)}
                                                style={{ cursor: "pointer" }}
                                            >
                                                <div >
                                                    <Heading
                                                        label="Performance Dashboard"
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
                {users?.length ?
                    <div className="dflexCenter justify-content-center">
                        <PaginationComponent currentPage={currentPage} setCurrentPage={setCurrentPage} total={total - 1} limit={userLimit} />
                    </div>
                    : null}
            </Row >
        </>
    )
}

export default DirectReports