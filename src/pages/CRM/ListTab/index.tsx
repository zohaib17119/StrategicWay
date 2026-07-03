import { useEffect, useState } from 'react'
import { Col, Row, Table } from 'react-bootstrap'
import Button from 'src/components/common/Button'
import Styles from '../styles.module.scss'
import { useNavigate, useSearchParams } from 'react-router-dom'
import ListDetails from './ListDetails'
import { VscSend } from 'react-icons/vsc'
import CommonModal from 'src/components/Modals/CommonModal'
import FileUploader from 'src/components/common/Form/FileUploader'
import { RxCross2 } from 'react-icons/rx'
import { HiMiniXMark } from 'react-icons/hi2'
import { useCrm } from 'src/hooks/form/useCrm'
import { BsDownload } from 'react-icons/bs'
const docsIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png"
const delImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/deleteModalIcon.png'
import Papa from "papaparse";
import { CONTACTS_SOURCE, CrmLifeCycleStages } from 'src/constants/crm'
import { checkUsersAndReturnDuplicateEmails } from 'src/utils/dataValidation'
import InputField from 'src/components/common/Form/InputField'
import { toast } from 'react-toastify';
import { checkValidAllowedFileType } from 'src/utils/fileextenions'
import TooltipCustom from 'src/components/common/TooltipCustom'
import { MdDeleteOutline } from 'react-icons/md'
import Heading from 'src/components/common/Heading'
import { useRobiAi } from 'src/hooks/useRobiAi'
import CreateSequenceForCRMListModal from 'src/components/Modals/CreateSequenceForCRMListModal'


