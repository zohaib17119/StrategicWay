import { Col, Row, Spinner } from "react-bootstrap";
import PageHeader from "src/components/PageHeader";
import { headersAdmin } from "src/config/navigation";
import { roles } from "src/constants/roles";
import Can from "src/components/Can";
import Styles from "./styles.module.scss";
import { FiSearch } from "react-icons/fi";
import SingleConnection from "src/components/SingleConnection";
import global from "src/global.module.scss";
import ProfileServices from "src/Services/profile.service";
import { useEffect, useState } from "react";
import _debounce from 'lodash/debounce';
import { IoMdArrowBack } from "react-icons/io";
import Button from 'src/components/common/Button'
import { useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";

const Connections = () => {
    const [followingUser, setFollowingUser] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const debouncedGetFollowingUsers = _debounce(getFollowingUsers, 300);
        debouncedGetFollowingUsers(searchTerm);
        return () => {
            debouncedGetFollowingUsers.cancel();
        };
    }, [searchTerm]);

    const getFollowingUsers = async (term) => {
        try{
        const FollowingUsers = await ProfileServices.getFollowings();
        const usersData = FollowingUsers?.data?.data;
        const filteredUsers = usersData?.filter(user =>
            user?.firstName.toLowerCase().includes(term.toLowerCase()) ||
            user?.lastName.toLowerCase().includes(term.toLowerCase())
        );
        setFollowingUser(filteredUsers);
        }
        catch(error){
            toast.error("Error fetching Connections");
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };
    const navigateToMainPage = () => {
        navigate('/community');
    };

    return (
        <>
            <Button
                label="Back to profile"
                size="medium"
                variant="outlined"
                icon={<IoMdArrowBack />}
                iconLocation="before"
                onClick={navigateToMainPage}
            />
            <Row className="d-flex align-items-center mb-5">
                <Col md={12}>
                    <Can allowedRoles={[roles.ADMIN]}>
                        <PageHeader headers={headersAdmin} />
                    </Can>
                </Col>
                {/* <Col md={5}>
                    <WorkspaceParticipants />
                </Col> */}
            </Row>
            <Row>
                <Col>
                    <div className={`${Styles.connectionSearch}`}>
                        <div className={`d-flex align-items-center ${Styles.connectionSearchInput}`}>
                            <FiSearch />
                            <input
                                type="text"
                                placeholder="Search"
                                value={searchTerm}
                                onChange={handleSearchChange}
                            />
                        </div>
                    </div>
                    <div className={`${global.scrollbarNone} ${Styles.connectionList}`}>
                        {followingUser?.length ? (
                            followingUser.map((user) => (
                                <SingleConnection
                                    key={user._id}
                                    userID={user._id}
                                    connectionImg={user.profilePicUrl}
                                    connectionName={user?.firstName + " " + user?.lastName}
                                    connectionRole={user?.role}
                                />
                            ))
                        ) : (
                            <div className={Styles.loader}>
                                <Spinner animation="border" role="status" variant="secondary">
                                    <span className="visually-hidden">Loading...</span>
                                </Spinner>
                            </div>
                        )}
                    </div>
                </Col>
            </Row>
        </>
    );
};

export default Connections;
