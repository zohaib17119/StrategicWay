import { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { IoChevronBack } from 'react-icons/io5'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Button from 'src/components/common/Button'
import InputField from 'src/components/common/Form/InputField'
import SelectCustom from 'src/components/common/Form/SelectCustom'
import Heading from 'src/components/common/Heading'
import { useCrm } from 'src/hooks/form/useCrm'
import { useConfiguration } from 'src/hooks/useConfiguration'
import { AppDispatch } from 'src/store'
import { addConfigurationMeta, fetchAllConfigurationMeta, updateConfigurationMetaById } from 'src/store/apps/global'
import { IContact } from 'src/types/crm'

const AddContact = () => {

    const navigate = useNavigate()
    const [selectedCompany, setSelectedCompany] = useState(null)
    const [selectedJobTitle, setSelectedJobTitle] = useState(null)

    const { meta: jobTitles, _id: jobTitleConfigId } = useConfiguration('jobTitle')
    const { meta: organizations, _id: orgConfigId } = useConfiguration('organization')

    const dispatch = useDispatch<AppDispatch>()


    const {
        form: {
            control,
            handleSubmit,
        },
        addContact,
        store: { status }
    } = useCrm(null);



    const onSubmit = (data: IContact) => {
        if(selectedJobTitle?._id){
            data.jobTitle = selectedJobTitle?.value
        }
        if(selectedCompany?._id){
            data.organization = {
                name: selectedCompany?.value,
                _id: selectedCompany?._id,
            }
        }
        data.source = 'stretegic'
        addContact(data)
    };


    const onSaveCompanyOption = async (option: string) => {
        const bodyData = {
            meta: [
                ...(organizations || []),
                {
                    name: option,
                    _id: option,
                    value: option,
                }
            ]
        }
        if (!orgConfigId && !organizations) {
            await dispatch(addConfigurationMeta({
                identifier: "organization",
                meta: bodyData.meta
            }))
        } else {
            await dispatch(updateConfigurationMetaById({ id: orgConfigId, data: bodyData }))
        }
        setSelectedCompany({ label: option, value: option, name: option, _id: option } as any)
    };



    const onSaveJobTitleOption = async (option: string) => {
        const bodyData = {
            meta: [
                ...(jobTitles || []),
                {
                    name: option,
                    _id: option,
                    value: option,
                }
            ]
        }
        if (!jobTitleConfigId && !jobTitles) {
            await dispatch(addConfigurationMeta({
                identifier: "jobTitle",
                meta: bodyData.meta
            }))
        } else {
            await dispatch(updateConfigurationMetaById({ id: jobTitleConfigId, data: bodyData }))
        }
        setSelectedJobTitle({ label: option, value: option, _id: option, name: option } as any)
    };


    const onCancel = () => {
        navigate(`/crm?tab=Contacts`)
    }




    useEffect(() => {
        if (!jobTitles?.length || !organizations?.length) {
            dispatch(fetchAllConfigurationMeta('getConfig'))
        }
    }, [])


    return (
        <div>
            <Heading label='Customer Relationship Management' variant='heading2' customClasses='mt-4' />
            <div className='mt-4 py-4'>
                <span className="f24 cursor-pointer" onClick={() => navigate('/crm?tab=Contacts')}> <IoChevronBack /> </span>
                <Heading label='Add Contact' variant='heading3' customClasses='mt-4' />
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Row className='align-items-center'>
                    <Col md={6} className="my-2">
                        <InputField control={control} name="name" label="Contact Name" placeholder="Name" />
                    </Col>
                    <Col md={6} className="my-2">
                        <label className="pb-2 f16" htmlFor="labelSelect">Company</label>
                        <SelectCustom
                            value={selectedCompany}
                            options={organizations || []}
                            onChange={(e: any) => setSelectedCompany(e)}
                            saveOption={(e: any) => onSaveCompanyOption(e)}
                            variant="squared"
                            placeholder={"Select Company"}
                            addable={true}
                            customClass="addJobSelectField addContactSelectField"
                        />
                    </Col>
                    <Col md={6} className="my-2">
                        <label className="pb-2 f16" htmlFor="labelSelect">Job Title</label>
                        <SelectCustom
                            value={selectedJobTitle}
                            options={jobTitles || []}
                            onChange={(e: any) => setSelectedJobTitle(e)}
                            saveOption={(e: any) => onSaveJobTitleOption(e)}
                            variant="squared"
                            placeholder={"Select Job Title"}
                            addable={true}
                            customClass="addJobSelectField addContactSelectField"
                        />
                    </Col>
                    <Col md={6} className="my-2">
                        <InputField control={control} name="email" label="Email" placeholder="example@email.com" />
                    </Col>
                    <Col md={6} className="my-2">
                        <InputField control={control} name="phoneNumber" label="Phone Number" placeholder="000-000-000" />
                    </Col>
                    <Col md={6} className="my-2">
                        <InputField control={control} name="linkedinUrl" label="LinkedIn" placeholder="www.linkedin.com/in/home" />
                    </Col>
                    <Col md={12} className="my-2 pt-2">
                        <Button
                            type='submit'
                            label='Confirm'
                            isLoading={status === "pending"}
                            disable={status === "pending"}
                        />
                        <Button
                            type='button'
                            label='Cancel'
                            variant='transparent'
                            color='black'
                            className='c-red'
                            disable={status === "pending"}
                            onClick={onCancel}
                        />
                    </Col>
                </Row>
            </form>

        </div>
    )
}

export default AddContact