const ListTab = () => {
    
    const {
        crmListForm: {
            control,
            handleSubmit,
            setValue
        },
        getCrmLists,
        addListByFile,
        updateListByFile,
        deleteCrmList,
        addContactsArrToList,
        store: { crmLists, crmList, listContacts, status }
    } = useCrm(null);

    const { setSelectedPeoplesForSequence } = useRobiAi()
    const [params, setParams] = useSearchParams()
    const listId = params.get('listId')
    const uploadContactsInList = params.get('uploadContactsInList')


    const navigate = useNavigate();

    const [ShowUploadListModal, setShowUploadListModal] = useState(false)
    const [selectedFile, setSelectedFile] = useState(null);
    const [duplicatedEmails, setDuplicatedEmails] = useState([])
    const [SelectedListForDel, setSelectedListForDel] = useState(null)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [ShowSeqModal, setShowSeqModal] = useState(false)
    const [ContactListToAddInSequence, setContactListToAddInSequence] = useState({})
    const [selectedListId, setSelectedListId] = useState('')
    const [fileInputKey, setFileInputKey] = useState(Date.now());


    useEffect(() => {
        if (!crmLists.length) {
            getCrmLists()
        }
    }, [])



    const downloadTemplate = () => {
        const link = document.createElement('a');
        link.href = '/contactsTemplate.csv'
        link.download = 'crm_contacts.csv';
        link.click();
    };

    const HandlePeoplesAddToSequenceList = (contact : any, listId: string) => {
        const isInSequencePage = location.pathname.includes("sequence");
        if (!isInSequencePage) {
            setContactListToAddInSequence(contact);
            setSelectedListId(listId);
            setShowSeqModal(true);
        }
        const modify = contact.map(contact => ({
            ...contact,
            id: contact?.apolloId || contact?._id, // Use apolloId if available, otherwise use _id
            linkedin_url: contact?.linkedinUrl,
            headline: contact?.jobTitle,
            photo_url: contact?.profilePicUrl,
            city: contact?.location?.city || '',
            country: contact?.location?.country || '',
            state: contact?.location?.state || '',
            phone_numbers: contact?.phoneNumber ? [{ sanitized_number: contact.phoneNumber }] : [],
            organization: {
                ...contact?.organization,
                id: contact?.organization?.apolloId || contact?.organization?._id,
                primary_phone: contact?.organization?.phoneNumber 
                    ? { sanitized_number: contact.organization.phoneNumber }
                    : null,
            },
            isNew: true,
            isChecked: true
        }));
    
        setSelectedPeoplesForSequence(modify);
    };


    const onUpload = (title: string) => {
        if (!selectedFile?.name) return;
        Papa.parse(selectedFile, {
            header: true,
            skipEmptyLines: true,
            transformHeader: (header) => {
                // Customize header names here
                switch (header) {
                    case 'Name':
                        return 'name';
                    case 'Organization':
                        return 'organization';
                    case 'Job Title':
                        return 'jobTitle';
                    case 'Phone Number':
                        return 'phoneNumber';
                    case 'Email':
                        return 'email';
                    case 'Linkedin':
                        return 'linkedinUrl';
                    default:
                        return header;
                }
            },
            complete: function (results: any) {
                // Map and filter out unwanted fields
                let bodyData = results?.data?.map((data: any) => ({
                    name: data.name,
                    stage: CrmLifeCycleStages.Approach,
                    jobTitle: data?.jobTitle,
                    organization: {
                        _id: data?.organization,
                        name: data?.organization
                    },
                    source: CONTACTS_SOURCE.FILE,
                    phoneNumber: data.phoneNumber,
                    email: data.email,
                    linkedinUrl: data.linkedinUrl,
                }));
                bodyData = bodyData?.filter((data: any) => data?.name?.length > 2)
                // Remove entries with duplicate emails if found
                const dupEmails = checkUsersAndReturnDuplicateEmails(bodyData);
                if (dupEmails.length) {
                    setDuplicatedEmails(dupEmails);
                    return;
                }

                if (!bodyData.length) return;
                if (uploadContactsInList == "true") {
                    updateListByFile(
                        listId,
                        {
                            title: title,
                            contacts: bodyData
                        }
                    ).then(({ payload }) => {
                        if (payload?.statusCode === "10000") {
                            setShowUploadListModal(false);
                            getCrmLists()
                            setSelectedFile(null)
                            setValue('title', '')
                        }
                    });
                } else {
                    addListByFile({
                        title: title,
                        contacts: bodyData
                    }).then(({ payload }) => {
                        if (payload?.statusCode === "10000") {
                            setShowUploadListModal(false);
                            getCrmLists()
                            setSelectedFile(null)
                            setValue('title', '')
                            setParams(`tab=Lists`)
                        }
                        setFileInputKey(Date.now());
                    });
                }


            }
        });
    };




    const onSubmit = (data: any) => {
        onUpload(data.title)
    }

    const handleCancel = () => {
        setShowUploadListModal(false);
        setSelectedFile(null);
        setValue('title', '');
        setFileInputKey(Date.now());
    }
    const handleRemoveFile = () => {
        setSelectedFile(null);
        setFileInputKey(Date.now());
    };


    const addContactsInList = () => {
        setParams(`tab=Lists&listId=${listId}&addContactsInList=true`)
        addContactsArrToList(crmList?.contacts)
    }


    const onUploadContactsInList = () => {
        setParams(`tab=Lists&listId=${listId}&uploadContactsInList=true`)
        setShowUploadListModal(true)
        setValue('title', crmList?.title);
    }


    const onDeleteCrmList = () => {
        deleteCrmList(SelectedListForDel).then(({ payload }) => {
            if (payload?.status === 200) {
                setShowDeleteModal(false)
                getCrmLists()

            }
        })
    }

    return (
        <>
            <div className='my-4'>
                {
                    listId ?
                        <div className={Styles.resposiveBtns}>
                            <Button label='+ Add Contact' color='secondary' onClick={addContactsInList} />
                            <Button label='Upload to List' onClick={onUploadContactsInList} />
                        </div>
                        :
                        <div className={Styles.resposiveBtns}>
                            <Button label='+ Add List' color='secondary' onClick={() => navigate(`/crm/add-list`)} />
                            <Button label='Upload List' onClick={() => setShowUploadListModal(true)} />
                        </div>
                }

            </div>
            {
                listId
                    ?
                    <div>
                        <ListDetails />
                    </div>
                    :
                    <div className='my-4'>
                        <div className={`${Styles.ScollableDivForList} w-100 mt-4`} >
                            <Table className={`${Styles.table}`}>
                                <tbody>
                                    {
                                        crmLists?.length ?
                                            crmLists?.map((list, index) => {
                                                return (
                                                    <tr key={`${list?._id}-${index}`}>
                                                        <td onClick={() => setParams(`tab=Lists&listId=${list?._id}`)} className='py-3'>{list?.title}</td>
                                                        <td onClick={() => setParams(`tab=Lists&listId=${list?._id}`)} className='py-3 graphik-reg'>{list?.contacts?.length} Contacts</td>
                                                        <td className='py-3 dflexCenter gap-2'>
                                                            <TooltipCustom
                                                                icon={<VscSend className='f24' onClick={()=>HandlePeoplesAddToSequenceList(list?.contacts,list?._id)} />}
                                                                content={"Add list to sequence"}
                                                                key={`sequence-${index}`}
                                                                placement='top-start'
                                                                contentColor={'c-primary'}
                                                            />
                                                            <TooltipCustom
                                                                icon={
                                                                    <MdDeleteOutline
                                                                        className='f24'
                                                                        onClick={() => {
                                                                            setSelectedListForDel(list?._id)
                                                                            setShowDeleteModal(true)
                                                                        }}
                                                                    />
                                                                }
                                                                content={"Delete List Permanently"}
                                                                key={`delete-list-${index}`}
                                                                placement='top-start'
                                                                contentColor={'c-primary'}
                                                            />
                                                        </td>
                                                    </tr>
                                                )
                                            })
                                            :
                                            <tr>
                                                <td className='p-4 graphik-reg' colSpan={3}>
                                                    No List Found
                                                </td>
                                            </tr>
                                    }
                                </tbody>
                            </Table>
                        </div>
                    </div>
            }
            <CreateSequenceForCRMListModal show={ShowSeqModal} onHide={() => setShowSeqModal(false)} ContactListToAddInSequence={ContactListToAddInSequence} selectedListId={selectedListId}/>

            <CommonModal
                show={ShowUploadListModal}
                setShow={(e) => {
                    setSelectedFile(null);
                    setValue('title', '');
                    setShowUploadListModal(e);
                    setFileInputKey(Date.now());
                }}
                Component={<>
                    <div className='dflexCenter justify-content-between'>
                        <p className='f28 graphik-medium'> {uploadContactsInList == "true" ? 'Update List' : 'Upload List'} </p>
                        <span className='c-gray cursor-pointer' onClick={handleCancel}> <RxCross2 /> </span>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)}>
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

                        <InputField control={control} name="title" label="List Name" placeholder="Name" />
                        <br />
                        <FileUploader
                            key={fileInputKey}
                            getUploadedFile={(e) => {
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
                                                <img fetchPriority="high" decoding="async"loading="lazy" src={docsIcon} alt="docsIcon" style={{ width: '100px' }} />
                                                <span onClick={handleRemoveFile} className="f30 c-secondary onhover-c-primary cursor-pointer"> <HiMiniXMark /> </span>
                                            </div>
                                            <p> {selectedFile?.name} </p>
                                        </div>
                                        <Button
                                            label="Upload File"
                                            isLoading={status === "pending"}
                                            disable={status === "pending"}
                                            type='submit'
                                        />
                                    </div>
                                    {
                                        duplicatedEmails?.length ?
                                            <>
                                                <p className='c-red'>{duplicatedEmails?.length} emails are duplicated, Kindly remove duplicated emails and upload file again</p>
                                                <ul className='my-2' style={{ maxHeight: '100px', overflow: 'auto' }}>
                                                    {
                                                        duplicatedEmails?.map((email, index) => {
                                                            return (
                                                                <li key={index}>{email}</li>
                                                            )
                                                        })
                                                    }
                                                </ul>
                                            </>
                                            :
                                            ''
                                    }
                                </>
                                : ''
                        }
                    </form>
                </>}
                size="w-800"
            />


            <CommonModal
                show={showDeleteModal}
                setShow={(e) => setShowDeleteModal(e)}
                Component={
                    <>
                        <div className='text-center'>
                            <img fetchPriority="high" decoding="async"loading="lazy" src={delImg} alt="Delete Icon" />
                            <br />
                            <Heading label='Are you Sure?' variant='heading2' />
                            <p className='f16 graphik-reg my-2'>You are deleting a List</p>
                            <p className={`f16 graphik-reg my-2 ${Styles.warning}`}>
                                All data will be deleted and cannot be undone. Do you still want to continue?
                            </p>
                            <Button
                                label='Delete List'
                                onClick={onDeleteCrmList}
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

export default ListTab