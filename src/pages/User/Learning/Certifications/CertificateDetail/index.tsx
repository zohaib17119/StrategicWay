import { useEffect, useState } from 'react'
import Certificate from '../Certificate'
import { useCertificates } from 'src/hooks/form/useCertificate'
import { Col, Row } from 'react-bootstrap';
import Button from 'src/components/common/Button'
import { AiOutlinePrinter, AiOutlineShareAlt } from 'react-icons/ai';
import Styles from './styles.module.scss'
import PostCertificate from './PostCertificate';
import { useParams } from 'react-router-dom';


const CertificateDetail = () => {
    const { id } = useParams();
    const [ShowShareModal, setShowShareModal] = useState(false)
    const { getOneCertificateOfUser, store: { certificate } } = useCertificates(null);
    useEffect(() => {
        if (!id) return;
        getOneCertificateOfUser(id)
    }, [id])

    return (
        <div>
            <Row>
                <Col md={3}>
                    <div className={Styles.leftBtnsMain}>
                        <Button label='Share Your Achievement' icon={<AiOutlineShareAlt />} size='large' customClasses='d-flex f16' onClick={() => setShowShareModal(true)} />
                        <Button label='Print Certification' icon={<AiOutlinePrinter />} size='large' customClasses='d-flex mt-3 f16' color='yellowBtn' />
                    </div>
                </Col>
                <Col md={8}>
                    <div className={Styles.certificateMain}>
                        <Certificate data={certificate} variant='large' />
                    </div>
                </Col>
            </Row>
            <PostCertificate certificate={certificate} setShow={setShowShareModal} />

        </div>
    )
}

export default CertificateDetail
