import { lazy } from "react";
import { AiOutlineCheckCircle } from "react-icons/ai";
import Button from 'src/components/common/Button'
const InputField = lazy(() => import("src/components/common/Form/InputField"));
import Heading from 'src/components/common/Heading';
import { useAuth } from "src/hooks/useAuth";
import Styles from "./styles.module.scss";
import { Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
interface IPasswordResetForm {
  currentPassword: string
  password: string
  confirmPassword: string
}

const PasswordReset = () => {
  const navigate = useNavigate();
  const { resetPasswordForm: { control, handleSubmit, formState: { errors }, watch }, handleResetOwnPassword, handleLogout, Loading } = useAuth();
  const newPassword = watch("password");
  const confirmNewPassword = watch("confirmPassword");

  const onSubmit = async (data: IPasswordResetForm) => {
    delete data.confirmPassword
    handleResetOwnPassword(data).then((res) => {
      if (res?.statusCode == "10001") return;
      if (res?.statusCode === "10000") {
        handleLogout()
      }
    })
  };

  return (
    <Row>
      <Col md={2}></Col>
      <Col lg={10} xl={8}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Heading label="Reset Password" />
          <p className="my-3 py-2 graphik-reg">
            Your password must meet the following criteria:
          </p>
          <ul className="graphik-reg">
            <li>Minimum of 12 characters</li>
            <li>At least 1 uppercase and 1 lowercase letter</li>
            <li>The password must contain a numeric character</li>
            <li>At least 1 special character</li>
          </ul>
          <div className={`mt-3 d-flex ${Styles.newPassField_main}`}>
            <div>
              <InputField
                control={control}
                type="password"
                name="currentPassword"
                label="Current password"
                color="colored"
                varaint="round"
              />
              <div className="text-right px-3 c-primary">
                <span className="cursor-pointer" onClick={() => navigate('/setting/password-reset')}>Forgot Password?</span>
              </div>
            </div>
          </div>
          <div className={`mt-3 d-flex ${Styles.newPassField_main}`}>
            <InputField
              control={control}
              type="password"
              name="password"
              label="New password"
              color="colored"
              varaint="round"
            />
            {
              !errors?.password && newPassword ?
                <span className={Styles.chkIcon_pass}>
                  <AiOutlineCheckCircle />
                </span>
                : ''
            }
          </div>
          <div className={`mt-3 d-flex ${Styles.newPassField_main}`}>
            <InputField
              control={control}
              type="password"
              name="confirmPassword"
              label="Confirm password"
              color="colored"
              varaint="round"
            />
            {
              !errors?.confirmPassword && confirmNewPassword ?
                <span className={Styles.chkIcon_pass}>
                  <AiOutlineCheckCircle />
                </span>
                : ''
            }
          </div>
          <div className="mt-4 text-right">
            <Button isLoading={Loading === "pending" ? true : false} disable={Loading === "pending" ? true : false} type="submit" label="Change Password" color="secondary" />
          </div>
        </form>
      </Col>
    </Row>
  );
};

export default PasswordReset;
