import { Col, Row, Table } from 'react-bootstrap'
import Heading from 'src/components/common/Heading'
import Styles from '../styles.module.scss'
import Button from 'src/components/common/Button'
import Search from 'src/components/common/Search'
import SelectOne from 'src/components/common/Form/SelectOne'
import { useEffect, useState } from 'react'
import PaginationComponent from 'src/components/Pagination'
import SkeletonLoading from 'src/components/SkeletonLoading'
import UserListLoader from 'src/components/SkeltonLoaders/UserListLoader'
import RenderAvatar from 'src/components/common/RenderAvatar'
import TooltipCustom from 'src/components/common/TooltipCustom'
import { VscSend } from 'react-icons/vsc'
import { useNavigate } from 'react-router-dom'
import { MdDeleteOutline, MdOutlineCall, MdOutlineEmail } from 'react-icons/md'
import { FaLinkedin } from 'react-icons/fa'
import CommonModal from 'src/components/Modals/CommonModal'
import { RxCross2 } from 'react-icons/rx'
import FileUploader from 'src/components/common/Form/FileUploader'
import { HiMiniXMark } from 'react-icons/hi2'
import { CONTACTS_SOURCE, CrmLifeCycleStages, crmListsTemp, crmSourcesTemp } from 'src/constants/crm'
import { useCrm } from 'src/hooks/form/useCrm'
const docsIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png"
const delImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/deleteModalIcon.png'
import Papa from "papaparse";
import { BsDownload } from 'react-icons/bs'
import { useConfiguration } from 'src/hooks/useConfiguration'
import { checkUsersAndReturnDuplicateEmails, isValidEmail, isValidLinkedIn, isValidPhoneNumberCrm } from 'src/utils/dataValidation'
import CreateSequenceModal from 'src/components/Modals/CreateSequenceModal'
import { useRobiAi } from 'src/hooks/useRobiAi'
import { useDispatch } from "react-redux";
import { startCall } from "src/store/apps/CallClient";
import { checkValidAllowedFileType } from 'src/utils/fileextenions'
import { toast } from 'react-toastify';
import { fetchAllConfigurationMeta } from 'src/store/apps/global'
import { AppDispatch } from 'src/store'


