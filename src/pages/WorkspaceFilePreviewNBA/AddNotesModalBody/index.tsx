import React from 'react'
import Heading from 'src/components/common/Heading'
import { useWorkspace } from 'src/hooks/form/useWorkspace';
import Styles from './styles.module.scss'
import TextArea from 'src/components/common/TextArea';
import { Col, Row } from 'react-bootstrap';
import Button from 'src/components/common/Button';
import { RootState, useAppSelector } from 'src/store';

const AddNotesModalBody = ({ onHide }) => {

    const workspace_file = useAppSelector((state : RootState) => state.Workspace.workspace_file);

    return (
        <div>
            <Heading label='Add Notes' className='text-center' customClasses='my-2' />
            <div className={`${Styles.modalPlayDivMain} my-4`}>
                <Row>
                    <Col md={6} className='my-2'>
                        <div className={Styles.activePlayMain}>
                            <p className='f14'>Play 1</p>
                            <img fetchPriority="high" decoding="async"src={workspace_file.url} className='img-fluid' alt='Active play' />
                            <TextArea placeholder='Add your note here...' />
                        </div>
                    </Col>
                    <Col md={6}>
                        <Row>
                            <Col md={6} className='my-2'>
                                <div className={Styles.normalPlayMain}>
                                    <p className='f12'>Play 1</p>
                                    <img fetchPriority="high" decoding="async"src={workspace_file.url} className='img-fluid' alt='Active play' />
                                </div>
                            </Col>
                            <Col md={6} className='my-2'>
                                <div className={Styles.normalPlayMain}>
                                    <p className='f12'>Play 1</p>
                                    <img fetchPriority="high" decoding="async"src={workspace_file.url} className='img-fluid' alt='Active play' />
                                </div>
                            </Col>
                            <Col md={6} className='my-2'>
                                <div className={Styles.normalPlayMain}>
                                    <p className='f12'>Play 1</p>
                                    <img fetchPriority="high" decoding="async"src={workspace_file.url} className='img-fluid' alt='Active play' />
                                </div>
                            </Col>
                        </Row>

                    </Col>
                </Row>
            </div>
            <Row className='mt-4'>
                <Col md={6}>
                    <Button label='Cancel' variant='outlined' color='grayBtn' size='large' onClick={onHide} />
                </Col>
                <Col md={6}>
                    <Button label='Save Notes' size='large' />
                </Col>
            </Row>
        </div>
    )
}

export default AddNotesModalBody