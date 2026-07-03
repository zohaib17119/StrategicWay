import { useEffect, useState } from "react";
import { Modal, Row, Col } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import Search from "src/components/common/Search";
import RenderAvatar from "src/components/common/RenderAvatar";
import { capitalizeUppercaseSentence } from "src/utils/text";
import { useDispatch } from "react-redux";
import { AppDispatch, useAppSelector } from "src/store";
import { useSearch } from "src/hooks/form/useSearch";
import { Spinner } from 'react-bootstrap';
import IconButton from "src/components/common/IconButton";
import { FaLock } from "react-icons/fa6";
import { useAuth } from "src/hooks/useAuth";
import Button from 'src/components/common/Button'

const TaskOffCanvasAssigneeModal = ({ show, onHide, selectedAssignee, setSelectedAssignee, unNecessaryUsers }) => {
    const dispatch = useDispatch<AppDispatch>();
    const DBUser = useAppSelector((state) => state.auth.userWithMyProfile);
    const { permission, user } = useAuth();


    const { searchInTypesense, store: { searchResult, status: searchStatus } } = useSearch()
    const [AllUser, setAllUser] = useState([])
    const [Searchtext, setSearchtext] = useState("")
    const [TypesenseLoading, setTypesenseLoading] = useState(false)

    const handleChange = (e: any) => {
        const searchValue = e?.target?.value;
        setSearchtext(searchValue);
    }

    const CheckUnNecessaryUsersInSearchedArray = () => {
        let filteredUsers = searchResult?.filter(inUser => !unNecessaryUsers?.some(u => u?._id === inUser?.document?._id))
        setAllUser(filteredUsers?.map((el) => el?.document) || [])
        setTypesenseLoading(false)
    }

    const SelectedUser = (user) => {
        if (selectedAssignee[0]?._id !== user?._id) {
            setSelectedAssignee([user])
        } else {
            setSelectedAssignee([])
        }
    }

    const handleConfirm = () => {
        onHide()
        setSearchtext("")
        setAllUser(DBUser?.filter(AllUsers => !unNecessaryUsers?.some(unNecessary => unNecessary?._id === AllUsers?._id)))
    }

    useEffect(() => {
        if (!DBUser?.length) return
        setAllUser(DBUser?.filter(AllUsers => !unNecessaryUsers?.some(unNecessary => unNecessary?._id === AllUsers?._id)))
    }, [DBUser, unNecessaryUsers])

    useEffect(() => {
        if (Searchtext?.length > 2) {
            const delay = setTimeout(async () => {
                setTypesenseLoading(true)
                const endPoint = '/user/user-profile/search';
                const body = {
                    query: Searchtext,
                    query_by: 'firstName,lastName',
                    filtered_by: `businessId:${user?.businessId}`,
                };
                searchInTypesense({ endPoint, body });
            }, 1200);
            return () => clearTimeout(delay);
        } else {
            setTypesenseLoading(false)
            setAllUser(DBUser?.filter(AllUsers => !unNecessaryUsers?.some(unNecessary => unNecessary?._id === AllUsers?._id)));
        }
    }, [Searchtext]);

    useEffect(() => {
        if (!Searchtext?.length) return
        CheckUnNecessaryUsersInSearchedArray()
    }, [searchResult])
    return (
        <Modal
            show={show}
            onHide={() => handleConfirm()}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            dialogClassName={Styles.AddGoalModal}
            contentClassName={Styles.AddGoalModalBody}
            scrollable
            size="lg"
            className="rounded-5">
            <div className={Styles.HeaderMainWrapper}>
                <div className={Styles.HeadingWrapper}>
                    <Heading label="Select Assignee" variant="heading3" customClasses="f24 graphik-semibold" />
                </div>
                <div className={Styles.SearchWrapper}>
                    <Search onChange={handleChange} placeholder="Search Assignee" icon={true} variant="search1" iconColor="primary" />
                </div>
            </div>
            <Row className={`p-0 m-0 my-4 ${Styles.UserInfoMainWrapper}`}>
                {TypesenseLoading ? <div className="text-center my-2"><Spinner animation="border" className='text-center' /></div>
                    : AllUser?.length ? AllUser?.filter((el) => el?.isActive)?.map((el, index) => {
                        return (
                            <Col key={index} xl={2} lg={2} md={4} sm={6} xs={6} className="mb-3">
                                {(el?.email === 'robi@stretegic.com' && !permission['projectsAdmin']) ? (
                                    <div id="cursor-not-allowed"
                                        className={`user-offline-opacity2 ${Styles.UserInfoMain}`}
                                    >
                                        <div className="user-offline-opacity2 d-flex">
                                            <RenderAvatar
                                                name={`${el?.firstName} ${el?.lastName}`}
                                                image={el?.profilePicUrl}
                                                size="medium"
                                                varaint="round"
                                            />
                                            <IconButton
                                                icon={<FaLock className={`mx-0 f15 c-gray`} />}
                                                content="Upgrade to get access"
                                                customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                                tooltipPlacement="top"
                                            />
                                        </div>
                                        <div className={Styles.UserName}>
                                            {capitalizeUppercaseSentence(el?.firstName) + " " + capitalizeUppercaseSentence(el?.lastName)}
                                        </div>
                                    </div>
                                ) : (
                                    <div className={`${Styles.UserInfoMain} ${selectedAssignee[0]?._id === el?._id ? Styles.Active : null} ${!el?.isActive ? 'user-offline-opacity' : null}`} onClick={el?.isActive ? () => SelectedUser(el) : null}>
                                        <div>
                                            <RenderAvatar name={`${el?.firstName} ${el?.lastName}`} image={el?.profilePicUrl} size='medium' varaint='round' />
                                        </div>
                                        <div className={Styles.UserName} >{capitalizeUppercaseSentence(el?.firstName) + " " + capitalizeUppercaseSentence(el?.lastName)}</div>
                                    </div>
                                )}
                            </Col>
                        )
                    }) : <p className='c-gray  f16 text-center'>No User Found</p>}
            </Row>
            <Row className="mt-2 p-0 m-0">
                <Button label="Confirm"
                    onClick={() => handleConfirm()}
                    variant="filled"
                    color="primary"
                />
            </Row>
        </Modal>
    )
}

export default TaskOffCanvasAssigneeModal