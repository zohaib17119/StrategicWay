import { lazy, useEffect, useState } from "react";
import { Controller } from "react-hook-form";
import Styles from "./styles.module.scss";
import { useIndustry } from "src/hooks/form/useIndustry";
import { useBusinessSelfOnboarding } from "src/hooks/form/useBusinessSelfOnboarding";
import Heading from "src/components/common/Heading";
import Button from "src/components/common/Button";
import businessSelfOnboardingSchema from "src/schema/businessSelfOnboarding";
import { normalizeOnboardingWebsiteUrl } from "src/schema/onboardingWebsiteUrl";
import FileUploader from "src/components/common/Form/FileUploader";
import SelectOne, { ISelectOneOption } from "src/components/common/Form/SelectOne";
import uploadToCloudinary from "src/utils/cloudinary";
import { toast } from "react-toastify";
import { HiMiniXMark } from "react-icons/hi2";
import { ValidationError } from "yup";

const InputField = lazy(() => import("src/components/common/Form/InputField"));
const CommonModal = lazy(() => import("src/components/Modals/CommonModal"));

const SIZE_OPTIONS: ISelectOneOption[] = [
  { _id: "1-9", title: "1-9" },
  { _id: "10-49", title: "10-49" },
  { _id: "50-199", title: "50-199" },
  { _id: "200-499", title: "200-499" },
  { _id: "500-4999", title: "500-4999" },
  { _id: "5000-9999", title: "5000-9999" },
  { _id: "10000-49999", title: "10000-49999" },
  { _id: "50000-99999", title: "50000-99999" },
  { _id: "100,000+", title: "100,000+" },
];

const COUNTRY_OPTIONS: ISelectOneOption[] = [
  { _id: "USA", title: "USA" },
  { _id: "UK", title: "UK" },
  { _id: "Canada", title: "Canada" },
];

const MAX_LOGO_SIZE_BYTES = 5 * 1024 * 1024;

