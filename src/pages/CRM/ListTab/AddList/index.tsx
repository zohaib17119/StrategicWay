import { useState } from 'react'
import { Col, Row, Table } from 'react-bootstrap'
import { FaLinkedin } from 'react-icons/fa6'
import { IoChevronBack } from 'react-icons/io5'
import { MdOutlineArrowOutward, MdOutlineCall, MdOutlineEmail } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Button from 'src/components/common/Button'
import InputField from 'src/components/common/Form/InputField'
import Heading from 'src/components/common/Heading'
import RenderAvatar from 'src/components/common/RenderAvatar'
import TooltipCustom from 'src/components/common/TooltipCustom'
import { useCrm } from 'src/hooks/form/useCrm'
import Styles from 'src/pages/CRM/styles.module.scss'

const AddList = () => {

    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const {
        crmListForm: {
            control,
            handleSubmit,
            setValue
        },
        addCrmList,
        clearCrmListArr,
        store: { listContacts, status }
    } = useCrm(null);


    const onSubmit = async (data: any) => {
        if (!listContacts.length) return toast.error("Please add contacts to the list");

        const contactIds = listContacts.map(contact => contact._id);
        const bodyData = {
            title: data.title,
            contacts: contactIds
        }

        try {
            setLoading(true);
            const response = await addCrmList(bodyData);
            
            if (response?.payload?.status === 201) {
                clearCrmListArr()
                navigate('/crm?tab=Lists')
            } else {
                const errorMessage = response?.payload?.message || "Failed to create list";
                console.error("Error creating list:", errorMessage);
            }
        } catch (error) {
            console.error("Error creating list:", error);
        } finally {
            setLoading(false);
        }
    };



    const onCancel = () => {
        setValue('title', '')
        clearCrmListArr()
        navigate(`/crm?tab=Lists`)
    }



    return (
        <div className={`${Styles.mainDivCRM}`}>
            <Heading label='Customer Relationship Management' variant='heading2' customClasses='mt-4' />
            <div className='mt-4 py-4'>
                <span className="f24 cursor-pointer" onClick={() => navigate('/crm?tab=Lists')}> <IoChevronBack /> </span>
                <Heading label='Add List' variant='heading3' customClasses='mt-4' />
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Row>
                    <Col md={12} className="my-2">
                        <InputField control={control} name="title" label="List Name" placeholder="Name" />
                    </Col>
                    <Col md={12} className="my-2">
                        <p>Add Contacts</p>

                    </Col>

                    <div className={`${Styles.ScollableDiv} ${Styles.contactAddListTable} w-100`} >
                        <Table className={`${Styles.table}`}>
                            <tbody>
                                {
                                    listContacts?.length ?
                                        listContacts?.map((contact) => {
                                            return (
                                                <tr key={contact._id}>
                                                    <td className="text-capitalize graphik-medium px-4">
                                                        <div className='dflexCenter gap-3'>
                                                            <RenderAvatar
                                                                image={contact?.profilePicUrl}
                                                                name={`${contact.name}`}
                                                                varaint='round'
                                                                size='m-small'
                                                            />
                                                            <span>{contact.name}</span>
                                                        </div>
                                                    </td>
                                                    <td className="text-capitalize graphik-reg"> {contact?.organization?.name} </td>
                                                    <td className="text-capitalize graphik-reg text-truncate" style={{maxWidth:'200px'}}>
                                                        {
                                                            typeof contact?.jobTitle === 'string'
                                                                ?
                                                                contact.jobTitle :
                                                                contact?.jobTitle?.title
                                                        }
                                                    </td>
                                                    <td className="text-capitalize graphik-reg">
                                                        <div className='dflexCenter gap-3 f24'>
                                                            <TooltipCustom
                                                                icon={<MdOutlineEmail />}
                                                                content={contact.email}
                                                                key='email'
                                                                placement='top-start'
                                                                contentColor={'c-primary'}
                                                            />
                                                            <TooltipCustom
                                                                icon={<MdOutlineCall />}
                                                                content={contact.phoneNumber}
                                                                key='phoneNumber'
                                                                placement='top-start'
                                                                contentColor={'c-primary'}
                                                            />
                                                            <TooltipCustom
                                                                icon={<FaLinkedin />}
                                                                content={contact?.linkedinUrl || "linkedin.com"}
                                                                key='linkedinUrl'
                                                                placement='top-start'
                                                                contentColor={'c-primary'}
                                                            />
                                                        </div>
                                                    </td>
                                                </tr>
                                            )
                                        })
                                        :
                                        <tr>
                                            <p className='mt-4 p-4 text-center graphik-reg c-gray'>
                                                Use the search bar and recommendations to the right to find contacts for this list.
                                                <span className='px-2'><MdOutlineArrowOutward /></span>
                                            </p>
                                        </tr>
                                }
                            </tbody>
                        </Table>
                    </div>

                    <Col md={12} className="my-2 pt-2">
                        <Button
                            type='submit'
                            label='Confirm'
                            isLoading={loading}
                            disable={loading}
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

export default AddList