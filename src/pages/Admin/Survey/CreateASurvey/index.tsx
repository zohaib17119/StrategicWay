import { lazy, Suspense, useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap';
const InputField = lazy(() => import("src/components/common/Form/InputField"));;
import ControlledRadioGroup from 'src/components/common/Form/ControlledRadioGroup';
import Styles from './styles.module.scss'
import Button from 'src/components/common/Button'
import {  useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
const SelectAsyncPaginate = lazy(() => import('src/components/common/Form/SelectAsyncPaginate'));
import { useDepartment } from 'src/hooks/form/useDepartment'
import { useAuth } from 'src/hooks/form/useAuth'
import ReviewServey from '../ReviewServey';
import Heading from 'src/components/common/Heading';
import { useSurveyTemplate } from 'src/hooks/form/useSurveyTemplate';
import { useSurveyTransmission } from 'src/hooks/form/useSurveyTransmission';
import { yupResolver } from '@hookform/resolvers/yup/dist/yup';
import { surveySchema } from 'src/schema';
import { useAuth as useAuthHook } from 'src/hooks/useAuth'

const CreateASurvey = () => {
    const { ThemeSettings } = useAuthHook();
    const { getDepartments, store: { departments } } = useDepartment(null)
    const departmentKey = ThemeSettings?.onboarding?.departmentKey || 'Department';

    const { getUsersWithHavingSurveyPermission } = useAuth(null)
    const [mode, setMode] = useState<"create" | "review">("create")
    const [param] = useSearchParams()
    // @ts-ignore
    const { getSurveyTemplateById, store: { surveytemplate } } = useSurveyTemplate()
    // @ts-ignore
    const { addSurveyTransmission, store: { status: transmissionStatus } } = useSurveyTransmission()

    const [selectedDepartment, setSelectedDepartment] = useState(null);
    const [sendUserError, setSendUserError] = useState(null);
    const [sendDepartmentError, setSendDepartmentError] = useState(null);
    const {
        control,
        watch,
        handleSubmit
    } = useForm({
        mode: "onChange",
        resolver: yupResolver(surveySchema.add)
    });

    const sendserveytoValue = watch("sendserveyto");
    const name = watch("name");
    const description = watch("description");

    const sendserveytoArr = [
        {
            label: "EVERYONE",
            value: "EVERYONE",
        },
        {
            label: `${departmentKey.toUpperCase()}`,
            value: "DEPARTMENT",
        },
        {
            label: "USER",
            value: "USER",
        },
    ];
    const [selectedUser, setSelectedUser] = useState([])

    const templateId = param.get("template")

    const validateCreateForm = () => {

        if (sendserveytoValue === "DEPARTMENT" && !selectedDepartment) setSendDepartmentError("Please select at least 1 department")
        if (sendserveytoValue === "USER" && !selectedUser?.length) setSendUserError("Please select at least 1 user")

        if ((sendserveytoValue === "DEPARTMENT" && !selectedDepartment) || (sendserveytoValue === "USER" && !selectedUser?.length)) return false

        return true
    }
    
    const onCreateSubmit = () => {
        let validateForm = validateCreateForm()
        if (validateForm) setMode("review")
    }
    const onReviewSubmit = (data) => {
        const body = {
            name: data.name,
            description: data.description,
            userIds: selectedUser.map(elem => elem?.value),
            surveyTemplateId: templateId,
            everyone: sendserveytoValue === "EVERYONE",
            departmentId: selectedDepartment?._id
        }

        addSurveyTransmission(body)

    }
    useEffect(() => {
        getDepartments()
    }, [])

    useEffect(() => {
        if (!templateId) return
        getSurveyTemplateById(templateId)
    }, [templateId])
    return (
        <>
            {mode === "create" ?
                <form onSubmit={handleSubmit(onCreateSubmit)}>
                    <Heading label='Create a Survey' variant='heading1' className='mt-2' />

                    <Row>
                        <Col md={12} className='mt-3'>
                            <div className={Styles.nameServeyInput}>
                                <InputField
                                    control={control}
                                    name="name"
                                    label="Name Survey"
                                    placeholder='Enter Survey Name'
                                />
                            </div>
                        </Col>
                        <Col md={12} className='mt-3'>
                            <div className={Styles.nameServeyInput}>
                                <InputField
                                    control={control}
                                    name="description"
                                    label="Survey Description"
                                    placeholder='Enter Description'
                                />
                            </div>
                        </Col>
                        <Col md={8} >
                            <div className={`${Styles.sendSurveyRadio} ${Styles.sendSurveyRadioWidth} mt-3`}>
                                <ControlledRadioGroup
                                    control={control}
                                    name="sendserveyto"
                                    label="Send Survey to"
                                    options={sendserveytoArr}
                                    varient='widthFitContent'
                                />
                                {sendserveytoValue !== "USER" ? (
                                    ""
                                ) : (
                                    <div className={`${Styles.selectUser} mt-5`}>
                                        <Suspense fallback={<p>Loading...</p>}>
                                            <SelectAsyncPaginate
                                                value={selectedUser}
                                                onChange={(e: any) => {
                                                    setSelectedUser(e);
                                                    setSendUserError(null);
                                                }}
                                                variant='bottomOutline'
                                                multiple={true}
                                                getDataWithPaginationAndSearch={getUsersWithHavingSurveyPermission}
                                                noOptionMessage={"No Users Found"}
                                            />
                                        </Suspense>
                                        {sendUserError && (
                                            <p className="justify-content-start error-message c-secondary"> {sendUserError} </p>
                                        )}
                                    </div>
                                )}

                                {sendserveytoValue !== "DEPARTMENT" ? (
                                    ""
                                ) : (
                                    <div className={`${Styles.selectUser} mt-5`}>
                                        <Suspense fallback={<p>Loading...</p>}>
                                            {
                                                departments?.length ?
                                                    <SelectOne
                                                        value={selectedDepartment}
                                                        options={departments}
                                                        onChange={(e) => {
                                                            setSelectedDepartment(e)
                                                            setSendDepartmentError(null)
                                                        }}
                                                        placeholder={`Select ${departmentKey}`}
                                                        variant='bottomOutline'
                                                        noOptionMessage={`No ${departmentKey} Found`}
                                                    />
                                                    : ''
                                            }
                                        </Suspense>
                                        {sendDepartmentError && (
                                            <p className="justify-content-start error-message c-secondary"> {sendDepartmentError} </p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </Col>
                    </Row>
                    <Row>
                        <Col md={4} className={`${Styles.surveyBtn} mt-5`}>
                            <Button label='Continue' type='submit' variant='secondary' />
                        </Col>
                    </Row>
                </form>
                :
                <ReviewServey onReviewSubmit={onReviewSubmit} surveyName={name} surveyDescription={description}  transmissionStatus={transmissionStatus} handleSubmit={handleSubmit} surveytemplate={surveytemplate} setParentMode={setMode} />
            }
        </>
    )
}

export default CreateASurvey;
