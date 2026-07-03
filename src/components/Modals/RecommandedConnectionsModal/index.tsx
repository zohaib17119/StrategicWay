import ProfileServices from "src/Services/profile.service";
import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { useCommunity } from "src/hooks/form/useCommunity";
import { toast } from "react-toastify";
import FriendSuggestion from "src/components/common/FriendSuggestion";

interface IRecommandedConnectionsModal {
    show: boolean;
    setShow: (param: boolean) => void
}

const RecommandedConnectionsModal = ({ show, setShow }: IRecommandedConnectionsModal) => {
    const { store: { profile }, isSelf, followUserProfile } = useCommunity(null)
    const [recommendedusers, setRecommendedusers] = useState([])
    const onFriendFollow = (userid) => {
        toast.success("User followed successfully")
        followUserProfile(userid)
        ProfileServices.getUsersRecommendations().then((res) => {
            setRecommendedusers(res.data.data)
        })
    }
    const handleClose = () => {
        setShow(false);
    }
    useEffect(() => {
        ProfileServices.getUsersRecommendations().then((res) => {
            setRecommendedusers(res.data.data)
        })
    }, [])
    return (
        <>
            <Modal
                show={show}
                onHide={handleClose}
                contentClassName="rounded-5"
                centered
                scrollable
                size="lg"
                className="recommandedConnectionmodal"
            >
                <Modal.Header closeButton>
                    <Modal.Title>Recommended Connections</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="d-flex flex-wrap">
                        {recommendedusers.length !== 0 &&
                            recommendedusers.map((u) => {
                                return (
                                    <div style={{ width: "calc(100% / 3)" }}>
                                        <FriendSuggestion
                                            userId={u?._id}
                                            userImg={u?.profilePicUrl}
                                            userName={`${u?.firstName} ${u?.lastName}`}
                                            handleClick={() => {
                                                onFriendFollow(u?._id);
                                            }}
                                        />
                                    </div>
                                );
                            })}
                    </div>
                </Modal.Body>
                <Modal.Footer>
                </Modal.Footer>
            </Modal>
        </>
    );
}

export default RecommandedConnectionsModal;