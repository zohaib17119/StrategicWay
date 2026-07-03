import { Tab, Tabs } from 'react-bootstrap'
import { IoChevronBack } from 'react-icons/io5'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Heading from 'src/components/common/Heading'
import RenderAvatar from 'src/components/common/RenderAvatar'
import { MdOutlineCall, MdOutlineEmail } from 'react-icons/md'
import { FaLinkedin } from 'react-icons/fa'
import OverviewTab from './OverviewTab'
import EmailTab from './EmailTab'
import CallsTab from './CallsTab'
import MeetingTab from './MeetingTab'
import NotesTab from './NotesTab'
import { useCrm } from 'src/hooks/form/useCrm'
import { useEffect } from 'react'
import Styles from './styles.module.scss'
import MessagesTab from './MessagesTab'
import { startCall } from 'src/store/apps/CallClient'
import { useDispatch } from 'react-redux'

const CustomerDetails = () => {

    const dispatch = useDispatch();

    const {
        getCrmActivity,
        store: { contact }
    } = useCrm(null);


    const navigate = useNavigate()

    const [searchParams, setSearchParams] = useSearchParams();
    const activeTab = searchParams.get("tab") || "Overview";

    const handleCall = (contact) => {
        dispatch(startCall(contact))
    };

    const handleTabSelect = (key) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set("tab", key); // Update tab while keeping other params
        setSearchParams(newParams);
    };

    useEffect(() => {
        if (!contact?._id) return
        getCrmActivity(contact?._id)
    }, [contact])


    return (
        <div>
            <div className={Styles.topHeading}>
                <Heading label='Customer Relationship Management' variant='heading2' customClasses='mt-4' />
            </div>
            <div className='mt-4 py-4'>
                <div className='dflexCenter gap-md-4 gap-2'>
                    <span className="f24 cursor-pointer" onClick={() => navigate('/crm?tab=Contacts')}> <IoChevronBack /> </span>
                    <RenderAvatar
                        name={contact?.name}
                        varaint='round'
                        size='small'
                        customClass='crmAvatar'
                    />

                    <p className={`${Styles.responsiveName} f32 graphik-reg`}> {contact?.name} </p>
                    <div className='dflexCenter gap-3 px-4'>
                        <span className='f22 cursor-pointer' onClick={() => navigate(`/crm/email?email=${contact.email}&contactId=${contact._id}`)}><MdOutlineEmail /></span>
                        <span className='f22 cursor-pointer' onClick={() => handleCall(contact)}><MdOutlineCall /></span>
                        <span className='f22 cursor-pointer'>
                            <a href={contact?.linkedinUrl || "https://linkedin.com"} target="_blank" rel="noopener noreferrer">
                                <FaLinkedin />
                            </a>
                        </span>
                    </div>
                </div>
                <div className='mt-4'>
                    <Tabs
                        defaultActiveKey="Overview"
                        id="uncontrolled-tab-example"
                        className={`crmUserDetailsTabs`}
                        onSelect={handleTabSelect}
                        activeKey={activeTab}
                    >
                        <Tab eventKey="Overview" title="Overview">
                            <OverviewTab />
                        </Tab>
                        <Tab eventKey="Emails" title="Emails">
                            {
                                activeTab === "Emails" &&
                                <EmailTab />
                            }
                        </Tab>
                        <Tab eventKey="Calls" title="Calls">
                            <CallsTab contactInfo={contact} />
                        </Tab>
                        <Tab eventKey="Messages" title="Messages">
                            <MessagesTab />
                        </Tab>
                        <Tab eventKey="Meetings" title="Meetings">
                            <MeetingTab />
                        </Tab>
                        <Tab eventKey="Notes" title="Notes">
                            <NotesTab />
                        </Tab>
                    </Tabs>
                </div>
            </div>
        </div>
    )
}

export default CustomerDetails