const ContactsTab = () => {

    const dispatch = useDispatch<AppDispatch>()
    

    const {
        getContacts,
        addMultipleContactsByFile,
        getCrmLists,
        deleteContact,
        store: { contacts, crmLists, total, status }
    } = useCrm(null);


    const { meta: jobTitles } = useConfiguration('jobTitle')
    const { meta: organizations } = useConfiguration('organization')

    const { setSelectedPeoplesForSequence } = useRobiAi()


    const [selectedCompany, setSelectedCompany] = useState({ title: 'All Companies', _id: "all" })
    const [selectedJobTitle, setSelectedJobTitle] = useState({ title: 'All Job Titles', _id: "all" })
    const [selectedSources, setSelectedSources] = useState(crmSourcesTemp[0])
    const [selectedList, setSelectedList] = useState(crmListsTemp[0])
    const [uploadErrors, setUploadErrors] = useState<string[]>([]);
    const [searchText, setSearchText] = useState('')
    const [NewContactForAddInSequence, setNewContactForAddInSequence] = useState({})
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [SelectedContact, setSelectedContact] = useState(null)



    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1)
    const [ShowSeqModal, setShowSeqModal] = useState(false)
    const [ShowUploadContactsModal, setShowUploadContactsModal] = useState(false)
    const [selectedFile, setSelectedFile] = useState(null);
    const [fileInputKey, setFileInputKey] = useState(Date.now());
    const contactListLimit = 10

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

        if (searchText.length > 2) {
            getContacts({
                page: currentPage,
                limit: contactListLimit,
                query: `organization=${selectedCompany?._id}&jobTitle=${selectedJobTitle?._id}&source=${selectedSources?._id}&list=${selectedList?._id}&name=${searchText}`
            })
        } else {
            getContacts({
                page: currentPage,
                limit: contactListLimit,
                query: `organization=${selectedCompany?._id}&jobTitle=${selectedJobTitle?._id}&source=${selectedSources?._id}&list=${selectedList?._id}`
            })
        }
    }, [currentPage, selectedCompany, selectedJobTitle, selectedSources, selectedList, searchText.length > 2])

    const onUpload = () => {
        if (!selectedFile?.name) return;

        Papa.parse(selectedFile, {
            header: true,
            skipEmptyLines: true,
            transformHeader: (header) => {
                switch (header) {
                    case 'Name': return 'name';
                    case 'Organization': return 'organization';
                    case 'Job Title': return 'jobTitle';
                    case 'Phone Number': return 'phoneNumber';
                    case 'Email': return 'email';
                    case 'Linkedin': return 'linkedinUrl';
                    default: return header;
                }
            },
            complete: (results: any) => {
                const errors = [];
                const emails = new Map();
                const rowNumbers = new Set();

                results.data.forEach((row: any, index: number) => {
                    const rowNumber = index + 2;
                    let hasErrors = false;
                    if (!row?.name?.trim()?.length) {
                        errors.push(`Row ${rowNumber}: Name is required`);
                        hasErrors = true;
                    }

                    if (!row?.email?.trim()?.length) {
                        errors.push(`Row ${rowNumber}: Email is required`);
                        hasErrors = true;
                    } else if (!isValidEmail(row.email)) {
                        errors.push(`Row ${rowNumber}: Invalid email format.`);
                        hasErrors = true;
                    } else {
                        if (emails.has(row.email.toLowerCase())) {
                            errors.push(`Row ${rowNumber}: Duplicate email found in file (also in row ${emails.get(row.email.toLowerCase())})`);
                            hasErrors = true;
                        }
                        emails.set(row.email.toLowerCase(), rowNumber);
                    }

                    if (!row?.organization?.trim()?.length) {
                        errors.push(`Row ${rowNumber}: Organization is required`);
                        hasErrors = true;
                    }

                    if (row?.phoneNumber && !isValidPhoneNumberCrm(row.phoneNumber)) {
                        errors.push(`Row ${rowNumber}: Invalid phone number format.`);
                        hasErrors = true;
                    }

                    if (row?.linkedinUrl && !isValidLinkedIn(row.linkedinUrl)) {
                        errors.push(`Row ${rowNumber}: Invalid LinkedIn URL.`);
                        hasErrors = true;
                    }

                    if (hasErrors) rowNumbers.add(rowNumber);
                });

                const dupSystemEmails = checkUsersAndReturnDuplicateEmails(results.data);
                dupSystemEmails.forEach(email => {
                    errors.push(`Email already exists in system: ${email}`);
                });

                if (errors.length > 0) {
                    setUploadErrors(errors);
                    return;
                }

                const bodyData = results.data.map((data) => ({
                    ...data,
                    stage: CrmLifeCycleStages.Approach,
                    jobTitle: data.jobTitle,
                    organization: { _id: data.organization, name: data.organization },
                    source: CONTACTS_SOURCE.FILE
                }));

                addMultipleContactsByFile({ contacts: bodyData }).then(({ payload }) => {
                    if (payload?.status === 201) {
                        setShowUploadContactsModal(false);
                        getContacts({
                            page: currentPage,
                            limit: contactListLimit,
                            query: `company=${selectedCompany?._id}&jobTitle=${selectedJobTitle?._id}`
                        });
                        setSelectedFile(null);
                        setFileInputKey(Date.now());
                    }
                });
            }
        });
    };


    const downloadTemplate = () => {
        const link = document.createElement('a');
        link.href = '/contactsTemplate.csv'
        link.download = 'crm_contacts.csv';
        link.click();
    };


    useEffect(() => {
        getCrmLists()
    }, [])




    const handleCall = (contact) => {
        dispatch(startCall(contact))
    };
    const handleCancel = () => {
        setShowUploadContactsModal(false)
        setSelectedFile(null)
        setFileInputKey(Date.now()); // Reset file input by changing key
    };
    const handleRemoveFile = () => {
        setSelectedFile(null);
        setFileInputKey(Date.now()); // Reset file input by changing key
    };


    const onDeleteContact = () => {
        deleteContact(SelectedContact).then(({ payload }) => {
            if (payload?.status === 200) {
                setShowDeleteModal(false)
                setCurrentPage(1)
                getContacts({
                    page: 1,
                    limit: contactListLimit,
                    query: `organization=${selectedCompany?._id}&jobTitle=${selectedJobTitle?._id}&source=${selectedSources?._id}&list=${selectedList?._id}`
                })

            }
        })
    }


    useEffect(() => {
        if (!jobTitles?.length || !organizations?.length) {
            dispatch(fetchAllConfigurationMeta('getConfig'))
        }
    }, [jobTitles, organizations])

    return (
        <>
            <div className='my-4 px-2'>
                <div className={Styles.resposiveBtns}>
                    <Button label='+ Add Contact' color='secondary' onClick={() => navigate(`/crm/add-contact`)} />
                    <Button label='Upload Contact' onClick={() => setShowUploadContactsModal(true)} />
                </div>
                <Row className='dflexCenter my-4'>
                    <Col md={7}>
                        <Heading label='Contacts' variant='heading2' />
                    </Col>
                    <Col md={5}>
                        <Search icon={true} variant="search1" placeholder="Search" onChange={(e) => setSearchText(e.target.value)} />
                    </Col>
                </Row>
                <Row className='dflexCenter my-4'>
                    <Col md={3}>
                        <SelectOne
                            value={selectedCompany}
                            onChange={(e) => setSelectedCompany(e)}
                            options={[{ title: 'All Companies', _id: "all" }, ...(organizations?.length ? organizations : [])]}
                        />
                    </Col>
                    <Col md={3}>
                        <SelectOne
                            value={selectedJobTitle}
                            onChange={(e) => setSelectedJobTitle(e)}
                            options={[{ title: 'All Job Titles', _id: "all" }, ...(jobTitles?.length ? jobTitles : [])]}
                        />
                    </Col>
                    <Col md={3}>
                        <SelectOne
                            value={selectedSources}
                            onChange={(e) => setSelectedSources(e)}
                            options={crmSourcesTemp}
                        />
                    </Col>
                    <Col md={3}>
                        <SelectOne
                            value={selectedList}
                            onChange={(e) => setSelectedList(e)}
                            options={[
                                {
                                    _id: "all",
                                    title: 'All Lists',
                                }
                                ,
                                ...crmLists
                            ]}
                        />
                    </Col>
                </Row>
                <Row className='dflexCenter my-4'>
                    <Col md={12}>
                        <SkeletonLoading
                            loaded={status === "pending" ? false : true}
                            loader={<UserListLoader />}
                        >
                            <div className={`${Styles.mainTableDiv}`}>

                                <div className={`${Styles.ScollableDiv} w-100`} >
                                    <Table className={`${Styles.table}`}>
                                        <tbody>
                                            {
                                                contacts?.length ?
                                                    contacts?.map((contact) => {
                                                        return (
                                                            <tr key={contact._id}>
                                                                <td className="text-capitalize graphik-medium" style={{ width: '20%' }} onClick={() => navigate(`/crm/lead-details?id=${contact._id}`)}>
                                                                    <div className={`${Styles.flexDiv} d-flex align-items-center justify-content-start`}>
                                                                        <RenderAvatar
                                                                            name={`${contact.name}`}
                                                                            varaint='round'
                                                                            size='small'
                                                                            customClass='contactRsponsiveAvatar'
                                                                        />
                                                                        <span className={Styles.contactName}>{contact.name}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="text-capitalize graphik-reg" style={{ width: '20%' }} onClick={() => navigate(`/crm/lead-details?id=${contact._id}`)}> {contact?.organization?.name} </td>
                                                                <td className="text-capitalize graphik-reg" style={{ width: '40%' }} onClick={() => navigate(`/crm/lead-details?id=${contact._id}`)}> {
                                                                    typeof contact?.jobTitle === 'string'
                                                                        ?
                                                                        contact.jobTitle :
                                                                        contact?.jobTitle?.title
                                                                } </td>
                                                                <td className="text-capitalize graphik-reg" style={{ width: '20%' }}>
                                                                    <div className={`${Styles.tableIcons} dflexCenter gap-3 justify-content-center align-items-center f24`} >
                                                                        <TooltipCustom
                                                                            icon={<MdOutlineEmail onClick={() => navigate(`/crm/email?email=${contact.email}&contactId=${contact._id}`)} />}
                                                                            content={contact.email}
                                                                            key='email'
                                                                            placement='top-start'
                                                                            contentColor={'c-primary'}
                                                                        />
                                                                        <TooltipCustom
                                                                            icon={<MdOutlineCall
                                                                                onClick={() => {
                                                                                    handleCall(contact)
                                                                                }}
                                                                            />}
                                                                            content={contact.phoneNumber}
                                                                            key='phoneNumber'
                                                                            placement='top-start'
                                                                            contentColor={'c-primary'}
                                                                        />
                                                                        <TooltipCustom
                                                                            icon={
                                                                                <a href={contact?.linkedinUrl || "https://linkedin.com"} target="_blank" rel="noopener noreferrer">
                                                                                    <FaLinkedin />
                                                                                </a>
                                                                            }
                                                                            content={contact?.linkedinUrl || "linkedin.com"}
                                                                            key='linkedinUrl'
                                                                            placement='top-start'
                                                                            contentColor={'c-primary'}
                                                                        />
                                                                        <TooltipCustom
                                                                            icon={<VscSend onClick={() => HandlePeoplesAddToSequenceList(contact)} />}
                                                                            content={"Add to a sequence"}
                                                                            key='sequence'
                                                                            placement='top-start'
                                                                            contentColor={'c-primary'}
                                                                        />
                                                                        <TooltipCustom
                                                                            icon={
                                                                                <MdDeleteOutline
                                                                                    onClick={() => {
                                                                                        setSelectedContact(contact?._id)
                                                                                        setShowDeleteModal(true)
                                                                                    }}
                                                                                />
                                                                            }
                                                                            content={"Delete Contact Permanently"}
                                                                            key='sequence'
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
                                        </tbody>
                                    </Table>
                                </div>
                                {
                                    contacts?.length ?
                                        <div className={`${Styles.PageDiv} `} >
                                            <PaginationComponent currentPage={currentPage} setCurrentPage={setCurrentPage} total={total} limit={contactListLimit} />
                                        </div>
                                        :
                                        ''
                                }
                            </div>
                        </SkeletonLoading>
                    </Col>
                </Row>
            </div>

            <CommonModal
                show={ShowUploadContactsModal}
                setShow={(e) => {
                    setShowUploadContactsModal(e)
                    setSelectedFile(null)
                    setFileInputKey(Date.now());
                }}
                Component={<>
                    <div className='dflexCenter justify-content-between'>
                        <p className='f28 graphik-medium'>Upload Contacts</p>
                        <span className='c-gray cursor-pointer' onClick={handleCancel}> <RxCross2 /> </span>
                    </div>
                    <div>
                        <Row className='my-4 dflexCenter'>
                            <Col md={5}>
                                <p>
                                    Template
                                </p>
                            </Col>
                            <Col md={7} className="text-right">
                                <Button label="Download CSV Template" icon={<BsDownload />} onClick={downloadTemplate} />
                            </Col>
                        </Row>
                        <FileUploader
                            key={fileInputKey}
                            getUploadedFile={(e) => {
                                setUploadErrors([]);
                                const validFile = checkValidAllowedFileType(e, 'text/csv')
                                if (!validFile) {
                                    setSelectedFile(null)
                                    setFileInputKey(Date.now());
                                    return toast.error('Only CSV files are allowed')
                                }
                                setSelectedFile(e.target.files[0])
                            }}
                            multiple={false}
                            acceptExtension={'.csv'}
                        />
                        {
                            selectedFile?.name ?
                                <>
                                    <div className="py-4 dflexCenter align-items-end gap-4">
                                        <div>
                                            <div className="dflexCenter align-items-start gap-2">
                                                <img fetchPriority="high" decoding="async" loading="lazy" src={docsIcon} alt="docsIcon" style={{ width: '100px' }} />
                                                <span onClick={handleRemoveFile} className="f30 c-secondary onhover-c-primary cursor-pointer"> <HiMiniXMark /> </span>
                                            </div>
                                            <p> {selectedFile?.name} </p>
                                        </div>
                                        <Button
                                            label="Upload File"
                                            onClick={onUpload}
                                            isLoading={status === "pending"}
                                            disable={status === "pending"}
                                        />
                                    </div>
                                    {uploadErrors.length > 0 && (
                                        <div className="mt-3">
                                            <p className="c-red fw-medium mb-2">
                                                {uploadErrors.length} error(s) found:
                                            </p>
                                            <div className={Styles.errorScroll} style={{
                                                maxHeight: '150px',
                                                overflowY: 'auto',
                                                border: '1px solid #ff6b6b',
                                                borderRadius: '4px',
                                                padding: '0.5rem'
                                            }}>
                                                {uploadErrors.map((error, index) => (
                                                    <div key={index} className="d-flex align-items-center gap-2 mb-1">
                                                        <HiMiniXMark className="c-red" />
                                                        <span className="graphik-reg">{error}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </>
                                : ''
                        }
                    </div>
                </>}
                size="w-800"
            />
            <CreateSequenceModal show={ShowSeqModal} onHide={() => setShowSeqModal(false)} NewContactForAddInSequence={NewContactForAddInSequence} />

            <CommonModal
                show={showDeleteModal}
                setShow={(e) => setShowDeleteModal(e)}
                Component={
                    <>
                        <div className='text-center'>
                            <img fetchPriority="high" decoding="async" loading="lazy" src={delImg} alt="Delete Icon" />
                            <br />
                            <Heading label='Are you Sure?' variant='heading2' />
                            <p className='f16 graphik-reg my-2'>You are deleting a Contact</p>
                            <p className={`f16 graphik-reg my-2 ${Styles.warning}`}>
                                All data will be deleted and cannot be undone. Do you still want to continue?
                            </p>
                            <Button
                                label='Delete Contact'
                                onClick={onDeleteContact}
                                variant='secondary' size='large' customClasses='mt-2'
                                isLoading={status === "pending"}
                                disable={status === "pending"}
                            />
                            <Button
                                label='Cancel'
                                onClick={() => setShowDeleteModal(false)}
                                variant='outlined' color='black' size='large' customClasses='mt-2'
                                disable={status === "pending"}
                            />
                        </div>
                    </>
                }
                backdrop="static"
            />

        </>
    )
}

export default ContactsTab