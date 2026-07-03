import { lazy, useEffect, useState } from "react";
import Button from 'src/components/common/Button'
const InputField = lazy(() => import("src/components/common/Form/InputField"));
import Heading from 'src/components/common/Heading';
import { useAuth } from "src/hooks/form/useAuth";

import { Col, Row } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

interface IPasswordResetForm {
    password: string
    confirmPassword: string
}

const BulkResetPassword = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const userIds: string[] = location.state?.userIds || [];

    const {
        bulkResetPasswordForm: {
            control,
            handleSubmit,
        },
        bulkPasswordReset,
    } = useAuth(null);

    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (userIds.length === 0) {
            navigate('/setting/users');
        }
    }, []);

    const onSubmit = async (data: IPasswordResetForm) => {
        if (userIds.length === 0) return;
        setIsSubmitting(true);
        try {
            const result = await bulkPasswordReset(userIds, data.password);
            if (result?.payload?.statusCode === "10000") {
                navigate('/setting/manage-users');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Row>
            <Col md={8}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Heading label="Bulk Reset Password" />
                    
                    {/* Selected Users Count */}
                    <div className="my-3 p-3 bg-light rounded-3">
                        <p className="graphik-medium f16 mb-0">
                            Resetting password for <span className="c-primary">{userIds.length}</span> user{userIds.length > 1 ? 's' : ''}
                        </p>
                    </div>

                    <p className="my-3 py-2 graphik-reg">
                        Password must meet the following criteria:{" "}
                    </p>
                    <ul className="graphik-reg">
                        <li>Minimum of 12 characters</li>
                        <li>At least 1 uppercase and 1 lowercase letter</li>
                        <li>The password must contain a numeric character</li>
                        <li>At least 1 special character</li>
                    </ul>
                    <div className={`mt-3`}>
                        <Col md={12}>
                            <InputField
                                control={control}
                                type="password"
                                name="password"
                                label="New password"
                                color="colored"
                                varaint="round"
                            />
                        </Col>
                    </div>
                    <Col md={12}>
                        <InputField
                            control={control}
                            type="password"
                            name="confirmPassword"
                            label="Confirm password"
                            color="colored"
                            varaint="round"
                        />
                    </Col>
                    <div className="mt-4 d-flex gap-3">
                        <Button 
                            type="button" 
                            label="Cancel" 
                            color="black" 
                            variant="transparent"
                            onClick={() => navigate('/setting/manage-users')}
                        />
                        <Button 
                            type="submit" 
                            label="Reset Passwords" 
                            color="secondary" 
                            isLoading={isSubmitting}
                            disable={isSubmitting || userIds.length === 0}
                        />
                    </div>
                </form>
            </Col>
        </Row>
    );
};

export default BulkResetPassword;
