import { useEffect, useState, lazy } from 'react'
import Heading from 'src/components/common/Heading'
import { Col, Row } from 'react-bootstrap'
import Button from "src/components/common/Button";
import { HiOutlineChevronLeft } from 'react-icons/hi'
import Styles from './styles.module.scss'
import BusinessStep from './BusinessStep'
import EmployeeStep from './EmployeeStep'
import EmployeeImportSummary from './EmployeeImportSummary'
import SetupRole from './SetupRole'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useBusiness } from 'src/hooks/form/useBusiness'
import { BusinessStatus } from 'src/enums/businessStatus'
import EndMessage from './EndMessage'
import './hoverArrowButton.css';
import { ILocation } from 'src/types/global'
import SendInvite from './SendInvite'
import { toast } from 'react-toastify'
const CommonModal = lazy(() => import("src/components/Modals/CommonModal"));
import { useAuth } from 'src/hooks/useAuth'
const ManageBusiness = () => {

    const [searchParams, setSearchParams] = useSearchParams();
  const {  user } = useAuth();

    const {
        form: {
            control,
            watch,
            setValue
        },
        updateBusinessStatus,
        updateBusinessInfobyAdmin,
        store: { updatedUsersListArr, deletedUsersListArr, users, total, business }
    } = useBusiness(null)

    const navigate = useNavigate()
    const [showBackModal, setShowBackModal] = useState(false)

    const paramStep = Number(searchParams.get('step'))

    const locationInpVal = watch("location");

    const [location, setLocation] = useState<ILocation>({
        type: "Point",
        coordinates: [0, 0],
        formattedAddress: "",
        street: "",
        zipcode: "",
        city: "",
        state: "",
        country: "",
    });

    const onNext = async () => {
        if (paramStep === 1) {
            if (locationInpVal !== undefined && locationInpVal !== location.formattedAddress) return null
            const data = {
                name: watch('name', ''),
                location: location,
            }
            if (data?.name.trim().length < 3) {
                toast.error("Enter min 3 characters in Business Name")
            } else {
                updateBusinessInfobyAdmin(data).then(() => {
                    setSearchParams(`step=${paramStep + 1}`)
                })
            }
        }
        else if (paramStep === 6) {
            if (typeof user?.businessId === 'string')
                await updateBusinessStatus(user?.businessId, { businessStatus: BusinessStatus.active })
        }
        else {
            setSearchParams(`step=${paramStep + 1}`)
        }

    }

    const onBack = () => {

        if (paramStep === 1) {
            navigate('/setting');
        } else {
            setSearchParams(`step=${paramStep - 1}`)
        }
    }
    const onBackToSetting = () => {
        if (paramStep === 1) {
            navigate('/setting');
        }
        else if (paramStep === 3 && (updatedUsersListArr?.length || deletedUsersListArr?.length || users?.length)) {
            setShowBackModal(true)
        }
        else {
            setSearchParams(`step=${paramStep - 1}`);
        }
    };

    useEffect(() => {
        if (!paramStep)
            setSearchParams(`step=${1}`)
    }, [])

    return (
        <div>
            <Row>
                <Col xl={3}>
                    <div className='dflexCenter mb-4 gap-2'>
                        <span className='f24 arrow-icon' onClick={onBackToSetting} >
                            <HiOutlineChevronLeft />
                        </span>
                        <Heading
                            label={paramStep === 1 ? 'Business Info' : paramStep === 2 ? 'Import Users' : paramStep === 3 ? 'Summary' : paramStep === 4 ? 'Invite Users' : 'Setup Roles'}
                            variant='heading2'
                        />
                    </div>
                </Col>
                <Col xl={5} md={7}>
                    <div className={`mb-4 ${Styles.stepperHeadingMain}`}>
                        <div className={Styles.stepper_Step}>
                            <p className='f22'>Business</p>
                            <span className={`${paramStep === 1 ? Styles.activeStep : ''} dflexCenter justify-content-center`}>1</span>
                        </div>
                        <div className={Styles.stepper_Step}>
                            <p className='f22'>Users</p>
                            <span className={`${(paramStep === 2 || paramStep === 3 || paramStep === 4) ? Styles.activeStep : ''} dflexCenter justify-content-center`}>2</span>
                        </div>
                        <div className={Styles.stepper_Step}>
                            <p className='f22'>Roles</p>
                            <span className={`${paramStep === 5 ? Styles.activeStep : ''} dflexCenter justify-content-center`}>3</span>
                        </div>
                    </div>
                </Col>
                <Col xl={4} md={5} className='p-0'>
                    <div className='mb-2 text-right d-flex justify-content-end'>
                        <Button label='Back' color='grey' onClick={onBack} />
                        <Button label={`${paramStep === 6 ? "Done" : 'Next'}`} color='secondary' onClick={onNext} size='smallBtn' />
                    </div>
                </Col>
            </Row>
            {
                paramStep === 1 ?
                    <BusinessStep
                        control={control}
                        location={location}
                        setLocation={setLocation}
                        locationInpVal={locationInpVal}
                        setValue={setValue}
                    />
                    : ''
            }
            {
                paramStep === 2 ?
                    <EmployeeStep />
                    : ''
            }
            {
                paramStep === 3 ?
                    <EmployeeImportSummary />
                    : ''
            }
            {
                paramStep === 4 ?
                    <SendInvite />
                    : ''
            }
            {
                paramStep === 5 ? <SetupRole /> : ''
            }
            {
                paramStep === 6 ? <EndMessage /> : ''
            }
            <>
                <CommonModal
                    show={showBackModal}
                    setShow={setShowBackModal}
                    Component={<div className='text-center'>
                        <Heading label='Are you sure you want to leave this page?' />
                        <Button label='Yes'
                            onClick={() => {
                                setSearchParams(`step=2`)
                                setShowBackModal(false)
                            }}
                            color='secondary'
                        />
                        <Button label='No' onClick={() => setShowBackModal(false)} />
                    </div>}
                />
            </>
        </div>
    )
}

export default ManageBusiness