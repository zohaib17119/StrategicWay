import { Col, Row, Tab, Tabs } from 'react-bootstrap'
import Heading from 'src/components/common/Heading'
import Styles from './styles.module.scss'
import { useEffect, useState } from 'react'
import TooltipCustom from 'src/components/common/TooltipCustom'
import ListTab from './ListTab'
import DealsTab from './DealsTab'
import globalStyles from 'src/global.module.scss'
import { IoInformationCircleOutline } from 'react-icons/io5'
import RecognitionGraph from 'src/components/Graphs/RecognitionGraph'
import ContactsTab from './ContactsTab'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useCrm } from 'src/hooks/form/useCrm'
import Button from 'src/components/common/Button'
import { useAuth } from 'src/hooks/useAuth'

type ITabKeys = "Contacts" | "Lists" | "Deals"

const CRM = () => {
    const { user } = useAuth()
    const [params, setParams] = useSearchParams()
    const tab = params.get("tab") as ITabKeys

    const isValidTabKey = (key: string | null): key is ITabKeys => {
        return key === "Contacts" || key === "Lists" || key === "Deals";
    };

    const [selectedtab, setSelectedtab] = useState<ITabKeys>(isValidTabKey(tab) ? tab : "Deals")
    const navigate = useNavigate();

    const onTabChange = (key: ITabKeys) => {
        setSelectedtab(key)
        setParams(`tab=${key}`)
    }

    const { updateCrmContactStats, getCrmStats, initManualCall, store: { crmStats } } = useCrm(null);


    // Calling API to Update Crm Statistics
    useEffect(() => {
        updateCrmContactStats()
    }, [])


    useEffect(() => {
        getCrmStats()
    }, [])


    return (
        <div>
            <div className={Styles.topHeading}>
                <Heading label='Customer Relationship Management' variant='heading2' customClasses='mt-4' />
            </div>
            {
                !user?.thirdPartyAuthTokens?.access_token || !user?.business?.phone?.id ?
                    <div className={`${Styles.connectEmailDiv}  dflexCenter justify-content-between my-4`}>
                        <span className='graphik-reg f14'>
                            Connect your
                            {!user?.thirdPartyAuthTokens?.access_token && ' email '}
                            {!user?.thirdPartyAuthTokens?.access_token && ' and '}
                            {!user?.business?.phone && ' phone number '}
                            to start managing prospects and contacts seamlessly</span>
                        <Button label='Connect' color='secondary' size='smallBtn' onClick={() => navigate(`/setting/account-sync`)} />
                    </div>
                    : ''
            }
            <div className={`${Styles.mainDivCRM}`}>
                {
                    selectedtab === "Deals" ?
                        <>
                            <Row className='mt-4 justify-content-center'>
                                <Col lg={4} md={6} className='mt-2'>
                                    <div className={`${globalStyles.cardboxshadowqa} text-center`}>
                                        <p className='graphik-reg f14 my-1'>Current Deals in Pipeline</p>
                                        <p className='graphik-medium f24 my-1 c-primary'>${Math.round(crmStats?.deal?.DealsInPipelineValue) || 0}</p>
                                        <p className='graphik-reg f14 my-1 c-gray'>Avg ${Math.round(crmStats?.deal?.DealsInPipelineValueAvg) || 0} per deal</p>
                                    </div>
                                </Col>
                                <Col lg={4} md={6} className='mt-2'>
                                    <div className={`${globalStyles.cardboxshadowqa} text-center`}>
                                        <p className='graphik-reg f14 my-1'>Deals Closed Won</p>
                                        <p className='graphik-medium f24 my-1 c-primary'>{Math.round(crmStats?.deal?.dealsClosedWonCount) || 0}</p>
                                        <p className='graphik-reg f14 my-1 c-gray'>Avg ${Math.round(crmStats?.deal?.dealsClosedWonAvg) || 0} per deal</p>
                                    </div>
                                </Col>
                                <Col lg={4} md={6} className='mt-2'>
                                    <div className={`${globalStyles.cardboxshadowqa} text-center`}>
                                        <p className='graphik-reg f14 my-1'>Total Deal Revenue</p>
                                        <p className='graphik-medium f24 my-1 c-primary'>${Math.round(crmStats?.deal?.totalRevenue) || 0}</p>
                                        <p className='graphik-reg f14 my-1 c-gray'>Avg ${Math.round(crmStats?.deal?.totalRevenueAvg) || 0} per deal</p>
                                    </div>
                                </Col>
                            </Row>
                            <div className={`${globalStyles.cardboxshadowqa}  mt-4`}>
                                <Row className='align-items-center'>
                                    <Col lg={5}>
                                        <div>
                                            <p className={`${Styles.centerPara} f26 dflexCenter gap-3 my-2`}>
                                                <span>Current Engagement</span>
                                                <TooltipCustom
                                                    content='Get helpful hints based on who is being nurtured, and who is engaging with your marketing efforts. Engagement is filtered by user, but is independent of date range.'
                                                    icon={<IoInformationCircleOutline className='c-gray' />}
                                                    key='curEng'
                                                    contentFont='graphik-reg-i'
                                                />
                                            </p>
                                            <p className={`${Styles.centerPara} f16  my-3`}>
                                                <span className='graphik-reg'>Your Nurture Score is </span>
                                                <span className='graphik-medium'>
                                                    {
                                                        crmStats?.contact?.nurturedPerc > crmStats?.contact?.engagedPerc ?
                                                            'High'
                                                            :
                                                            'Low'
                                                    }
                                                </span>
                                            </p>
                                            <p className={`${Styles.centerPara} f16  my-3`}>
                                                <span className='graphik-reg'>Your Engagement Score is </span>
                                                <span className='graphik-medium'>
                                                    {
                                                        crmStats?.contact?.engagedPerc > crmStats?.contact?.nurturedPerc ?
                                                            'High'
                                                            :
                                                            'Low'
                                                    }
                                                </span>

                                            </p>
                                        </div>
                                    </Col>
                                    <Col lg={7}>
                                        <Row className={`${Styles.currEngMain}`}>
                                            <Col md={6} className='text-center'>
                                                <RecognitionGraph percent={Math.round(crmStats?.contact?.nurturedPerc) || 0} label='' textColor='gray' borderColor='yellow' fontSize={30} />
                                                <div className='dflexCenter justify-content-center gap-2 text-center'>
                                                    <span className='dotBadge bg-yellow'></span>
                                                    <span className='graphik-reg f14'>Nurtured</span>
                                                    <TooltipCustom
                                                        content='Contacts in a follow-up status that have been contacted in the past 30 days.'
                                                        icon={<IoInformationCircleOutline className='c-gray' />}
                                                        key='curEng'
                                                        contentFont='graphik-reg-i'
                                                    />
                                                </div>
                                            </Col>
                                            <Col md={6}>
                                                <RecognitionGraph percent={Math.round(crmStats?.contact?.engagedPerc) || 0} label='' textColor='gray' borderColor='secondary' fontSize={30} />
                                                <div className='dflexCenter justify-content-center gap-2'>
                                                    <span className='dotBadge' style={{ backgroundColor: '#1E70A0' }}></span>
                                                    <span className='graphik-reg f14'>Engaged</span>
                                                    <TooltipCustom
                                                        content='Contacts in a follow-up status with a positive contact score.'
                                                        icon={<IoInformationCircleOutline className='c-gray' />}
                                                        key='curEng'
                                                        contentFont='graphik-reg-i'
                                                    />
                                                </div>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>
                            </div>
                        </>
                        :
                        ''
                }
                <Tabs
                    defaultActiveKey={selectedtab}
                    id="uncontrolled-tab-example"
                    className={`${Styles.crmTabsMain} rolePage_tabs`}
                    onSelect={(key) => onTabChange(key as ITabKeys)}
                >
                    <Tab eventKey="Deals" title="Deals">
                        <DealsTab />
                    </Tab>
                    <Tab eventKey="Contacts" title="Contacts">
                        <ContactsTab />
                    </Tab>
                    <Tab eventKey="Lists" title="Lists">
                        <ListTab />
                    </Tab>
                </Tabs>
            </div>
        </div>
    )
}

export default CRM