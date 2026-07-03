import { lazy, useEffect, useState } from 'react'
import Button from 'src/components/common/Button'
const InputField = lazy(() => import("src/components/common/Form/InputField"));;
import Heading from 'src/components/common/Heading'
import { useEvent } from 'src/hooks/form/useEvent';
const delImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/deleteModalIcon.png'
import Skeleton from "react-loading-skeleton";
const WebinarEventImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/WebinarEvent.png'
const OneOnOneEventImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/OneOnOneEvent.png'
const GroupEventImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/GroupEvent.png'
import { EventTypesEnums } from 'src/schema/event';
import Styles from './styles.module.scss'




export type IEventTypeModalFor = 'create' | 'update' | 'delete'

interface IEventTypeModalBody {
    onHide: () => void
    modalFor: IEventTypeModalFor
    eventTypeId?: string
}

const EventTypeModalBody = ({ onHide, modalFor, eventTypeId }: IEventTypeModalBody) => {

    const {
        eventTypeForm: {
            control,
            handleSubmit,
            watch
        },
        addEventType,
        getEventTypeById,
        updateEventType,
        deleteEventType,
        store: { eventType, status }
    } = useEvent(eventTypeId)


    const [selectedEventType, setSelectedEventType] = useState(EventTypesEnums.WEBINAR)

    useEffect(() => {
        if (!eventTypeId) return
        getEventTypeById(eventTypeId)
    }, [eventTypeId])


    const departmentName = watch('title');
    const onSubmit = (data) => {
        let bodyData = {
            ...data,
            layoutType: selectedEventType
        }
        if (modalFor === 'create') {
            addEventType(bodyData).then(() => {
                onHide()
            })
        }
        if (modalFor === 'update') {
            updateEventType(eventTypeId, bodyData).then(() => {
                onHide()
            })
        }
        else return;
    }

    const onDelete = () => {
        if (!eventTypeId) return;
        deleteEventType(eventTypeId).then(() => {
            onHide()
        })
    }

    return (
        <div>
            {
                modalFor === 'delete' ?
                    <div className='text-center'>
                        <div>
                            <img fetchPriority="high" decoding="async"loading="lazy" src={delImg} alt="Delete Icon" className='img-fluid' />
                        </div>
                        <div className='my-3 mt-4'>
                            <Heading label='Are you Sure?' variant='heading2' />
                            <p className='my-2'>You are deleting the <b className='c-yellow'>{departmentName}</b> event type</p>
                            <p className='my-2 c-red'>This can't be undone</p>
                        </div>
                        <div className='mt-4'>
                            <Button type='button' color='primary' label='Cancel' onClick={onHide} />
                            <Button type='button' color='secondary' label='Delete' onClick={onDelete} disable={status === "pending"} />
                        </div>
                    </div>
                    :
                    <div>
                        <Heading label={`${modalFor === 'create' ? "Add" : 'Update'} Event Type`} />
                        <form onSubmit={handleSubmit(onSubmit)} className='mt-4'>
                            {
                                status === "pending" ?
                                    <>
                                        <Skeleton height={40} className='mt-4' />
                                        <Skeleton height={40} className='mt-4' />

                                        <div className='d-flex justify-content-end mt-4 gap-4'>
                                            <Skeleton height={40} width={100} />
                                            <Skeleton height={40} width={100} />
                                        </div>
                                    </>
                                    :
                                    <>
                                        <InputField control={control} name="title" label="Title" />
                                        <div className='my-4'>
                                            <p className='f16'>Layout</p>
                                            <ul className={`${Styles.layoutImgsList} mt-2 dflexCenter gap-2`}>
                                                <li>
                                                    <img
                                                        className={`${Styles.layoutImg} ${selectedEventType === EventTypesEnums.WEBINAR ? Styles.ActiveLayoutImg : ''}`}
                                                        src={WebinarEventImg} alt='layout'
                                                        onClick={() => setSelectedEventType(EventTypesEnums.WEBINAR)}
                                                    />
                                                </li>
                                                <li>
                                                    <img
                                                        className={`${Styles.layoutImg} ${selectedEventType === EventTypesEnums.ONEONONE ? Styles.ActiveLayoutImg : ''}`}
                                                        src={OneOnOneEventImg} alt='layout'
                                                        onClick={() => setSelectedEventType(EventTypesEnums.ONEONONE)} />
                                                </li>
                                                <li>
                                                    <img
                                                        className={`${Styles.layoutImg} ${selectedEventType === EventTypesEnums.GROUP ? Styles.ActiveLayoutImg : ''}`}
                                                        src={GroupEventImg} alt='layout'
                                                        onClick={() => setSelectedEventType(EventTypesEnums.GROUP)}
                                                    />
                                                </li>
                                            </ul>
                                        </div>
                                        <div className='text-right mt-4'>
                                            <Button type='button' color='primary' label='Cancel' onClick={onHide} />
                                            <Button type='submit' color='secondary' label='Submit' />
                                        </div>
                                    </>
                            }
                        </form>
                    </div>
            }
        </div>
    )
}

export default EventTypeModalBody