const CompanyInformation = ({ onNextStep, onBackStep }: { onNextStep: () => void; onBackStep?: () => void }) => {
    const { getAllIndustriesPublicly, store: { industries } } = useIndustry();
    const { form } = useBusinessSelfOnboarding();
    const { control, handleSubmit, setValue, getValues, setError, clearErrors } = form;
    type FormFieldName = Parameters<typeof setError>[0];
    const [loading, setLoading] = useState(false);
    const [logoUploading, setLogoUploading] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [showLogoSizeErrModal, setShowLogoSizeErrModal] = useState(false);

    useEffect(() => {
        getAllIndustriesPublicly();
    }, []);

    const onLogoUpload = async () => {
        if (!selectedFile?.name) return;
        if (selectedFile.size > MAX_LOGO_SIZE_BYTES) {
            setShowLogoSizeErrModal(true);
            return;
        }
        setLogoUploading(true);
        try {
            const response = await uploadToCloudinary(
                selectedFile,
                `self-onboarding/business-logo/${Date.now()}_${selectedFile.name}`
            );
            if (response?.url) {
                setValue("companyData.logo", response.url);
                clearErrors("companyData.logo");
                setSelectedFile(null);
            }
        } catch {
            toast.error("Failed to upload logo. Please try again.");
        } finally {
            setLogoUploading(false);
        }
    };

    const onSubmit = async (data: unknown) => {
        // Validate only step 2 fields using yup schema
        try {
            await businessSelfOnboardingSchema.step2.validate(data, { abortEarly: false });
            const raw = getValues("companyData.website");
            setValue( "companyData.website", typeof raw === "string" ? normalizeOnboardingWebsiteUrl(raw) : "" );
        } catch (error: unknown) {
            // Set errors on fields to show them below inputs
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

        // Form values already in form state, just move to next step
        setTimeout(() => {
            setLoading(false);
            onNextStep(); // Move to next step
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
                                name="companyData.name"
                                tag="companyName"
                                type="text"
                                placeholder="Company Name"
                                color="colored"
                                varaint="round"
                                page="login"
                            />
                        </div>
                        <div className={`${Styles.loginInps_main} mt-3 ${Styles.selectWrapper}`}>
                            <Controller
                                name="companyData.industryId"
                                control={control}
                                render={({ field, fieldState: { error } }) => {
                                    const industryOptions: ISelectOneOption[] = (industries ?? []).map((i) => ({ _id: i._id, title: i.name }));
                                    return (
                                        <>
                                            <SelectOne
                                                options={industryOptions}
                                                value={field.value ? industryOptions.find((o) => o._id === field.value) ?? null : null}
                                                onChange={(opt: ISelectOneOption | null) => field.onChange(opt?._id ?? null)}
                                                placeholder="Select Industry"
                                                variant="round"
                                                size="large"
                                                customClasses="onboardingSelect"
                                            />
                                            {error && (
                                                <p className="c-red f16" style={{ marginTop: '5px' }}>
                                                    {error.message}
                                                </p>
                                            )}
                                        </>
                                    );
                                }}
                            />
                        </div>
                        <div className={`${Styles.selectWrapperMid} d-flex align-items-center justify-content-between`}>
                            <div className={`${Styles.loginInps_main} mt-3`}>
                                <InputField
                                    control={control}
                                    name="companyData.phone"
                                    tag="phoneNumber"
                                    type="number"
                                    placeholder="Phone Number"
                                    color="colored"
                                    varaint="round"
                                    page="login"
                                />
                            </div>
                            <div className={`${Styles.loginInps_main} mt-3 ${Styles.selectWrapper}`}>
                                <Controller
                                    name="companyData.size"
                                    control={control}
                                    render={({ field, fieldState: { error } }) => (
                                        <>
                                            <SelectOne
                                                options={SIZE_OPTIONS}
                                                value={field.value ? SIZE_OPTIONS.find((o) => o._id === field.value) ?? null : null}
                                                onChange={(opt: ISelectOneOption | null) => field.onChange(opt?._id ?? null)}
                                                placeholder="Employee Count"
                                                variant="round"
                                                size="large"
                                                customClasses="onboardingSelect"
                                            />
                                            {error && (
                                                <p className="c-red f16" style={{ marginTop: '5px' }}>
                                                    {error.message}
                                                </p>
                                            )}
                                        </>
                                    )}
                                />
                            </div>
                        </div>
                        <div className={`${Styles.loginInps_main} mt-3 ${Styles.selectWrapper}`}>
                            <Controller
                                name="companyData.country"
                                control={control}
                                render={({ field, fieldState: { error } }) => (
                                    <>
                                        <SelectOne
                                            options={COUNTRY_OPTIONS}
                                            value={field.value ? COUNTRY_OPTIONS.find((o) => o._id === field.value) ?? null : null}
                                            onChange={(opt: ISelectOneOption | null) => field.onChange(opt?._id ?? null)}
                                            placeholder="Select Country"
                                            variant="round"
                                            size="large"
                                            customClasses="onboardingSelect"
                                        />
                                        {error && (
                                            <p className="c-red f16" style={{ marginTop: '5px' }}>
                                                {error.message}
                                            </p>
                                        )}
                                    </>
                                )}
                            />
                        </div>
                        <div className={`${Styles.loginInps_main} mt-3`}>
                            <InputField
                                control={control}
                                name="companyData.website"
                                tag="websiteUrl"
                                type="text"
                                placeholder="Website URL (e.g. https://example.com)"
                                color="colored"
                                varaint="round"
                                page="login"
                            />
                        </div>
                        <div className={`${Styles.loginInps_main} mt-4`}>
                            <Controller
                                name="companyData.logo"
                                control={control}
                                render={({ field, fieldState: { error } }) => (
                                    <div className={Styles.logoUploadSection}>
                                        {field.value ? (
                                            <div className={Styles.logoPreviewRow}>
                                                <img fetchPriority="high" decoding="async" loading="lazy" src={field.value} alt="Company logo" className={Styles.logoImg} />
                                                <span onClick={() => setValue("companyData.logo", "")} className={Styles.removeFileIcon} aria-label="Remove logo"><HiMiniXMark /></span>
                                            </div>
                                        ) : selectedFile?.name ? (
                                            <>
                                                <div className={Styles.logoPreviewUpload}>
                                                    <div className={Styles.logoPreviewWithRemove}>
                                                        <img fetchPriority="high" decoding="async" loading="lazy" src={URL.createObjectURL(selectedFile)} alt="Preview" className={Styles.logoImg} />
                                                        <span onClick={() => setSelectedFile(null)} className={Styles.removeFileIcon} aria-hidden="true"><HiMiniXMark /></span>
                                                        <Button label="Upload" color="secondary" onClick={onLogoUpload} isLoading={logoUploading} />
                                                    </div>
                                                </div>
                                                {error && <p className="c-red f16 mb-2">{error.message}</p>}
                                            </>
                                        ) : (
                                            <div className={Styles.logoUploadFlow}>
                                                <FileUploader
                                                    getUploadedFile={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                        const file = e?.target?.files?.[0];
                                                        if (!file) return;
                                                        if (file.size > MAX_LOGO_SIZE_BYTES) {
                                                            setShowLogoSizeErrModal(true);
                                                            e.target.value = "";
                                                            return;
                                                        }
                                                        setSelectedFile(file);
                                                    }}
                                                    multiple={false}
                                                    acceptExtension="image/*"
                                                    labelOftheButton="Company logo"
                                                />
                                                <p className="mt-2 graphik-light f14"><span className="graphik-medium">Note:</span> Image must be less than 5 MB.</p>
                                                {error && <p className="c-red f16 mb-2">{error.message}</p>}
                                            </div>
                                        )}
                                        <CommonModal
                                            show={showLogoSizeErrModal}
                                            setShow={setShowLogoSizeErrModal}
                                            Component={
                                                <div className="text-center">
                                                    <Heading variant="heading3" label="Error" color="secondary" />
                                                    <Heading variant="heading4" label="Please upload an image that is less than 5 MB." />
                                                    <Button label="OK" variant="filled" color="secondary" onClick={() => setShowLogoSizeErrModal(false)} />
                                                </div>
                                            }
                                        />
                                    </div>
                                )}
                            />
                        </div>
                    </div>
                    <div className="d-flex gap-2">
                        <div className="mt-3 w-25">
                            <Button
                                type="button"
                                variant="outlined"
                                label="Back"
                                size="large"
                                className="f20 graphik-medium"
                                customClasses="w-84 m-0"
                                onClick={() => onBackStep?.()}
                            />
                        </div>
                        <div className="mt-3 w-75">
                            <Button
                                type="submit"
                                variant="filled"
                                color="secondary"
                                label="Next"
                                size="large"
                                className="f20 graphik-medium"
                                customClasses="w-84 m-0 c-white"
                                isLoading={loading}
                                />
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CompanyInformation;