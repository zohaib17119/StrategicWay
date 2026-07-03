import { Col, Row } from 'react-bootstrap'
/* eslint-disable @typescript-eslint/no-explicit-any */
import Heading from 'src/components/common/Heading'
import Button from "src/components/common/Button";

import Styles from 'src/components/FinisherComponent/styles.module.scss'

const FinisherComponent = (props: { image?: string, heading?: string, description?: string, buttonText?: string, buttonAction?: any, button_icon?:any }) => {
    return (
        <div className={Styles.finishermain_div}>
            <Row className='mt-4 pt-4 justify-content-center'>
                <Col md={8} className='mt-4'>
                    <div className='text-center'>
                        {
                            props.image &&
                            <div className={Styles.finisher_image}>
                                <img loading="lazy" src={props.image} alt='Finisher_Image' className='img-fluid' />
                            </div>
                        }
                        {
                            props.heading &&
                            <Heading label={props.heading} customClasses='c-secondary p-0' variant='heading1' />
                        }
                        {
                            props.description &&
                            <Row>
                                <Col md={2}></Col>
                                <Col md={8}>
                                    <p className={Styles.descp_text}> {props.description} </p>
                                </Col>
                                <Col md={2}></Col>
                            </Row>
                        }
                        {
                            props.buttonText &&
                            <div className={Styles.button_main}>
                                <Button
                                    label={props.buttonText}
                                    onClick={props.buttonAction}
                                    icon={props.button_icon}
                                    customClasses=' d-flex flex-row-reverse gap-3'
                                    size='large'
                                    color='secondary'
                                />
                            </div>
                        }
                    </div>
                </Col>
            </Row>
        </div>
    )
}

export default FinisherComponent