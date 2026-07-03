import Heading from 'src/components/common/Heading'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { IoChevronBack } from 'react-icons/io5';
import { Col, Row, Tab, Tabs } from 'react-bootstrap';
import Styles from './styles.module.scss'
import { FaCheck } from 'react-icons/fa';
import DealOverviewTab from './DealOverviewTab';
import { FaXmark } from 'react-icons/fa6';
import { useCrm } from 'src/hooks/form/useCrm';
import { CrmLifeCycleStages } from 'src/constants/crm';
import DealEmailTab from './DealEmailTab';
import DealMeetingTab from './DealMeetingTab';
import DealNotesTab from './DealNotesTab';
import { useEffect } from 'react';
import CallsTab from '../../CustomerDetails/CallsTab';


const DealDetails = () => {

    const {
        getCrmDealById,
        getCrmDealActivity,
        store: { crmDeal }
    } = useCrm(null);

    const [searchParams, setSearchParams] = useSearchParams();
    const activeTab = searchParams.get("tab") || "Overview";


    const id = searchParams.get('id');

    const navigate = useNavigate();

    const handleTabSelect = (key) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set("tab", key); // Update tab while keeping other params
        setSearchParams(newParams);
    };


    useEffect(() => {
        if (!id) return
        getCrmDealActivity(id)
        getCrmDealById(id)
    }, [id])




    return (
        <div>
            <Heading label='Customer Relationship Management' variant='heading2' customClasses='mt-4' />
            <Row className='mt-4'>
                <Col md={6} className='mt-4 pt-4'>
                    <div className='dflexCenter gap-3'>
                        <span className="f24 cursor-pointer" onClick={() => navigate('/crm')}> <IoChevronBack /> </span>
                        <span className='f32 graphik-reg text-capitalize'>{crmDeal?.name} - {crmDeal?.organization?.name}</span>
                    </div>
                </Col>
                <Col md={6} className='mt-4 pt-4'>
                    <p className='f32 graphik-reg text-right'>${crmDeal?.value}</p>
                </Col>
            </Row>
            <Row>
                <Col md={3}>
                    <div className={`${Styles.arrowDiv} ${Styles.arrowDivAfter} dflexCenter gap-2 ${Styles.activeTab1}`}>
                        <span className='oneline-text'>Approach</span>
                        {
                            crmDeal?.stage === CrmLifeCycleStages?.Approach || crmDeal?.stage === CrmLifeCycleStages?.Discovery || crmDeal?.stage === CrmLifeCycleStages.ValueProposition || crmDeal?.stage === CrmLifeCycleStages.Close || crmDeal?.stage === CrmLifeCycleStages.Pending || crmDeal?.stage === CrmLifeCycleStages.Lost ?
                                <span className='f14'><FaCheck /></span>
                                : ''
                        }
                    </div>
                </Col>
                <Col md={3}>
                    <div className={`${Styles.arrowDiv}  ${Styles.arrowDivBefore} ${Styles.arrowDivAfter} dflexCenter gap-2 ${Styles.activeTab2}`}>
                        <span className='oneline-text'>Discovery</span>
                        {
                            crmDeal?.stage === CrmLifeCycleStages?.Discovery || crmDeal?.stage === CrmLifeCycleStages.ValueProposition || crmDeal?.stage === CrmLifeCycleStages.Close || crmDeal?.stage === CrmLifeCycleStages.Pending || crmDeal?.stage === CrmLifeCycleStages.Lost ?
                                <span className='f14'><FaCheck /></span>
                                : ''
                        }
                    </div>
                </Col>
                <Col md={3}>
                    <div className={`${Styles.arrowDiv}  ${Styles.arrowDivBefore} ${Styles.arrowDivAfter} dflexCenter gap-2 ${Styles.activeTab3}`}>
                        <span className='oneline-text'>Value Proposition</span>
                        {
                            crmDeal?.stage === CrmLifeCycleStages.ValueProposition || crmDeal?.stage === CrmLifeCycleStages.Close || crmDeal?.stage === CrmLifeCycleStages.Pending || crmDeal?.stage === CrmLifeCycleStages.Lost ?
                                <span className='f14'><FaCheck /></span>
                                : ''
                        }
                    </div>
                </Col>
                <Col md={3}>
                    <div className={`${Styles.arrowDiv}  ${Styles.arrowDivBefore} ${Styles.arrowDivAfter} dflexCenter gap-2
                    ${crmDeal?.stage === CrmLifeCycleStages.Close ? Styles.activeTab4 : ''}
                    ${crmDeal?.stage === CrmLifeCycleStages.Pending ? Styles.activeTab5 : ''}
                    ${crmDeal?.stage === CrmLifeCycleStages.Lost ? Styles.activeTab6 : ''}
                    ${crmDeal?.stage !== CrmLifeCycleStages.Pending ? Styles.activeTab4 : ''}
                    ${crmDeal?.stage !== CrmLifeCycleStages.Lost ? Styles.activeTab4 : ''}

                    `}>
                        <span className='oneline-text'>
                            {
                                crmDeal?.stage === CrmLifeCycleStages.Pending || crmDeal?.stage === CrmLifeCycleStages.Lost
                                    ?
                                    crmDeal?.stage
                                    :
                                    'Close'
                            }
                        </span>
                        {
                            crmDeal?.stage === CrmLifeCycleStages.Close ?
                                <span className='f14'><FaCheck /></span>
                                : ''
                        }
                        {
                            crmDeal?.stage === CrmLifeCycleStages.Pending ?
                                <span className='f20'> ...</span>
                                : ''
                        }
                        {
                            crmDeal?.stage === CrmLifeCycleStages.Lost ?
                                <span className='f14'><FaXmark /></span>
                                : ''
                        }
                    </div>
                </Col>
            </Row>
            <div className='mt-4'>
                <Tabs
                    defaultActiveKey="Overview"
                    id="uncontrolled-tab-example"
                    className={`crmUserDetailsTabs`}
                    onSelect={handleTabSelect}
                    activeKey={activeTab}
                >
                    <Tab eventKey="Overview" title="Overview">
                        <DealOverviewTab />
                    </Tab>
                    <Tab eventKey="Emails" title="Emails">
                        {
                            activeTab === "Emails" &&
                            <DealEmailTab />
                        }
                    </Tab>
                    <Tab eventKey="Calls" title="Calls">
                        <CallsTab contactInfo={crmDeal?.contactId} />
                    </Tab>
                    <Tab eventKey="Meetings" title="Meetings">
                        <DealMeetingTab />
                    </Tab>
                    <Tab eventKey="Notes" title="Notes">
                        <DealNotesTab />
                    </Tab>
                </Tabs>
            </div>
        </div>
    )
}

export default DealDetails