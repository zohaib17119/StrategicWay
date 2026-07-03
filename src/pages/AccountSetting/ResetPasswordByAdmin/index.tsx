import { lazy, useEffect } from "react";
import Button from 'src/components/common/Button'
const InputField = lazy(() => import("src/components/common/Form/InputField"));
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));
import Heading from 'src/components/common/Heading';
import { useAuth } from "src/hooks/form/useAuth";
import { useProfile } from "src/hooks/form/useProfile";

import { Col, Row } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useParams } from "react-router-dom";

interface IPasswordResetForm {
    password: string
    confirmPassword: string
}

const ResetPasswordByAdmin = () => {
    const {
        resetPasswordByAdminForm: {
            control,
            handleSubmit,
        },
        resetPasswordByAdmin,
    } = useAuth(null);

    const {
        getUserById,
        store: { profile, status }
    } = useProfile(null, 'others');

    const { id } = useParams();

    useEffect(() => {
        if (id) {
            getUserById(id);
        }
    }, [id]);

    const onSubmit = async (data: IPasswordResetForm) => {
        if (!id) return;
        delete data.confirmPassword
        resetPasswordByAdmin(id, data)
    };

    const getUserFullName = () => {
        if (profile?.firstName || profile?.lastName) {
            return `${profile?.firstName || ''} ${profile?.lastName || ''}`.trim();
        }
        return profile?.email || 'User';
    };

    return (
        <Row>
            <Col md={8}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Heading label="Reset Password" />
                    
                    {/* User Info Card */}
                    <div className="d-flex align-items-center gap-3 p-3 my-3">
                        {status === 'pending' ? (
                            <>
                                <Skeleton circle width={60} height={60} />
                                <div>
                                    <Skeleton width={150} height={20} className="mb-1" />
                                    <Skeleton width={200} height={14} className="mb-1" />
                                    <Skeleton width={120} height={12} />
                                </div>
                            </>
                        ) : profile?._id ? (
                            <>
                                <RenderAvatar
                                    name={getUserFullName()}
                                    image={profile?.profilePicUrl}
                                    size="large"
                                    varaint="round"
                                />
                                <div>
                                    <div className="graphik-medium f18">{getUserFullName()}</div>
                                    {profile?.email && (
                                        <div className="graphik-reg text-muted f14">{profile.email}</div>
                                    )}
                                    {profile?.position && (
                                        <div className="graphik-reg text-muted f12">{profile.position}</div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="graphik-reg text-muted">User not found</div>
                        )}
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
                    <div className="mt-4 text-right">
                        <Button type="submit" label="Change Password" color="secondary" />
                    </div>
                </form>
            </Col>
        </Row>
    );
};

export default ResetPasswordByAdmin;
