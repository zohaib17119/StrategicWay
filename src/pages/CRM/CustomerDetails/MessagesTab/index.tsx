import { useState, useEffect, useRef } from 'react'
import Styles from './styles.module.scss'
import Button from 'src/components/common/Button'
import { useCrm } from 'src/hooks/form/useCrm';
import RenderAvatar from 'src/components/common/RenderAvatar';
import { FiSend, FiX } from 'react-icons/fi';
import Heading from 'src/components/common/Heading';
import SkeletonLoading from 'src/components/SkeletonLoading';
import CrmMessageSkeletonLoader from 'src/components/SkeltonLoaders/CrmMessageSkeletonLoader';
import { PiChatsLight } from "react-icons/pi";
import { dateFormatQA } from 'src/utils/date';
import { useAuth } from 'src/hooks/useAuth';

const dateFormat = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
};

const exampleMessages = [
  {
    _id: '1',
    name: 'ru anderson',
    meta: { message: 'Hello, how are you?' },
    createdAt: new Date().toString(),
    from: 'other'
  },
  {
    _id: '2',
    name: 'ru anderson',
    meta: { message: 'I am fine, thank you!' },
    createdAt: new Date().toString(),
    from: 'other'
  }
];

const MessagesTab = () => {
    const  {user :currentUser } = useAuth()

    const [isComposeVis, setIsComposeVis] = useState(false)
    const [Msg, setMsg] = useState('')
    const [isSending, setIsSending] = useState(false)
    const [isLoadingMessages, setIsLoadingMessages] = useState(true)
    const [replyTo, setReplyTo] = useState(null)
    const { sendMsgFromCrm, getCrmActivity, store: { contact, contactSms } } = useCrm(null);
    // Ref for the messages container to enable scrolling
    const messagesEndRef = useRef(null);
    const messagesContainerRef = useRef(null);

    useEffect(() => {
        if (exampleMessages.length > 0 || contactSms.length > 0) {
            setIsComposeVis(true);
        }
    }, [exampleMessages, contactSms]);

    // Function to scroll to the bottom of messages
    const scrollToBottom = () => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ 
                behavior: 'smooth',
                block: 'end'
            });
        }
    };

    // Auto-scroll when messages change
    useEffect(() => {
        scrollToBottom();
    }, [contactSms]);

    // Auto-scroll after sending message completes
    useEffect(() => {
        if (!isSending && contactSms.length > 0) {
            // Small delay to ensure DOM is updated
            setTimeout(() => {
                scrollToBottom();
            }, 100);
        }
    }, [isSending, contactSms.length]);

    const sendMessage = async () => {
        if (!Msg.length || !contact.phoneNumber) return
        setIsSending(true);
        let bodyData = {
            accessToken: "abc",
            type: 'SMS',
            contactId: contact?._id,
            meta: {
                to: contact?.phoneNumber,
                from: "(470) 942-2795",
                message: Msg.trim(),
            }
        }
        let res = await sendMsgFromCrm(bodyData)
        if (res?.payload?.status === 200) {
            setIsComposeVis(false)
            setIsLoadingMessages(true)
            await getCrmActivity(contact._id)
            setReplyTo(null)
            setMsg('')
            setIsLoadingMessages(false)
        }
        setIsSending(false);
    }

    const handleReply = (message) => {
        setReplyTo(message)
    }

    const cancelReply = () => {
        setReplyTo(null)
    }
    const shouldShowSkeleton = isLoadingMessages || !isSending;

    return (
        <div className={Styles.messagesTab}>
            <div className="row mt-5 ">
                <div className="col-lg-6">
                    <h3>Messages</h3>
                </div>
                <div className="col-lg-6 d-flex justify-content-end">
                    {exampleMessages.length === 0 && contactSms.length === 0 && (
                        <Button
                            type='button'
                            label='Compose'
                            onClick={() => setIsComposeVis(!isComposeVis)}
                        />
                    )}
                </div>
            </div>
            <div className={`${Styles.messagesTab} row mt-4`}>
                <SkeletonLoading loaded={shouldShowSkeleton} loader={<CrmMessageSkeletonLoader />}>
                <div className={Styles.messagesTable} ref={messagesContainerRef}>
                    {/* {exampleMessages.map((message, index) => (
                        <div key={index} className={`row align-items-center py-3 ${Styles.tableHeader} ${message.from === 'other' ? Styles.otherUser : ''}`}>
                            <div className="col-lg-12 d-flex align-items-center gap-3">
                                <RenderAvatar name={message.name} varaint='round' size='x-small' />
                                <h6 className={Styles.name}>{message.name}</h6>
                                <h6 className={Styles.date}>{dateFormat(message?.createdAt.toString())}</h6>
                            </div>
                            <div className="col-lg-12">
                                <div className={Styles.messageBox}>
                                    <p className={Styles.text}>{message?.meta?.message}</p>
                                    <button onClick={() => handleReply(message)} className={Styles.replyBtn}>
                                    Reply
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))} */}
                    {contactSms.length > 0 ? ( 
                    contactSms.map((message, index) => (
                    
                        <div key={index} className={`row align-items-center py-3 ${Styles.tableHeader}`}>
                            <div className="col-lg-12 d-flex align-items-center gap-3">
                                <RenderAvatar image={currentUser?.profilePicUrl} name={`${currentUser?.firstName} ${currentUser?.lastName}`} varaint='round' size='m-small' />
                                <Heading label={`${currentUser?.firstName} ${currentUser?.lastName}`} className='f16 graphik-medium' />
                                <Heading label={`${dateFormatQA(message?.createdAt)}`} className="f16 c-gray graphik-reg"/>
                                <Heading label={`${dateFormat(message?.createdAt.toString())}`} className="f16 c-gray graphik-reg"/>
                            </div>
                            <div className="col-lg-12">
                                <div className={Styles.messageBox}>
                                    <p className={Styles.text}>{message?.meta?.message}</p>
                                </div>
                            </div>
                        </div>
                   
                    ))
                    ) : (
                        <div className={`${Styles.noMessagesContainer} text-center py-5`}>
                            <div className={Styles.noMessagesIcon}>
                                <PiChatsLight />
                            </div>
                            <h4 className="mt-3 mb-2">No Messages Found</h4>
                            <p className="text-muted mb-4">
                                No conversation history available for this contact yet.<br/>
                                Start a conversation by sending your first message below.
                            </p>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
                </SkeletonLoading>
                {
                    
                        <div className={`d-flex align-items-center ${Styles.bottomDiv} mt-4`}>
                            {replyTo && (
                                <div className={Styles.replyBox}>
                                    <p>Replying to: {replyTo.meta.message}</p>
                                    <button onClick={cancelReply} className={Styles.cancelReplyBtn}>
                                        <FiX size={16} />
                                    </button>
                                </div>
                            )}
                            <input type='text' placeholder='Type a message' value={Msg} onChange={(e) => setMsg(e.target.value)} className={Styles.messageInput} />
                            <button 
                                onClick={() => sendMessage()} 
                                className={`${Styles.sendBtn} ${isSending ? Styles.disabled : ''}`} 
                                disabled={isSending}
                            > 
                                <FiSend size={24} />
                            </button>
                        </div>
                }
            </div>
        </div>
    )
}

export default MessagesTab