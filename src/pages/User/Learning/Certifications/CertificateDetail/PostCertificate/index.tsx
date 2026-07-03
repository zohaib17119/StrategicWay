import { Row, Col } from 'react-bootstrap'
import Certificate from '../../Certificate'
import Styles from '../styles.module.scss'
import globalStyles from 'src/global.module.scss'
import { FaTimesCircle } from 'react-icons/fa';
import Button from "src/components/common/Button";
import Heading from 'src/components/common/Heading'
const userImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/pro2.png'

const PostCertificate = ({ certificate, setShow, ...props }) => {

    return (
        <div className={Styles.PostCertificateMain}>
            <Row className={`align-items-center ${Styles.postHeader}`}>
                <Col md={11}>
                    <Heading label='Share Post' customClasses='text-center' />
                </Col>
                <Col md={1}>
                    <div className={`${Styles.iconCross} text-right`}>
                        <FaTimesCircle className='f20' onClick={() => setShow(false)} />
                    </div>
                </Col>
            </Row>
            <div className='dflexCenter mt-3 gap-3'>
                <div className={`${globalStyles.roundImg} ${globalStyles.roundImg40}`}>
                    <img fetchPriority="high" decoding="async"loading="lazy" src={userImg} alt="user" />
                </div>
                <span> {certificate?.user?.firstName} {certificate?.user?.lastName} </span>
            </div>
            <textarea className={`my-3 ${Styles.textArea}`} name="post_inp" id="post_inp" placeholder='Say something about your achievement...' ></textarea>
            <Certificate data={certificate} />
            <div className={Styles.postFooter}>
                <Button label='Post' size='large' customClasses='mt-3' />
            </div>
        </div>
    )
}

export default PostCertificate
