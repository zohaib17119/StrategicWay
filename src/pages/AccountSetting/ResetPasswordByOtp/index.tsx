import { lazy, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "src/hooks/useAuth";
import { ToastContainer } from "react-toastify";
import { Col, Row } from "react-bootstrap";

import Button from 'src/components/common/Button'
const InputField = lazy(() => import("src/components/common/Form/InputField"));
import Heading from 'src/components/common/Heading';

const ResetPasswordByOtp = () => {
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const token = params.get('token')
    const { ResetPassword, OTPStatus, handleLogout, resetPasswordForm: { control, handleSubmit } } = useAuth()

    const onSubmit = async (body) => {
        if (body && body?.password !== "") {
            const payload = {
                newPassword: body?.password,
                token: token,
            };
            ResetPassword(payload).then((res) => {
                if (res?.statusCode == "10001") return;
                if (res?.statusCode === "10000") {
                    if (location.pathname === '/setting/new-password' && res?.statusCode !== "10001") {
                        handleLogout()
                    }
                    else if (location.pathname === '/setting/new-password' && res?.statusCode === "10001") {
                        navigate('/setting/otp')
                    }
                    else if (location.pathname === '/auth/resetPassword' && res?.statusCode === "10001") {
                        return;
                    }
                    else if (location.pathname === '/auth/resetPassword' && res?.statusCode !== "10001") {
                        navigate("/auth/login");
                    } else {
                        return
                    }
                }
            })

        }
    };

    useEffect(() => {
        if (!token) return navigate('/setting')
    }, [token])


    return (
        <Row>
            <Col md={2}></Col>
            <Col lg={10} xl={8}>
                <Heading label="Reset Password" variant="heading1" />
                <p className="my-3 py-2 graphik-reg">
                    Your password must meet the following criteria:{" "}
                </p>
                <ul className="graphik-reg">
                    <li>Minimum of 12 characters</li>
                    <li>At least 1 uppercase and 1 lowercase letter</li>
                    <li>The password must contain a numeric character</li>
                    <li>At least 1 special character</li>
                </ul>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-4">
                    <div className="my-3">
                        <InputField
                            control={control}
                            type="password"
                            name="password"
                            label="New password"
                            color="colored"
                            varaint="round"
                        />
                    </div>
                    <div className="my-3">
                        <InputField
                            control={control}
                            type="password"
                            name="confirmPassword"
                            label="Confirm password"
                            color="colored"
                            varaint="round"
                        />
                    </div>
                    <div className="my-3 pt-3 dflexCenter justify-content-end">
                        <Button
                            type='submit'
                            variant="filled"
                            color="secondary"
                            label="Reset"
                            disable={OTPStatus === "pending"}
                            isLoading={OTPStatus === "pending"}
                            className="f20 graphik-medium"
                        />
                    </div>
                </form>
            </Col>
            <ToastContainer />
        </Row>
    );
};

export default ResetPasswordByOtp;
