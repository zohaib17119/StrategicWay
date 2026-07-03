import { Col, Row } from 'react-bootstrap'
import Search from 'src/components/common/Search'
import Styles from './styles.module.scss'
import Heading from 'src/components/common/Heading'
import { domainConfig } from 'src/hooks/useDomainConfig'

const UserLearningFooter = () => {
    return (
        <div className={`${Styles.learningFooter_main} ${Styles.banner_padding}`}>
            <Row className='align-items-center'>
                <Col md={7}>
                    <div className={Styles.content_box}>
                        <h1>Find the right topic for you</h1>
                        <div className={Styles.content}>
                            <p>{domainConfig.brandName} Offers thousands of topics that will surely catches your interest.
                                Take a look on popular topics that might help you start!
                            </p>
                        </div>
                        <Search
                            placeholder="Search"
                            icon={true}
                            variant="search1"                        />
                    </div>
                </Col>
                <Col md={5}>
                    <div className={Styles.rightBtns_main}>
                        <Heading label='Try these topics!' />
                        <div className={Styles.tags_btn_main}>
                            <button className={Styles.tags_btn}>Management</button>
                            <button className={Styles.tags_btn}>Diversity</button>
                            <button className={Styles.tags_btn}>Engagement</button>
                            <button className={Styles.tags_btn}>Leadership</button>
                            <button className={Styles.tags_btn}>Culture</button>
                            <button className={Styles.tags_btn}>Workplace</button>
                            <button className={Styles.tags_btn}>Equity</button>
                        </div>
                    </div>
                </Col>
            </Row>
        </div>
    )
}

export default UserLearningFooter