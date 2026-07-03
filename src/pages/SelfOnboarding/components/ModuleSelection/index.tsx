import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from 'src/store';
import styles from './styles.module.scss';
import ModuleCards from './ModuleCards';
import { useBusinessSelfOnboarding } from 'src/hooks/form/useBusinessSelfOnboarding';
import Button from 'src/components/common/Button';
import Heading from 'src/components/common/Heading';
import SkeletonLoading from 'src/components/SkeletonLoading';
import ModuleCardsSkeletonLoader from 'src/components/SkeltonLoaders/ModuleCardsSkeletonLoader';
import { domainConfig } from "src/hooks/useDomainConfig";
import { normalizeOnboardingWebsiteUrl } from "src/schema/onboardingWebsiteUrl";

interface SelectedAddon {
    id?: string;
    name?: string;
}

const stretegicModulesSelector = ({ onBackStep }: { onBackStep?: () => void }) => {
    const [params] = useSearchParams();
    const planIdFromUrl = params.get('planId') || '';
    const { getAllAddons, addBussinessDetail, form: { setValue, getValues }, store: { addons, status } } = useBusinessSelfOnboarding();
    const planDetails = useSelector((state: RootState) => state.businessSelfOnboarding?.verifiedPlanDetails);

    const [selectedFocus, setSelectedFocus] = useState<SelectedAddon[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        getAllAddons();
    }, []);

    useEffect(() => {
        setSelectedFocus(getValues('addons') || []);
    }, [getValues]);

    const toggleSelect = (card: { _id?: string; name?: string }) => {
        const currentAddons = (getValues('addons') || []) as SelectedAddon[];
        const isSelected = currentAddons.some((item) => item.id === card._id);

        let updatedAddons: SelectedAddon[];
        if (isSelected) {
            updatedAddons = currentAddons.filter((item) => item.id !== card._id);
        } else {
            updatedAddons = [...currentAddons, { id: card._id, name: card.name }];
        }

        setValue('addons', updatedAddons);
        setSelectedFocus(updatedAddons);
    };

    const onSubmit = async () => {
        setLoading(true);

        const formData = getValues();

        const baseAccountInfoBodyData = {
            planId: planIdFromUrl,
            userData: formData.userData,
            businessData: {
                name: formData.companyData?.name,
                industryId: formData.companyData?.industryId,
                size: formData.companyData?.size,
                phone: formData.companyData?.phone,
                country: formData.companyData?.country,
                logo: formData.companyData?.logo,
                website: normalizeOnboardingWebsiteUrl(formData.companyData?.website),
                primaryContact: {
                    name: formData.userData?.firstName,
                    email: formData.userData?.email,
                    phone: formData.companyData?.phone,
                },
            },
            addons: formData.addons || [],
            successUrl: `${window.location.origin}/auth/self-onboarding/domain-and-password-setup`,
            cancelUrl: `${window.location.origin}/auth/self-onboarding?planId=${planIdFromUrl}`,
        };

        try {
            const response = await addBussinessDetail(baseAccountInfoBodyData);
            setLoading(false);
            const responseData = response?.payload
            console.log(responseData,"responseData")
            if (responseData?.statusCode === "10000" && responseData?.data?.checkoutSession?.url) {
                window.location.href = responseData?.data?.checkoutSession?.url;
            }
        } catch (error) {
            setLoading(false);
            console.error('Error submitting form:', error);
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
                            {(() => {
                                const apiList = Array.isArray(addons) ? addons : [];
                                const sortedAddons = [...apiList].sort(
                                    (a: { sequence?: number }, b: { sequence?: number }) =>
                                        (a.sequence ?? 999) - (b.sequence ?? 999)
                                );
                                const hasPlan = !!planDetails;
                                const displayCards = hasPlan
                                    ? [{ _id: 'selected-plan', name: planDetails!.name, description: planDetails!.description, isPlan: true }, ...sortedAddons]
                                    : sortedAddons;
                                return displayCards.length > 0 ? (
                                    displayCards.map((card: { _id: string; name?: string; description?: string; isPlan?: boolean }) => (
                                        <ModuleCards
                                            key={card._id}
                                            title={card.name ?? ''}
                                            description={card.description ?? ''}
                                            selected={card.isPlan === true || selectedFocus.some((item: { id?: string }) => item.id === card._id)}
                                            onSelect={card.isPlan ? () => {} : () => toggleSelect(card)}
                                        />
                                    ))
                                ) : (
                                    <p>No addons available</p>
                                );
                            })()}
                        </div>
                    </SkeletonLoading>
                    <div className="d-flex gap-2">  
                        <div className="mt-3 w-25">
                            <Button
                                type="button"
                                variant="outlined"
                                label="Back"
                                size="large"
                                className="f20 graphik-medium mb-3"
                                customClasses="w-84 m-0"
                                onClick={() => onBackStep?.()}
                            />
                        </div>
                        <div className="mt-3 w-75">
                            <Button
                                type="button"
                                variant="filled"
                                color="secondary"
                                label="Done"
                                size="large"
                                className="f20 graphik-medium"
                                customClasses="w-100 m-0 c-white"
                                onClick={onSubmit}
                                isLoading={loading}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default stretegicModulesSelector;