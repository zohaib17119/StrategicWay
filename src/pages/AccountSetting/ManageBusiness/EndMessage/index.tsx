import { Col, Row } from 'react-bootstrap'
import Heading from 'src/components/common/Heading'
import globalStyles from 'src/global.module.scss'
import { domainConfig } from 'src/hooks/useDomainConfig'

const EndMessage = () => {
    return (
        <div>
            <Row className='mt-4 pt-3'>
                <Col md={2}></Col>
                <Col xxl={7} lg={8}>
                    <div className={`${globalStyles.cardboxshadowqa}`}>
                        <div className='p-y'>
                            <Heading label='Onboarding complete' />
                            <hr />
                            <p>You can edit this information at any time through {domainConfig?.brandName} Settings.</p>
                        </div>
                    </div>
                </Col>
            </Row>
        </div>
    )
}

export default EndMessage