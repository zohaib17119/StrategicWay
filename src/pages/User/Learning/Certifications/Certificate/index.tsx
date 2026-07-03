import Styles from './styles.module.scss'
import { Col, Row, Button, Popover, OverlayTrigger } from 'react-bootstrap'
import { BsInfoCircle } from 'react-icons/bs';
import { domainConfig } from 'src/hooks/useDomainConfig';
const stretegicLogo = domainConfig.logos.favicon
const stretegicAcademyLogo = domainConfig.logos.favicon
const certficateShapeLeft = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Certificate-shape-left.png'
const certficateShapeRight = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Certificate-shape-right.png'
import { useNavigate } from 'react-router-dom';


const Certificate = ({ data, onClick, variant = 'small' }: { data?: any, onClick?: () => void, variant?: string }) => {
    const navigate = useNavigate();
    return (
        <>
            {
                data?.user ?
                    <div
                        className={` 
                ${variant === 'large' ? Styles.large_certificateMain : ''} ${Styles.certificateMain} 
                ${data?.certificateQuizAnswer?.length && data?.certificateQuizAnswer !== false && data?.certificateQuizAnswer[0]?.status !== "PASS" ? Styles.disableCertificate : ''}`}
                    >
                        <img fetchPriority="high" decoding="async"loading="lazy" src={certficateShapeLeft} alt="certificate" className={Styles.shapeLeft} />
                        {
                            data?.certificateQuizAnswer?.length && data?.certificateQuizAnswer !== false && data?.certificateQuizAnswer[0]?.status !== "PASS" ?
                                <div className={Styles.infoIcon}>
                                    <OverlayTrigger trigger="click" placement="right"
                                        overlay={
                                            <Popover id="popover-basic">
                                                <Popover.Body className='p-2'>
                                                    <p className='f14 graphik-semibold'>
                                                        You have to take quiz for this certificate !
                                                    </p>
                                                    <button className={Styles.takeQuizBtn} onClick={() => navigate(`/quiz?quiz_id=${data?.certificate?._id}&cert_id=${data._id}`)} >Take Quiz</button>
                                                </Popover.Body>
                                            </Popover>
                                        }
                                    >
                                        <Button variant="outlined" className='m-0 p-0'> <BsInfoCircle className='f30' /> </Button>
                                    </OverlayTrigger>
                                </div>
                                : ''
                        }
                        <div className={Styles.certificateInnerCon} onClick={onClick}>
                            <div className={Styles.topLogo}>
                                <img fetchPriority="high" decoding="async"loading="lazy" src={stretegicLogo} />
                            </div>
                            <div className={Styles.certificateText}>
                                <h2> CERTIFICATE </h2>
                                <h3>OF COMPLETION</h3>
                            </div>
                            <p className={Styles.introText}>This is to proudly certify that</p>
                            <h2 className={Styles.userName}> {data?.user?.firstName} {data?.user?.lastName} </h2>
                            <p className={Styles.description}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Architecto, nesciunt,
                                accusantium tempora iste hic nemo neque unde blanditiis at quos sit voluptatem amet
                                repellendus iure eaque vitae voluptate odio odit?</p>
                            <div className={`${Styles.certificateFooter}`}>
                                <Row className='align-items-center'>
                                    <Col md={4}>
                                        <img fetchPriority="high" decoding="async"loading="lazy" src={stretegicAcademyLogo} alt={`${domainConfig.brandName} Academy`} />
                                    </Col>
                                    <Col md={8}>
                                        <div className={`${Styles.footerSigns} dflexCenter`}>
                                            <div>
                                                <p className='text-center'>John Smith</p>
                                                <p className='text-center'>Chairman</p>
                                            </div>
                                            <div>
                                                <p className='text-center'>Abraham Lincon</p>
                                                <p className='text-center'>Director</p>
                                            </div>
                                        </div>
                                    </Col>
                                </Row>
                            </div>
                        </div>
                        <img fetchPriority="high" decoding="async"loading="lazy" src={certficateShapeRight} alt="certificate" className={Styles.shapeRight} />
                    </div>
                    : ''
            }
        </>
    )
}

export default Certificate
