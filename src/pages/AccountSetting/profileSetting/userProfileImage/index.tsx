import { lazy, useState } from "react";
import { GrEdit } from "react-icons/gr"
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));
import Styles from './styles.module.scss'
import UserProfilePicModal from "../UserProfilePicModal";
import { useAuth } from "src/hooks/useAuth";

const UserProfileImage = () => {
    const { user } = useAuth();
    const [showModal, setModal] = useState(false);


    return (
        <>
            <UserProfilePicModal
                show={showModal}
                setShow={setModal}
                handleClick={() => setModal(false)}
            />
            <div className={Styles.userPic_main}>
                <RenderAvatar
                    image={user?.profilePicUrl}
                    name={`${user?.firstName} ${user?.lastName}`}
                    varaint="round"
                    size="large"
                    customClass="userPic"
                />
                <label>
                    <div onClick={() => setModal(true)}>
                        <GrEdit className={Styles.ChangeColor} />
                    </div>
                </label>
            </div>
        </>
    )
}

export default UserProfileImage