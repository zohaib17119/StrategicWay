import { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { IoChevronBack } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Button from 'src/components/common/Button'
import ControlledTextArea from 'src/components/common/Form/ControlledTextArea'
import InputField from 'src/components/common/Form/InputField'
import SelectOne from 'src/components/common/Form/SelectOne'
import Heading from 'src/components/common/Heading'
import ContactListSelect from 'src/components/ContactListSelect'
import UserListSelect from 'src/components/UserListSelect'
import { dealStagesArr } from 'src/constants/crm'
import { useCrm } from 'src/hooks/form/useCrm'
import { useConfiguration } from 'src/hooks/useConfiguration'
import { ICrmDealsForm } from 'src/types/crm'

const CreateDeal = () => {

    const {
        crmDealForm: {
            control,
            handleSubmit,
            setValue
        },
        addCrmDeal,
        getContacts,
        store: { contacts, status }
    } = useCrm(null);

    const { meta: organizations } = useConfiguration('organization')

    const navigate = useNavigate()


    const [selectedContact, setSelectedContact] = useState(null)
    const [selectedCompany, setSelectedCompany] = useState(null)
    const [selectedDealStage, setSelectedDealStage] = useState(null)
    const [selectedSalesRep, setSelectedSalesRep] = useState([])
    const [selectedLeadSource, setSelectedLeadSource] = useState([])


    const onSubmit = (data: ICrmDealsForm) => {
        if (!selectedContact?._id) {
            return toast.error("Select  contact")
        }
        if (!selectedDealStage?._id) {
            return toast.error("Select deal stage")
        }
        if (!selectedSalesRep.length) {
            return toast.error("Select sales rep")
        }
        if (!selectedLeadSource.length) {
            return toast.error("Select lead source")
        }
        data.contactId = selectedContact?._id
        data.organization = selectedContact?.organization
        data.stage = selectedDealStage?._id
        data.salesRep = selectedSalesRep[0]?._id
        data.leadSource = selectedLeadSource[0]?._id
        addCrmDeal(data)
    };



    useEffect(() => {
        getContacts({ page: 1, limit: 40, query: `` })
    }, [])



    const onCancel = () => {
        navigate(`/crm?tab=Deals`)
    }


    useEffect(() => {
        if (selectedContact?.organization?._id) {
            setSelectedCompany(selectedContact?.organization)
        }
    }, [selectedContact])


    return (
        <div>
            <Heading label='Customer Relationship Management' variant='heading2' customClasses='mt-4' />
            <div className='mt-4 py-4'>
                <span className="f24 cursor-pointer" onClick={() => navigate('/crm')}> <IoChevronBack /> </span>
                <Heading label='Create Deal' variant='heading3' customClasses='mt-4' />
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Row>
                    <Col md={6} className="my-2">
                        <InputField control={control} name="name" label="Deal Name" placeholder="Name" />
                    </Col>
                    <Col md={6} className="my-2">
                        <InputField control={control} name="value" type='number' label="value" placeholder="00" />
                    </Col>
                    <Col md={6} className="my-2">
                        {/* <SelectOne
                            label='Contact'
                            value={selectedContact}
                            // @ts-ignore 
                            options={contacts}
                            onChange={(e: any) => setSelectedContact(e)}
                            variant="squared"
                            noOptionMessage='No options available'
                        /> */}
                        <ContactListSelect
                            selectedContacts={selectedContact ? [selectedContact] : []}
                            setSelectedContacts={setSelectedContact}
                            multiple={false}
                            label="Contact"
                            varaint="squared"
                        />


                    </Col>
                    <Col md={6} className="my-2" style={{pointerEvents: 'none'}}>
                        <SelectOne
                            label='Company'
                            value={selectedCompany}
                            options={organizations}
                            onChange={(e: any) => setSelectedCompany(e)}
                            variant="squared"
                            noOptionMessage='No options available'
                        />
                    </Col>
                    <Col md={6} className="my-2">
                        <UserListSelect
                            selectedUsers={selectedSalesRep}
                            setSelectedUsers={setSelectedSalesRep}
                            multiple={false}
                            label="Sales Rep"
                            varaint="squared"
                        />
                    </Col>
                    <Col md={6} className="my-2">
                        <UserListSelect
                            selectedUsers={selectedLeadSource}
                            setSelectedUsers={setSelectedLeadSource}
                            multiple={false}
                            label="Lead Source"
                            varaint="squared"
                        />
                    </Col>
                    <Col md={6} className="my-2">
                        <SelectOne
                            label='Deal Stage'
                            value={selectedDealStage}
                            options={dealStagesArr}
                            onChange={(e: any) => setSelectedDealStage(e)}
                            variant="squared"
                            noOptionMessage='No options available'
                        />
                    </Col>
                    <Col md={6} className="my-2">
                        <InputField control={control} type='date' name="closeDate" label="close Date" />
                    </Col>
                    <Col md={6} className="my-2">
                        <InputField type='number' control={control} name="winProbablity" label="Win Probablity" placeholder="0" />
                    </Col>
                    <Col md={12} className="my-2">
                        <ControlledTextArea
                            control={control}
                            name="description"
                            placeholder="Enter description.."
                            label='Description'
                            variant='square'
                            customClass='descriptionFont'
                        />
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

export default CreateDeal