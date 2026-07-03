import { lazy, useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import Button from "src/components/common/Button";
const FileUploader = lazy(() => import("src/components/common/Form/FileUploader"))
const InputField = lazy(() => import("src/components/common/Form/InputField"));
import Heading from 'src/components/common/Heading'
import globalStyles from 'src/global.module.scss'
import { useBusiness } from 'src/hooks/form/useBusiness'
import { IImageDimension, ILocation } from 'src/types/global'
import uploadToCloudinary from 'src/utils/cloudinary'
import { getImageDimension } from 'src/utils/getImageDimension'
import { useAuth } from "src/hooks/useAuth";
import { HiMiniXMark } from 'react-icons/hi2'
import ControlledLocationField from 'src/components/common/Form/ControlledLocationFIeld';
const CommonModal = lazy(() => import("src/components/Modals/CommonModal"));

interface IBusinessStep {
    control: any,
    location: ILocation,
    setLocation: (param: ILocation) => void
    locationInpVal: any
    setValue: any
}
const BusinessStep = ({ control, location, setLocation, locationInpVal, setValue }: IBusinessStep) => {

    const {
        getBusinessDetails,
        updateBusinessLogo,
        store: { business }
    } = useBusiness(null)


    const [selectedFile, setSelectedFile] = useState(null)
    const [UpdateLogo, setUpdateLogo] = useState(false)
    const [businessLogo, setBusinessLogo] = useState('')
    const { user: authUser } = useAuth()

    const [ShowLogoSizeErrModal, setShowLogoSizeErrModal] = useState(false)

    useEffect(() => {
        getBusinessDetails()
    }, [])

    useEffect(() => {
        if (business?.location) {
            setLocation({ ...business?.location })
        }
        if (business?.logo) {
            setBusinessLogo(business?.logo)
        }
    }, [business])

    const onLogoUpload = async () => {
        if (!selectedFile?.name) return
        // @ts-ignore //width height error
        const { width, height }: IImageDimension = await getImageDimension(selectedFile)
        if (width !== 300 || height !== 300) {
            return setShowLogoSizeErrModal(true)
        }
        const response = await uploadToCloudinary(selectedFile, `business/${authUser.businessId}/user/${authUser._id}/business-logo`)
        if (response) {
            const res = await updateBusinessLogo(business?._id, { logo: response.url })
            if (res?.payload?.statusCode === "10000") {
                setSelectedFile(null)
                setUpdateLogo(false)
                getBusinessDetails()
            }
        }
    }

    return (
        <>
            <div className={`${globalStyles.cardboxshadowqa} my-3`}>
                <Heading label='General' variant='heading3' customClasses='pb-0' />
                <hr />
                <form>
                    <Col md={6}>
                        <InputField control={control} name="name" label="Business Name" varaint='round' />
                    </Col>
                </form>
            </div>
            <div className={`${globalStyles.cardboxshadowqa} my-3`}>
                <Heading label='Business address' variant='heading3' customClasses='pb-0' />
                <hr />
                <Col md={6}>
                    <ControlledLocationField
                        locationObj={location}
                        setLocationObj={setLocation}
                        variant='round'
                        control={control}
                        name="location"
                        value={locationInpVal}
                        setValue={setValue}
                    />
                </Col>
            </div>

            <div className={`${globalStyles.cardboxshadowqa} my-3`}>
                <Heading label='Brand Assets' variant='heading3' customClasses='pb-0' />
                <hr />
                <Row className='align-items-end'>
                    <Col md={6}>
                        <label className="pb-2"> Business Logo </label>
                        {
                            businessLogo ?
                                <div className='dflexCenter gap-3'>
                                    <img fetchPriority="high" decoding="async"loading="lazy" src={businessLogo} alt="business_logo" style={{ width: '100px' }} />
                                    <Button label={!UpdateLogo ? `Update logo` : 'Cancel'} color='secondary' onClick={() => setUpdateLogo(!UpdateLogo)} />
                                </div>
                                :
                                <Button label='Upload logo' color='secondary' onClick={() => setUpdateLogo(true)} />
                        }
                        {
                            UpdateLogo &&
                            <div className='mt-4'>
                                <FileUploader
                                    getUploadedFile={(e) => {
                                        setSelectedFile(e.target.files[0]);
                                    }}
                                    multiple={false}
                                    acceptExtension={'image/*'}
                                />
                                <p className='mt-2 graphik-light'><span className='graphik-medium'>Note:</span> Only image of size 300x300 pixels is acceptable.</p>
                            </div>
                        }

                    </Col>
                    <Col md={6}>
                        {
                            UpdateLogo && selectedFile?.name ?
                                <div className='p-4'>
                                    <div className="dflexCenter align-items-start gap-2">
                                        <img fetchPriority="high" decoding="async"loading="lazy" src={URL.createObjectURL(selectedFile)} alt="business_logo" style={{ width: '100px' }} />
                                        <span onClick={() => setSelectedFile(null)} className="f30 c-secondary onhover-c-primary cursor-pointer"> <HiMiniXMark /> </span>
                                    </div>
                                    <Button label='Upload' color='secondary' onClick={onLogoUpload} />
                                </div>
                                : ''
                        }

                    </Col>

                    <CommonModal
                        show={ShowLogoSizeErrModal}
                        setShow={(e) => setShowLogoSizeErrModal(e)}
                        Component={
                            <div className='text-center'>
                                <Heading variant='heading3' label='Error' color='secondary' />
                                <Heading variant='heading4' label='Please upload an image that meets the required dimensions of 300x300 pixels.' />
                                <Button label='OK' variant='filled' color='secondary' onClick={() => setShowLogoSizeErrModal(false)} />
                            </div>
                        }
                    />

                    {/* business____ */}
                </Row>
            </div>
        </>
    )
}

export default BusinessStep