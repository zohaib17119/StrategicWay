import { useEffect, useState } from 'react'
import Styles from './styles.module.scss'
import { IoChevronBack } from 'react-icons/io5'
import Heading from 'src/components/common/Heading'
import RenderAvatar from 'src/components/common/RenderAvatar'
import Button from 'src/components/common/Button'
import { FaRegTrashCan } from 'react-icons/fa6'
import { Col, Row } from 'react-bootstrap'
import RobiAIEmailEditor from 'src/components/common/RobiAIEmailEditor'
import { useCrm } from 'src/hooks/form/useCrm'
import { getEmailHeader, getGmailSenderAddress, getStyledEmailBody } from 'src/helper/emailPartsExtracter'
import EmailiFrame from 'src/components/EmailiFrame'
import { dateFormatQA } from 'src/utils/date'
import { MdRefresh } from 'react-icons/md'
import InfiniteScroll from 'react-infinite-scroll-component'
import UserListLoader from 'src/components/SkeltonLoaders/UserListLoader'
import CommonModal from 'src/components/Modals/CommonModal'
import DeleteModalComponent from 'src/components/common/DeleteModal/DeleteModal'
import EmailAttachmentViewer from 'src/components/EmailAttachmentViewer'
import { useAuth } from 'src/hooks/useAuth'



