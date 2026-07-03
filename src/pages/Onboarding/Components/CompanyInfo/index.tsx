import { lazy, useEffect, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { toast } from "react-toastify";
import Styles from "./styles.module.scss";
import { useBusiness } from "src/hooks/form/useBusiness";
import { useSearchParams } from "react-router-dom";
import Button from "src/components/common/Button";
import { useIndustry } from "src/hooks/form/useIndustry";
import { CompanySizeEnums } from "src/enums/businessStatus";
import Heading from "src/components/common/Heading";
import { useForm } from "react-hook-form";

const InputField = lazy(() => import("src/components/common/Form/InputField"));

const CompanyInfo = () => {
    const {
        updateBusinessGuestData,
        store: { guestData }
    } = useBusiness(null);

  const { getIndustryForGuest, store: { industries } } = useIndustry();
    const { control, handleSubmit, reset } = useForm({
        defaultValues: {
            name: guestData?.companyData?.name || '',
            phone: guestData?.companyData?.phone || ''
        }
    });

    const [params, setParams] = useSearchParams();
    const planId = params.get('planId') || '';
    const businessId = params.get('businessId') || '';
    const [formData, setFormData] = useState({
        industryId: guestData?.companyData?.industryId || '',
        size: guestData?.companyData?.size || '',
        country: guestData?.companyData?.country || ''
    });

    // Sync form with guestData when it changes
    useEffect(() => {
        reset({
            name: guestData?.companyData?.name || '',
            phone: guestData?.companyData?.phone || ''
        });
        setFormData({
            industryId: guestData?.companyData?.industryId || '',
            size: guestData?.companyData?.size || '',
            country: guestData?.companyData?.country || ''
        });
    }, [guestData, reset]);

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name]: value
        }));
    };

  const onSubmit = (data: any) => {
    if(!formData.industryId || !formData.size || !formData.country){
      return toast.error("Select All Fields")
    }
    let bodyData = {
      ...data,
      ...formData
    }
    const updatedGuestData = { ...guestData, companyData: bodyData };
    updateBusinessGuestData(updatedGuestData);
    localStorage.setItem('onboardingGuestData', JSON.stringify(updatedGuestData));
    if (params.get('businessId')) {
        setParams({ step: '3', planId, businessId });
    } else {
        setParams({ step: '3', planId });
    }
  };

    useEffect(() => {
        getIndustryForGuest();
    }, []);

    const updateParamsWithBusinessId = (step, planId) => {
        if (params.get('businessId')) {
            setParams({ step, planId, businessId });
        } else {
            setParams({ step, planId });
        }
    };

    return (
        <div className={`${Styles.signUpMain} ${Styles.dFlexRow}`}>
            {/* <Button
              type="button"
              onClick={() => updateParamsWithBusinessId("1", planId)}
              variant="transparent"
              label='Step Back'
              icon={<IoMdArrowRoundBack />}
              iconLocation='before'
              className="f20 graphik-medium"
              customClasses="c-primary"
            /> */}
            <div className={Styles.w100}>
                <Heading label="Create Account" variant="heading2" className="text-start" />
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className={Styles.signUpForm}>
                        <div className={`${Styles.loginInps_main}`}>
                            <InputField
                                control={control}
                                tag="companyName"
                                type="text"
                                name="name"
                                placeholder="Company Name"
                                color="colored"
                                varaint="round"
                                page="login"
                            />
                        </div>
                        <div className={`${Styles.loginInps_main} mt-3 ${Styles.selectWrapper}`}>
                            <select name="industryId" value={formData.industryId} onChange={handleSelectChange}>
                                <option value="">Select Industry</option>
                                {industries?.map((industry) => (
                                    <option value={industry?._id} key={industry?._id}>{industry?.name}</option>
                                ))}
                            </select>
                            <IoIosArrowDown className={Styles.dropdownIcon} />
                        </div>
                        <div className="d-flex align-items-center justify-content-between">
                            <div className={`${Styles.loginInps_main} mt-3`}>
                                <InputField
                                    control={control}
                                    tag="phoneNumber"
                                    type="number"
                                    name="phone"
                                    placeholder="Phone Number"
                                    color="colored"
                                    varaint="round"
                                    page="login"
                                />
                            </div>
                            <div className={`${Styles.loginInps_main} mt-3 ${Styles.selectWrapper}`}>
                                <select name="size" value={formData.size} onChange={handleSelectChange}>
                                    <option value="">Select Employee Count</option>
                                    <option value={CompanySizeEnums.Small}>1-10</option>
                                    <option value={CompanySizeEnums.Medium}>11-50</option>
                                    <option value={CompanySizeEnums.Large}>51-100</option>
                                </select>
                                <IoIosArrowDown className={Styles.dropdownIcon} />
                            </div>
                        </div>
                        <div className={`${Styles.loginInps_main} mt-3 ${Styles.selectWrapper}`}>
                            <select name="country" value={formData.country} onChange={handleSelectChange}>
                                <option value="">Select Country</option>
                                <option value="USA">USA</option>
                                <option value="UK">UK</option>
                                <option value="Canada">Canada</option>
                            </select>
                            <IoIosArrowDown className={Styles.dropdownIcon} />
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
                        />
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CompanyInfo;