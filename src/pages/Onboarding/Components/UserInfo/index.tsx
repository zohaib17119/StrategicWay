import { lazy, useEffect, useState } from 'react';
import Styles from './styles.module.scss';
import { useBusiness } from 'src/hooks/form/useBusiness';
import Button from 'src/components/common/Button';
import { useSearchParams } from 'react-router-dom';
import Heading from 'src/components/common/Heading';
import { useForm } from 'react-hook-form';

const InputField = lazy(() => import('src/components/common/Form/InputField'));

const UserInfo = () => {
    const {
        updateBusinessGuestData,
        verifyUserEmail,
        store: { guestData }
    } = useBusiness(null);

    const { control, handleSubmit, reset } = useForm({
        defaultValues: {
            firstName: guestData?.userData?.firstName || '',
            lastName: guestData?.userData?.lastName || '',
            email: guestData?.userData?.email || '',
            position: guestData?.userData?.position || ''
        }
    });

    const [params, setParams] = useSearchParams();
    const planId = params.get('planId') || '';
    const businessId = params.get('businessId') || '1234';
    const [loading, setLoading] = useState(false);

    // Sync form with guestData when it changes, but only if userData exists
    useEffect(() => {
        if (guestData?.userData) {
            const newValues = {
                firstName: guestData.userData.firstName || '',
                lastName: guestData.userData.lastName || '',
                email: guestData.userData.email || '',
                position: guestData.userData.position || ''
            };
            reset(newValues);
        }
    }, [guestData?.userData, reset]); // Depend only on guestData.userData

    const onSubmit = async (data) => {
        setLoading(true);
        const emailBody = { email: data.email };
        const EmailAndUserInfo = params.get('businessId') ? { ...emailBody, businessId } : emailBody;

        try {
            const { payload } = await verifyUserEmail(EmailAndUserInfo);
            if (payload?.statusCode === '10001') {
                if (params.get('businessId')) {
                    setParams({ step: '1', planId, businessId });
                } else {
                    setParams({ step: '1', planId });
                }
            } else if (payload?.data?.statusCode === '10000') {
                const updatedGuestData = { ...guestData, userData: data };
                updateBusinessGuestData(updatedGuestData);
                localStorage.setItem('onboardingGuestData', JSON.stringify(updatedGuestData));
                if (params.get('businessId')) {
                    setParams({ step: '2', planId, businessId });
                } else {
                    setParams({ step: '2', planId });
                }
            }
        } catch (error) {
            console.error('Failed to submit data:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`${Styles.signUpMain} ${Styles.dFlexRow}`}>
            <div className={Styles.w100}>
                <Heading label="Create Account" variant="heading2" className="text-start" />
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className={Styles.signUpForm}>
                        <div className={`${Styles.loginInps_main}`}>
                            <InputField
                                control={control}
                                tag="firstName"
                                type="text"
                                name="firstName"
                                placeholder="First Name"
                                color="colored"
                                varaint="round"
                                page="login"
                            />
                        </div>
                        <div className={`${Styles.loginInps_main} mt-3`}>
                            <InputField
                                control={control}
                                tag="lastName"
                                type="text"
                                name="lastName"
                                placeholder="Last Name"
                                color="colored"
                                varaint="round"
                                page="login"
                            />
                        </div>
                        <div className={`${Styles.loginInps_main} mt-3`}>
                            <InputField
                                control={control}
                                tag="email onb"
                                type="text"
                                name="email"
                                placeholder="Email Address"
                                color="colored"
                                varaint="round"
                                page="login"
                            />
                        </div>
                        <div className={`${Styles.loginInps_main} mt-3`}>
                            <InputField
                                control={control}
                                tag="position"
                                type="text"
                                name="position"
                                placeholder="Job Title"
                                color="colored"
                                varaint="round"
                                page="login"
                            />
                        </div>
                    </div>
                    <div className="mt-4">
                        <Button
                            type="submit"
                            variant="filled"
                            color="black"
                            label="Next"
                            size="large"
                            className="f20 graphik-medium"
                            customClasses="w-84 c-white"
                            isLoading={loading}
                        />
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserInfo;