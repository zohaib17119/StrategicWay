import { lazy, useState } from 'react';
import Styles from './styles.module.scss';
import { useBusinessBundleOnboarding } from 'src/hooks/form/useBusinessBundleOnboarding';
import Button from 'src/components/common/Button';
import Heading from 'src/components/common/Heading';
import businessBundleOnboardingSchema from 'src/schema/businessBundleOnboarding';
import { ValidationError } from 'yup';

const InputField = lazy(() => import('src/components/common/Form/InputField'));

const PersonalInformation = ({ onNextStep }: { onNextStep: () => void }) => {
    const { form } = useBusinessBundleOnboarding();
    const { control, handleSubmit, setError } = form;
    type FormFieldName = Parameters<typeof setError>[0];

    const [loading, setLoading] = useState(false);

    const onSubmit = async (data: unknown) => {
        try {
            await businessBundleOnboardingSchema.step1.validate(data, { abortEarly: false });
        } catch (error: unknown) {
            if (error instanceof ValidationError && error.inner.length) {
                error.inner.forEach((err) => {
                    if (!err.path) return;
                    setError(err.path as FormFieldName, {
                        type: 'validation',
                        message: err.message
                    });
                });
            }
            return;
        }

        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            onNextStep();
        }, 100);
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
                                name="userData.firstName"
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
                                name="userData.lastName"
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
                                name="userData.email"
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
                                name="userData.position"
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
                            color="secondary"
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

export default PersonalInformation;