const EmailTab = () => {
    const { user } = useAuth()

    const emailListLimit = 10;

    const [selectedEmail, setSelectedEmail] = useState(null)

    const [showReplyEditor, setShowReplyEditor] = useState(false)
    const [OutEmails, setOutEmails] = useState([])
    const [GoogleEmails, setGoogleEmails] = useState([])
    // Delete Modal State
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const [currentPage, setCurrentPage] = useState(1)
    const [hasMore, setHasMore] = useState(true)
    const [receivedNextLink, setReceivedNextLink] = useState<string | null>(null);
    const [sentNextLink, setSentNextLink] = useState<string | null>(null);

    const [newEmailBody, setNewEmailBody] = useState({
        subject: '',
        body: ''
    })


    const {
        getEmailsByGoogleAccount,
        deleteCrmEmail,
        getConnectedEmailAccDetails,
        getEmailsByOutlokAccount,
        store: { contact, emails: userEmails, connectedAcc, emailPagination, status }
    } = useCrm(null);

    const onReplyEmail = () => {
        setNewEmailBody({
            subject: `RE - ${selectedEmail?.subject || getEmailHeader(selectedEmail?.payload?.headers, 'Subject')}`,
            body: ''
        })
        setShowReplyEditor(true)
    }


    useEffect(() => {
        if (!contact?.email) return
        if (user?.thirdPartyAuthTokens?.accountType === "GOOGLE") {
            fetchGogleEmails(true)
        }
        if (user?.thirdPartyAuthTokens?.accountType === "MICROSOFT") {
            fetchOutEmails(true)
        }
    }, [user, contact])



    const onDeleteEmail = async () => {
        if (!selectedEmail?.id) return
        try {
            await deleteCrmEmail(selectedEmail?.id).then(({ payload }) => {
                console.log("payload ", payload)
                if (payload?.data?.status === 200) {
                    setSelectedEmail(null);
                    if (user?.thirdPartyAuthTokens?.accountType === "GOOGLE") {
                        fetchGogleEmails(true)
                    }
                    if (user?.thirdPartyAuthTokens?.accountType === "MICROSOFT") {
                        fetchOutEmails(true)
                    }
                }
            })
        } catch (error) {
            console.error("Error deleting email:", error);
        } finally {
            setShowDeleteModal(false);
        }
    }



    useEffect(() => {
        if (user?.thirdPartyAuthTokens?.access_token) {
            getConnectedEmailAccDetails(user?.thirdPartyAuthTokens?.accountType)
        }
    }, [user])






    const fetchOutEmails = async (fetchNew = false) => {
        if (fetchNew) {
            const result = await getEmailsByOutlokAccount(contact?.email)
            setOutEmails(result?.payload?.emails)
            setReceivedNextLink(result?.payload?.receivedNextLink || null);
            setSentNextLink(result?.payload?.sentNextLink || null);
            setHasMore(true)
            setCurrentPage(1)
        } else {
            const result = await getEmailsByOutlokAccount(contact?.email, receivedNextLink, sentNextLink)
            setOutEmails([...OutEmails, ...result.payload.emails])
            setReceivedNextLink(result?.payload?.receivedNextLink || null);
            setSentNextLink(result?.payload?.sentNextLink || null);
            if (!result?.payload?.receivedNextLink && !result?.payload?.sentNextLink) return setHasMore(false)
            setCurrentPage(prevState => prevState + 1)
        }
    };



    const fetchGogleEmails = async (fetchNew = false) => {
        const emailQuery = contact?.email ? `from:(${contact?.email}) OR to:(${contact?.email})` : '';
        if (fetchNew) {
            const res = await getEmailsByGoogleAccount({ page: 1, limit: emailListLimit, query: emailQuery })
            setGoogleEmails(res?.payload?.result)
            setHasMore(true)
            setCurrentPage(1)
        } else {
            const res = await getEmailsByGoogleAccount({ page: 1, limit: emailListLimit, query: emailQuery }, emailPagination?.nextLink)
            setGoogleEmails([...GoogleEmails, ...res.payload.result])
            if (!res?.payload?.nextPageToken) return setHasMore(false)
            setCurrentPage(prevState => prevState + 1)
        }
    }

    const sendEmailCallback = () => {
        setShowReplyEditor(false)
        if (user?.thirdPartyAuthTokens?.accountType === "GOOGLE") {
            fetchGogleEmails(true)
        }
        if (user?.thirdPartyAuthTokens?.accountType === "MICROSOFT") {
            fetchOutEmails(true)
        }
    }



    return (
        <>
            {
                selectedEmail ?
                    <>
                        {
                            showReplyEditor ?
                                <div className={`${Styles.editor}  mt-4 pt-4`}>
                                    <span className="f24 cursor-pointer" onClick={() => setShowReplyEditor(false)}> <IoChevronBack /> </span>
                                    <div className='mt-4'>
                                        <RobiAIEmailEditor
                                            from={connectedAcc?.mail || connectedAcc?.email}
                                            to={contact?.email}
                                            emailBody={newEmailBody}
                                            setEmailBody={setNewEmailBody}
                                            callback={sendEmailCallback}
                                            contactId={contact?._id}
                                            isReply={showReplyEditor}
                                        />
                                    </div>
                                </div>
                                :
                                <>
                                    <div className='mt-4 py-4'>
                                        <span className="f24 cursor-pointer" onClick={() => setSelectedEmail(null)}> <IoChevronBack /> </span>
                                        <div className={`${Styles.emailHead} dflexCenter justify-content-between `}>
                                            {
                                                selectedEmail?.subject ?
                                                    <Heading label={selectedEmail?.subject} variant='heading4' customClasses='mt-4' />
                                                    :
                                                    <Heading label={getEmailHeader(selectedEmail.payload.headers, 'Subject')} variant='heading4' customClasses='mt-4' />
                                            }
                                            {
                                                selectedEmail?.sentDateTime ?
                                                    <span className='graphik-reg f16'>{dateFormatQA(selectedEmail?.sentDateTime)}</span>
                                                    :
                                                    <span className='graphik-reg f16'>{dateFormatQA(getEmailHeader(selectedEmail?.payload?.headers, 'Date'))}</span>
                                            }
                                        </div>
                                    </div>
                                    <Row>
                                        <Col md={6}>
                                            <div className='dflexCenter gap-3'>
                                                {/* <RenderAvatar name={contact?.name} varaint='round' size='small' image={user?.profilePicUrl} /> */}
                                                {
                                                    selectedEmail?.from?.emailAddress?.address === contact.email ?
                                                        // contact.name
                                                        <RenderAvatar name={contact?.name} varaint='round' size='small' customClass='avatar-cover' />
                                                        :
                                                        <RenderAvatar name={`${user?.firstName} ${user?.lastName}`} varaint='round' size='small' image={user?.profilePicUrl} customClass='avatar-cover' />
                                                }
                                                <div>
                                                    <p className='graphik-medium f16'>
                                                        {
                                                            selectedEmail?.from?.emailAddress?.address ?
                                                                <span className='text-capitalize'>
                                                                    {selectedEmail?.from?.emailAddress?.address === contact.email ? contact.name : `${user.firstName} ${user.lastName}`}
                                                                </span>
                                                                :
                                                                <span className='text-capitalize'>
                                                                    {getGmailSenderAddress(getEmailHeader(selectedEmail.payload.headers, 'From')) === contact.email ? contact.name : `${user.firstName} ${user.lastName}`}
                                                                </span>
                                                        }
                                                    </p>
                                                    <p className='graphik-reg f16'>
                                                        {/* To {user?.firstName} {user?.lastName} */}
                                                        <span>To </span>
                                                        {
                                                            selectedEmail?.toRecipients?.length ?
                                                                <span className='text-capitalize'>
                                                                    {selectedEmail?.toRecipients[0]?.emailAddress?.address === contact.email ? contact.name : `${user.firstName} ${user.lastName}`}
                                                                </span>
                                                                :
                                                                <span className='text-capitalize'>
                                                                    {getGmailSenderAddress(getEmailHeader(selectedEmail.payload.headers, 'To')) === contact.email ? contact.name : `${user.firstName} ${user.lastName}`}
                                                                </span>
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col md={6} className='text-right'>
                                            <Button label='Reply' variant='outlined' onClick={onReplyEmail} />
                                            <span className='c-red mx-4 cursor-pointer' onClick={() => setShowDeleteModal(true)}> <FaRegTrashCan /> </span>
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col md={12}>
                                            {
                                                <EmailiFrame content={selectedEmail?.body?.content ? selectedEmail?.body?.content : getStyledEmailBody(selectedEmail)} />
                                            }
                                            {
                                                selectedEmail?.attachments ?
                                                    <EmailAttachmentViewer attachments={selectedEmail?.attachments} key={Math.random()} accountType={user?.thirdPartyAuthTokens?.accountType} />
                                                    :
                                                    ''
                                            }
                                        </Col>
                                    </Row>
                                </>

                        }

                    </>
                    :
                    <div>

                        {
                            showReplyEditor ?
                                <div className={`${Styles.editor}  mt-4 pt-4`}>
                                    <span className="f24 cursor-pointer" onClick={() => setShowReplyEditor(false)}> <IoChevronBack /> </span>
                                    <div className='mt-4'>
                                        <RobiAIEmailEditor
                                            from={connectedAcc?.mail || connectedAcc?.email}
                                            to={contact?.email}
                                            emailBody={newEmailBody}
                                            setEmailBody={setNewEmailBody}
                                            callback={sendEmailCallback}
                                            contactId={contact?._id}
                                        />
                                    </div>
                                </div>
                                :
                                <div className='dflexCenter justify-content-between'>
                                    <p className='f20 graphik-medium mt-4 py-4'>Emails</p>
                                    <Button
                                        type='button'
                                        label='Compose'
                                        onClick={() => setShowReplyEditor(true)}
                                    />
                                </div>
                        }
                        {
                            GoogleEmails?.length && !showReplyEditor ?
                                <div>
                                    <div>
                                        <button
                                            className='f22'
                                            onClick={() => {
                                                setGoogleEmails([])
                                                fetchGogleEmails(true)
                                            }
                                            }
                                        >
                                            <MdRefresh />
                                        </button>
                                    </div>
                                    <div style={{ maxHeight: '300px', overflow: 'auto' }}>
                                        <InfiniteScroll
                                            dataLength={currentPage * 20}
                                            next={() => fetchGogleEmails()}
                                            hasMore={hasMore}
                                            height={'300px'}
                                            className={`${Styles.userListScroll} scrollbar-none`}
                                            loader={<UserListLoader />}
                                        >
                                            {
                                                GoogleEmails?.map((email, index) => {
                                                    return (
                                                        <div
                                                            key={`${email?.id}_${index}`}
                                                            className={`${Styles.emailContMain} py-4 cursor-pointer`} onClick={() => setSelectedEmail(email)}>
                                                            <p className={`${Styles.emailUsername} graphik-reg oneline-text`}>
                                                                {
                                                                    connectedAcc?.email && getEmailHeader(email.payload.headers, 'From') === connectedAcc?.email ? 'You' : getEmailHeader(email.payload.headers, 'From')
                                                                }
                                                            </p>
                                                            <p className={`${Styles.emailSubj} graphik-medium px-2 oneline-text`}>{getEmailHeader(email.payload.headers, 'Subject')}</p>
                                                            <p className={`${Styles.emailBody} graphik-reg c-gray oneline-text px-2`}>
                                                                {email?.snippet || '...'}
                                                            </p>
                                                            <p className={`${Styles.emailDate} graphik-reg px-2 oneline-text text-right`}>{dateFormatQA(getEmailHeader(email?.payload?.headers, 'Date'))}</p>
                                                        </div>
                                                    )
                                                })
                                            }
                                        </InfiniteScroll>
                                    </div>
                                </div>
                                :
                                ''
                        }


                        {
                            !userEmails?.length && OutEmails?.length && !showReplyEditor ?
                                <div>
                                    <div>
                                        <button
                                            className='f22'
                                            onClick={() => {
                                                setOutEmails([])
                                                fetchOutEmails(true)
                                            }
                                            }
                                        >
                                            <MdRefresh />
                                        </button>
                                    </div>
                                    <div style={{ maxHeight: '300px', overflow: 'auto' }}>
                                        <InfiniteScroll
                                            dataLength={currentPage * 20}
                                            next={() => fetchOutEmails()}
                                            hasMore={hasMore}
                                            height={'300px'}
                                            className={`${Styles.userListScroll} scrollbar-none`}
                                            loader={<UserListLoader />}
                                        >
                                            {
                                                OutEmails?.map((email, index) => {
                                                    return (
                                                        <div
                                                            key={`${email?.id}-${index}`}
                                                            className={`${Styles.emailContMain} py-4 cursor-pointer`} onClick={() => setSelectedEmail(email)}
                                                        >
                                                            <p className={`${Styles.emailUsername} graphik-reg oneline-text`}>
                                                                {
                                                                    email?.sender?.emailAddress?.address === contact?.email ? email?.sender?.emailAddress?.name : 'You'
                                                                }
                                                            </p>
                                                            <p className={`${Styles.emailSubj} graphik-medium px-2 oneline-text`}>{email?.subject}</p>
                                                            <p className={`${Styles.emailBody} graphik-reg c-gray oneline-text px-2`}>
                                                                {/* {email?.bodyPreview || email?.body?.content || '...'} */}
                                                                {email?.bodyPreview || '...'}
                                                            </p>
                                                            <p className={`${Styles.emailDate} graphik-reg px-2 oneline-text text-right`}>{dateFormatQA(email?.receivedDateTime)}</p>
                                                        </div>
                                                    )
                                                })
                                            }
                                        </InfiniteScroll>
                                    </div>
                                </div>
                                :
                                ''
                        }
                        {
                            !GoogleEmails?.length && !OutEmails?.length && !showReplyEditor && status !== "pending" ?
                                'No Emails Available'
                                :
                                ''
                        }
                    </div>

            }
            <CommonModal
                show={showDeleteModal}
                setShow={setShowDeleteModal}
                Component={
                    <DeleteModalComponent
                        setShow={setShowDeleteModal}
                        onSubmit={onDeleteEmail}
                        deleteValueKey="email"
                        deleteValueTitle={selectedEmail?.subject || (selectedEmail?.payload?.headers ? getEmailHeader(selectedEmail.payload.headers, 'Subject') : '')}
                        status={status}
                    />
                }
            />
        </>
    )
}

export default EmailTab