import { useEffect, useState } from 'react';
import styles from './styles.module.scss';
import ModuleCards from './ModuleCards';
import { useSearchParams } from 'react-router-dom';
import { useBusiness } from 'src/hooks/form/useBusiness';
import Button from 'src/components/common/Button';
import { toast } from 'react-toastify';
import Heading from 'src/components/common/Heading';
import SkeletonLoading from 'src/components/SkeletonLoading';
import ModuleCardsSkeletonLoader from 'src/components/SkeltonLoaders/ModuleCardsSkeletonLoader';
import { domainConfig } from 'src/hooks/useDomainConfig';

const stretegicModulesSelector = () => {
    const [params, setParams] = useSearchParams();
    const [loading, setLoading] = useState(false);
    const {
        getAllUserAddons,
        addBusinessByUserStep1,
        updateBusinessGuestData,
        store: { guestData, userAddons, status }
    } = useBusiness(null);

    const businessId = params.get('businessId') || '1234';
    const planId = guestData?.planId || "";
    const [selectedFocus, setSelectedFocus] = useState(guestData?.focus || []);

    const staticModule = {
        id: 'static-brand-culture',
        name: 'Brand Culture',
        description: "Drive brand growth and market dominance with Robi's real-time data insights and instant strategic execution tailored to your brand goals."
    };

    useEffect(() => {
        getAllUserAddons();
    }, []);

    useEffect(() => {
        if (guestData?.focus && guestData.focus.length > 0) {
            setSelectedFocus(guestData.focus);
        }
    }, [guestData?.focus]);

    const toggleSelect = (card) => {
        if (card._id === staticModule.id) {
            toast.info('This addon is already included in your plan.');
            return;
        }

        setSelectedFocus((prevSelected) =>
            prevSelected.some((item) => item.id === card._id)
                ? prevSelected.filter((item) => item.id !== card._id)
                : [...prevSelected, { id: card._id, name: card.name }]
        );
    };

    const updateParamsWithBusinessId = (step, planId) => {
        if (params.get('businessId')) {
            setParams({ step, planId, businessId });
        } else {
            setParams({ step, planId });
        }
    };

    const onSubmit = async () => {
        const urlOrigin = window.location.origin;
        setLoading(true);

        const updatedGuestData = { ...guestData, focus: selectedFocus };
        updateBusinessGuestData(updatedGuestData);
        localStorage.setItem('onboardingGuestData', JSON.stringify(updatedGuestData));

     

        const baseAccountInfoBodyData = {
            planId: guestData?.planId,
            userData: {
                firstName: guestData?.userData?.firstName,
                lastName: guestData?.userData?.lastName,
                email: guestData?.userData?.email,
                position: guestData?.userData?.position,
            },
            businessData: {
                name: guestData?.companyData?.name,
                industryId: guestData?.companyData?.industryId,
                size: guestData?.companyData?.size,
                primaryContact: {
                    name: guestData?.userData?.firstName,
                    email: guestData?.userData?.email,
                    phone: guestData?.companyData?.phone,
                },
            },
            addons: selectedFocus,
            successUrl: `${urlOrigin}/auth/onboarding?step=4`,
            cancelUrl: `${urlOrigin}/auth/onboarding?step=3&planId=${planId}`,
        };
    
        const AccountInfoBodyData = params.get('businessId') ? { ...baseAccountInfoBodyData, businessId }: baseAccountInfoBodyData;

        try {
            const response = await addBusinessByUserStep1(AccountInfoBodyData);
            if (response?.payload?.statusCode === "10001") {
                updateParamsWithBusinessId("1", planId);
            } else if (response?.payload?.data?.status === 200) {
                const stripeUrl = response?.payload?.data?.data?.url;
                window.location.href = stripeUrl;
            }
        } catch (error) {
            console.error('Failed to submit data:', error);
            updateParamsWithBusinessId("1", planId);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`${styles.signUpMain} ${styles.dFlexRow}`}>
            {/* <Button
              type="button"
              onClick={() => updateParamsWithBusinessId("2", planId)}
              variant="transparent"
              label="Step Back"
              icon={<IoMdArrowRoundBack />}
              iconLocation='before'
              className="f20 graphik-medium"
              customClasses="c-primary"
            /> */}
            <div className={styles.w100}>
                <Heading
                    label={`What are you hoping to achieve with ${domainConfig.brandName}?`}
                    variant="heading2"
                    className="text-start mb-2"
                />
                <div className={styles.page}>
                    <SkeletonLoading loaded={status === "pending" ? false : true} loader={<ModuleCardsSkeletonLoader />}>
                        <div className={styles.cardGrid}>
                            <ModuleCards
                                key={staticModule.id}
                                title={staticModule.name}
                                description={staticModule.description}
                                selected={true}
                                onSelect={() => toggleSelect({ _id: staticModule.id })}
                            />
                            {Array.isArray(userAddons) ? (
                                userAddons.map((card) => (
                                    <ModuleCards
                                        key={card._id}
                                        title={card.name}
                                        description={card.description}
                                        selected={selectedFocus.some((item) => item.id === card._id)}
                                        onSelect={() => toggleSelect(card)}
                                    />
                                ))
                            ) : (
                                <p>No addons available</p>
                            )}
                        </div>
                    </SkeletonLoading>
                    <div>
                        <Button
                            type="button"
                            variant="filled"
                            color="black"
                            label="Done"
                            size="large"
                            className="f20 graphik-medium"
                            customClasses="c-white"
                            onClick={onSubmit}
                            isLoading={loading}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default stretegicModulesSelector;