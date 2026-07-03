import { Modal } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { RxCross2 } from "react-icons/rx";
import Heading from "src/components/common/Heading";
import InputField from "src/components/common/Form/InputField";
import { useAuth } from "src/hooks/useAuth";
import Button from 'src/components/common/Button'
import { domainConfig } from 'src/hooks/useDomainConfig'

const AuthorizationModal = ({ show, onHide }) => {
    const { form: { control }, } = useAuth();
    return (
        <Modal
            show={show}
            onHide={() => onHide()}
            centered
            dialogClassName={Styles.AddGoalModal}
            contentClassName={Styles.AddGoalModalBody}
            scrollable
            size="lg"
        >
            <div>
                <div className="text-end mt-0 cursor-pointer" onClick={() => onHide()}><RxCross2 /></div>
                <Heading label="Authorize" variant="heading1" customClasses="f32 graphik-semibold" />
                <div className="f16 graphik-reg">Enter your LinkedIn username and password to give {domainConfig.brandName} access to your account.</div>
                <div className="mt-3">
                    <InputField control={control} type="email" name="email" placeholder="Username or Email" color="colored" varaint="round" page="login" />
                </div>
                <div className="mt-3">
                    <InputField control={control} type="password" name="password" placeholder="Password" color="colored" varaint="round" page="login" />
                </div>
                <div className="d-flex gap-3 align-items-center mt-3 mx-2">
                    <input
                        type="checkbox"
                        id="rememberMeLogin"
                        name="rememberMeLogin"
                        className={Styles.rememberMe}
                    />
                    <div className="f15 graphik-reg">Remember Me</div>
                </div>
                <Button
                    variant="filled"
                    label="Authorize"
                    color="secondary"
                    size="large"
                    type="button"
                    customClasses="mt-3"
                    onClick={() => onHide()}
                />
            </div>
        </Modal>
    )
}

export default AuthorizationModal