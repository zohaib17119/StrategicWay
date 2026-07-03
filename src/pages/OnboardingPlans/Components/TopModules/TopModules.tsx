import { useState, useEffect } from 'react';
import Styles from '../styles.module.scss';
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button';
import { monthlyPackages } from 'src/constants/OnboardingPlans/OnboardingPlans';
import { useBusiness } from 'src/hooks/form/useBusiness';
import { Alert } from 'react-bootstrap';
import { FaPlus } from 'react-icons/fa6';
import { useAuth } from 'src/hooks/useAuth';
import { domainConfig } from 'src/hooks/useDomainConfig';

interface ItopModules {
    data?: any,
    status?: string
}

const TopModules = ({ data, status }:ItopModules) => {
    const modulesStaticInfo = monthlyPackages?.[2];
    const [loadingStates, setLoadingStates] = useState({}); 
  const { user } = useAuth();
    const { subscribeAddons } = useBusiness(null);

    useEffect(() => {
        setLoadingStates({});
    }, [data]);

    const onSubmit = async (moduleId) => {
        const urlOrigin = window.location.origin;
        setLoadingStates((prevState) => ({ ...prevState, [moduleId]: true }));
        const AccountInfoBodyData = {
            email: user?.email,
            businessId: user?.businessId,
            userId: user?._id,
            successUrl: `${urlOrigin}/my-robi`,
            cancelUrl: `${urlOrigin}/onboarding-plans`,
        };

        try {
            const response = await subscribeAddons(AccountInfoBodyData);
            if (response?.payload?.statusCode === "10000") {
                const MyStripeUrl = response?.payload?.data?.url;
                if (MyStripeUrl) {
                  window.open(MyStripeUrl, '_blank');
                }
            }
        } catch (error) {
            console.error('Failed to submit data:', error);
        } finally {
            setLoadingStates((prevState) => ({ ...prevState, [moduleId]: false })); // Reset loading for the specific button
        }
    };
    const BuyPackage = () =>{ window.open('https://www.stretegic.ai/', '_blank', 'noopener,noreferrer'); }

    return (
        <>
            <div className={`${Styles.mainHeading} my-5`}>
                <div className='px-4 py-3 rounded-lg align-items-center mb-5 mt-4 d-flex justify-content-between' style={{backgroundColor:"var(--Light-blue-bg)",borderRadius:"10px"}}> 
                    <div className='w-75'>
                        <p className='graphik-medium f16'>Need more time with Robi?</p>
                        <p className='graphik-reg f16'>Add additional minutes at $5/minute for ad-hoc consulting requests beyond your plan’s included minutes.</p>
                    </div>
                    <div>
                        <Button
                            type="button"
                            variant="filled"
                            label="Purchase"
                            className="f14 graphik-medium"
                            customClasses="c-white"
                            onClick = {()=>{BuyPackage()}}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-md-9">
                        <div className={Styles.firstHeading}>
                            <Heading
                                label="Robi Departmental Function AI Agents (Optional Add-Ons)"
                                variant="heading4"
                                className="f40 graphik-reg text-center"
                            />
                        </div>
                        <div className={Styles.secondHeading}>
                            <Heading
                                label="Enhance Robi’s Impact Across Specific Departments"
                                variant="heading4"
                                className="f22 graphik-reg text-center"
                            />
                        </div>
                    </div>
                    <div className="col-md-11">
                        <div className={Styles.thirdHeading}>
                            <Heading
                                label={`Further tailor ${domainConfig.brandName} to meet the unique needs of your departments. Each function-based bundle empowers Robi to drive focused outcomes in critical areas.`}
                                variant="heading4"
                                className="f22 graphik-reg text-center"
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className={Styles.mainTable}>
                <div className={Styles.topHeading}>
                    <Heading
                        label="Robi AI Agents"
                        variant="heading1"
                        className="f30 graphik-reg text-start"
                    />
                </div>
                <table className={`${Styles.moduleTable} table `}>
                    <thead>
                        <tr>
                            <th style={{ width: '15%' }}>
                                <Heading
                                    label="Module"
                                    variant="heading4"
                                    className="f18 graphik-reg text-center"
                                />
                            </th>
                            <th style={{ width: '25%' }}>
                                <Heading
                                    label="Description"
                                    variant="heading4"
                                    className="f18 graphik-reg text-center"
                                />
                            </th>
                            <th style={{ width: '40%' }}>
                                <Heading
                                    label="Key Prompts"
                                    variant="heading4"
                                    className="f18 graphik-reg text-center"
                                />
                            </th>
                            <th style={{ width: '20%' }}>
                                <Heading
                                    label="Price/Month"
                                    variant="heading4"
                                    className="f18 graphik-reg text-center"
                                />
                            </th>
                        </tr>
                    </thead>
                    {data?.length === 0 ? (
                        <tbody>
                            <tr>
                            <td colSpan={5} className="text-center">
                                <Alert variant="warning">No data found</Alert>
                            </td>
                            </tr>
                        </tbody>
                        ) : (
                            <tbody>
                                {data.records.map((module, index) => (
                                    <tr key={module._id}>
                                        <td>
                                            <Heading
                                                label={module.name}
                                                variant="heading4"
                                                className="f16 graphik-reg text-center"
                                            />
                                        </td>
                                        <td>
                                            <Heading
                                                label={module.description}
                                                variant="heading4"
                                                className="f16 graphik-reg text-center"
                                            />
                                        </td>
                                        <td>
                                            <Heading
                                                label={module.keyPrompts}
                                                variant="heading4"
                                                className="f16 graphik-reg text-center"
                                            />
                                        </td>
                                        <td>
                                            <div className={Styles.priceTd}>
                                                <Heading
                                                    label={`$${module.price}`}
                                                    variant="heading4"
                                                    className="f16 graphik-medium text-center"
                                                />
                                                <Button
                                                    type="button"
                                                    variant="filled"
                                                    color="primary"
                                                    label={loadingStates[module._id] ? 'Loading...' : 'Add this'}
                                                    className="f14 graphik-medium"
                                                    customClasses="c-white"
                                                    icon={<FaPlus  className='f14' />}
                                                    iconLocation='before'
                                                    isLoading={loadingStates[module._id]}
                                                    onClick={() => onSubmit(module._id)}
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        )
                    }
                </table>
            </div>
        </>
    );
};

export default TopModules;
