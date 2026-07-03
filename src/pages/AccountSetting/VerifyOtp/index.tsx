import { lazy, useState } from "react";
import { useAuth } from "src/hooks/useAuth";
import { Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
const OtpInputComponent = lazy(() => import("src/components/OtpInputComponent"));
import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';

const VerifyOtp = () => {
    const navigate = useNavigate();
    const { OTPStatus, user, forgetPasswordForm, handleForgetPassword } = useAuth();
    const [otp, setOtp] = useState("");
    const [showError, setShowError] = useState(false);

    const onSubmit = () => {

    };
    const resendOtp = () => {
        const payload = {
            email: user?.email,
        };
        handleForgetPassword(payload).then((res: any) => {
            if (res?.statusCode == "10001") return;
            forgetPasswordForm.reset();
            if (location.pathname !== "/setting/otp") {
                navigate("/auth/otp", {
                    state: {
                        userInfo: {
                            ...res.data,
                            from: "forgot-password",
                        },
                    },
                });
            }

        });
    };

    return (
        <Row>
            <Col md={10}>
                <Heading label="Verify OTP" variant="heading1" />
                <p>We have sent you an email containing 6 digit</p>
                <p>verification code. Please enter the code</p>
                <div className="mt-3">
                    <OtpInputComponent
                        otp={otp}
                        setOtp={setOtp}
                        inpLength={6}
                    />
                    {
                        showError && otp?.length !== 6 ?
                            <p className="c-secondary mb-3">Please enter full OTP</p>
                            :
                            ''
                    }
                    <Button
                        variant="filled"
                        color="secondary"
                        label="Verify"
                        disable={OTPStatus === "pending" ? true : false}
                        isLoading={OTPStatus === "pending" ? true : false}
                        onClick={onSubmit}
                        className="f20 graphik-medium my-3"

                    />
                    <p>
                        Didn&lsquo;t received Code ?
                        <span className="c-secondary mx-2 cursor-pointer" onClick={resendOtp}>
                            Resend
                        </span>
                    </p>
                </div>
            </Col>
        </Row>
    );
};

export default VerifyOtp;
