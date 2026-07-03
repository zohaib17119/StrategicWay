import { useEffect, useState } from 'react'
import { Col, Row, Table } from 'react-bootstrap'
import { FaLinkedin } from 'react-icons/fa'
import { MdOutlineCall, MdOutlineEmail } from 'react-icons/md'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading'
import RenderAvatar from 'src/components/common/RenderAvatar'
import Search from 'src/components/common/Search'
import TooltipCustom from 'src/components/common/TooltipCustom'
import SkeletonLoading from 'src/components/SkeletonLoading'
import UserListLoader from 'src/components/SkeltonLoaders/UserListLoader'
import CreateSequenceModal from 'src/components/Modals/CreateSequenceModal'
import Styles from '../../styles.module.scss'
import { VscSend } from 'react-icons/vsc'
import { useCrm } from 'src/hooks/form/useCrm'
import Skeleton from 'react-loading-skeleton'
import { useRobiAi } from 'src/hooks/useRobiAi'
import { IoChevronBack } from 'react-icons/io5'
import { toast } from 'react-toastify'

const ListDetails = () => {
    const navigate = useNavigate();
    const {
        getCrmList,
        updateCrmList,
        clearCrmListArr,
        store: { crmList, listContacts, status }
    } = useCrm(null);

    const [params, setParams] = useSearchParams()
    let listId = params.get('listId')
    let addContactsInList = params.get('addContactsInList')

    const { setSelectedPeoplesForSequence } = useRobiAi()
    const [ShowSeqModal, setShowSeqModal] = useState(false)

    const [searchText, setSearchText] = useState('')
    const [contactsArr, setContactsArr] = useState([])
    const [NewContactForAddInSequence, setNewContactForAddInSequence] = useState({})

    const HandlePeoplesAddToSequenceList = (contact) => {
        const isInSequencePage = location.pathname.includes("sequence");
        if (!isInSequencePage) {
            setNewContactForAddInSequence(contact);
            setShowSeqModal(true);
        }
        const modify = [{
            ...contact,
            id: contact?.apolloId,
            linkedin_url: contact?.linkedinUrl,
            headline: contact?.jobTitle,
            photo_url: contact?.profilePicUrl,
            city: contact?.location?.city,
            country: contact?.location?.country,
            state: contact?.location?.state,
            phone_numbers: [{ sanitized_number: contact?.phoneNumber }],
            organization: {
                ...contact?.organization,
                id: contact?.organization?.apolloId,
                primary_phone: { sanitized_number: contact?.organization?.phoneNumber },
            },
            isNew: true,
            isChecked: true
        }]
        setSelectedPeoplesForSequence(modify);
    };


    useEffect(() => {
        if (!listId) return;
        getCrmList(listId)
    }, [listId])


    useEffect(() => {
        if (searchText.length > 2) {
            let filteredContacts = crmList.contacts.filter(contact => contact.name.toLowerCase().includes(searchText.toLowerCase()))
            setContactsArr(filteredContacts)
        }
    }, [searchText])



    const onUpdateList = () => {
        if (!listContacts.length) return toast.error("Please Add Contacts in list")
        let contactsIds = listContacts?.map((contact) => contact._id)
        const bodyData = {
            title: crmList.title,
            contacts: contactsIds
        }
        updateCrmList(listId, bodyData).then((data) => {
            if(data?.payload?.statusCode === "10000"){
                clearCrmListArr()
                getCrmList(listId)
                setParams(`tab=Lists&listId=${listId}`)
            }
        })
    }

    return (
        <>
            <div className='my-4'>
                <Row className='dflexCenter my-4'>
                    <Col md={7}>
                        <div className='dflexCenter'>
                            <span className="f24 cursor-pointer p-4" onClick={() => setParams(`tab=Lists`)}> <IoChevronBack /> </span>
                            {
                                status === "pending" ?
                                    <Skeleton height={30} width={100} />
                                    :
                                    <Heading label={crmList?.title} variant='heading2' customClasses='text-capitalize' />
                            }
                        </div>
                    </Col>
                    <Col md={5}>
                        <Search icon={true} variant="search1" placeholder="Search" onChange={(e) => setSearchText(e.target.value)} />
                    </Col>
                </Row>
                <Row className='dflexCenter my-4'>
                    <Col md={12}>
                        <SkeletonLoading
                            loaded={status !== "pending"}
                            loader={<UserListLoader />}
                        >
                            <div className={`${Styles.ScollableDiv} w-100`} >
                                <Table className={`${Styles.table}`}>
                                    <tbody>
                                        {
                                            searchText.length > 2 ?
                                                <>
                                                    {
                                                        contactsArr?.length ?
                                                            contactsArr?.map((contact) => {
                                                                return (
                                                                    <tr key={contact._id}>
                                                                        <td className="text-capitalize graphik-medium" onClick={() => navigate(`/crm/lead-details?id=${contact._id}`)}>
                                                                            <div className='dflexCenter gap-3'>
                                                                                <RenderAvatar
                                                                                    image={contact?.profilePicUrl}
                                                                                    name={`${contact.name}`}
                                                                                    varaint='round'
                                                                                    size='small'
                                                                                />
                                                                                <span>{contact.name}</span>
                                                                            </div>
                                                                        </td>
                                                                        <td className="text-capitalize graphik-reg" onClick={() => navigate(`/crm/lead-details?id=${contact._id}`)}> {contact?.organization?.name} </td>
                                                                        <td className="text-capitalize graphik-reg" onClick={() => navigate(`/crm/lead-details?id=${contact._id}`)}>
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
                                                                                    icon={<MdOutlineEmail onClick={() => navigate(`/crm/email?email=${contact.email}&contactId=${contact._id}`)} />}
                                                                                    content={contact.email}
                                                                                    key='email'
                                                                                    placement='top-start'
                                                                                    contentColor={'c-primary'}
                                                                                />
                                                                                <TooltipCustom
                                                                                    icon={<MdOutlineCall />}
                                                                                    content={contact.phoneNumber}
                                                                                    key='email'
                                                                                    placement='top-start'
                                                                                    contentColor={'c-primary'}
                                                                                />
                                                                                <TooltipCustom
                                                                                    icon={<FaLinkedin />}
                                                                                    content={contact?.linkedinUrl || "linkedin.com"}
                                                                                    key='email'
                                                                                    placement='top-start'
                                                                                    contentColor={'c-primary'}
                                                                                />
                                                                                <TooltipCustom
                                                                                    icon={<VscSend onClick={() => HandlePeoplesAddToSequenceList(contact)} />}
                                                                                    content={"Add to a sequence"}
                                                                                    key='email'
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
                                                                <td colSpan={8} className="text-center p-4">No Contacts found</td>
                                                            </tr>
                                                    }
                                                </>
                                                :
                                                <>
                                                    {
                                                        crmList?.contacts?.length && !listContacts?.length && addContactsInList != "true" ?
                                                            crmList?.contacts?.map((contact) => {
                                                                return (
                                                                    <tr key={contact._id}>
                                                                        <td className="text-capitalize graphik-medium" onClick={() => navigate(`/crm/lead-details?id=${contact._id}`)}>
                                                                            <div className='dflexCenter gap-3'>
                                                                                <RenderAvatar
                                                                                    image={contact?.profilePicUrl}
                                                                                    name={`${contact.name}`}
                                                                                    varaint='round'
                                                                                    size='small'
                                                                                />
                                                                                <span>{contact.name}</span>
                                                                            </div>
                                                                        </td>
                                                                        <td className="text-capitalize graphik-reg" onClick={() => navigate(`/crm/lead-details?id=${contact._id}`)}> {contact?.organization?.name} </td>
                                                                        <td className="text-capitalize graphik-reg" onClick={() => navigate(`/crm/lead-details?id=${contact._id}`)}>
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
                                                                                    icon={<MdOutlineEmail onClick={() => navigate(`/crm/email?email=${contact.email}&contactId=${contact._id}`)} />}
                                                                                    content={contact.email}
                                                                                    key='email'
                                                                                    placement='top-start'
                                                                                    contentColor={'c-primary'}
                                                                                />
                                                                                <TooltipCustom
                                                                                    icon={<MdOutlineCall />}
                                                                                    content={contact.phoneNumber}
                                                                                    key='email'
                                                                                    placement='top-start'
                                                                                    contentColor={'c-primary'}
                                                                                />
                                                                                <TooltipCustom
                                                                                    icon={<FaLinkedin />}
                                                                                    content={contact?.linkedinUrl || "linkedin.com"}
                                                                                    key='email'
                                                                                    placement='top-start'
                                                                                    contentColor={'c-primary'}
                                                                                />
                                                                                <TooltipCustom
                                                                                    icon={<VscSend onClick={() => HandlePeoplesAddToSequenceList(contact)} />}
                                                                                    content={"Add to a sequence"}
                                                                                    key='email'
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
                                                                {/* <td colSpan={8} className="text-center p-4">No Contacts found</td> */}
                                                            </tr>
                                                    }
                                                    {
                                                        addContactsInList == "true" && listContacts?.length ?
                                                            listContacts?.map((contact) => {
                                                                return (
                                                                    <tr key={contact._id}>
                                                                        <td className="text-capitalize graphik-medium" onClick={() => navigate(`/crm/lead-details?id=${contact._id}`)}>
                                                                            <div className='dflexCenter gap-3'>
                                                                                <RenderAvatar
                                                                                    image={contact?.profilePicUrl}
                                                                                    name={`${contact.name}`}
                                                                                    varaint='round'
                                                                                    size='small'
                                                                                />
                                                                                <span>{contact.name}</span>
                                                                            </div>
                                                                        </td>
                                                                        <td className="text-capitalize graphik-reg" onClick={() => navigate(`/crm/lead-details?id=${contact._id}`)}> {contact?.organization?.name} </td>
                                                                        <td className="text-capitalize graphik-reg" onClick={() => navigate(`/crm/lead-details?id=${contact._id}`)}>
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
                                                                                    icon={<MdOutlineEmail onClick={() => navigate(`/crm/email?email=${contact.email}&contactId=${contact._id}`)} />}
                                                                                    content={contact.email}
                                                                                    key='email'
                                                                                    placement='top-start'
                                                                                    contentColor={'c-primary'}
                                                                                />
                                                                                <TooltipCustom
                                                                                    icon={<MdOutlineCall />}
                                                                                    content={contact.phoneNumber}
                                                                                    key='email'
                                                                                    placement='top-start'
                                                                                    contentColor={'c-primary'}
                                                                                />
                                                                                <TooltipCustom
                                                                                    icon={<FaLinkedin />}
                                                                                    content={contact?.linkedinUrl || "linkedin.com"}
                                                                                    key='email'
                                                                                    placement='top-start'
                                                                                    contentColor={'c-primary'}
                                                                                />
                                                                            </div>
                                                                        </td>
                                                                    </tr>
                                                                )
                                                            })
                                                            :
                                                            ''
                                                    }
                                                </>

                                        }

                                    </tbody>
                                </Table>
                            </div>
                            {
                                addContactsInList == "true" && listContacts?.length ?
                                    <div className='text-right'>
                                        <Button label='Cancel' color='secondary' onClick={() => navigate(`/crm/add-list`)} />
                                        <Button label='Save' onClick={onUpdateList} />
                                    </div>
                                    :
                                    ''
                            }

                        </SkeletonLoading>
                    </Col>
                </Row>
            </div>
            <CreateSequenceModal show={ShowSeqModal} onHide={() => setShowSeqModal(false)} NewContactForAddInSequence={NewContactForAddInSequence} />

        </>
    )
}

export default ListDetails