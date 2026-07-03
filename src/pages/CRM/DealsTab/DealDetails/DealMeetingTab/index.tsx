import { useState } from 'react'
import { Col, Dropdown, Row } from 'react-bootstrap'
import { IoAdd } from 'react-icons/io5'
import InputField from 'src/components/common/Form/InputField';
import Heading from 'src/components/common/Heading';
import RenderAvatar from 'src/components/common/RenderAvatar';
import CommonModal from 'src/components/Modals/CommonModal';
import QuillEditorComponent from 'src/components/QuillEditorComponent';
import { useCrm } from 'src/hooks/form/useCrm';
import { useEventSchedule } from 'src/hooks/form/useEventSchedule';
import Button from 'src/components/common/Button'
import { ICrmActivityForm } from 'src/types/crm';
import globalStyles from 'src/global.module.scss'
import { dateFormatQA, getTimeFromDate } from 'src/utils/date';
import { MdDelete } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from 'src/store';
import { useAuth } from 'src/hooks/useAuth';

const DealMeetingTab = () => {

  const { permission, user } = useAuth();


    const {
        crmMeetForm: {
            control,
            handleSubmit,
            setValue
        },
        addCrmDealActivity,
        deleteCrmDealActivity,
        getCrmDealActivity,
        store: { crmDeal, dealMeetings, status }
    } = useCrm(null);

    const { createInstantMeeting } = useEventSchedule(null);

    const [ScheduleMeetingModal, setScheduleMeetingModal] = useState(false);
    const [EventDescription, setEventDescription] = useState('')
    const navigate = useNavigate();

    const createAnInstantMeetingForCurrentUser = async () => {
        const currentDate = new Date()?.getTime();
        const payload = {
            "businessId": user?.businessId || user?.business?._id,
            "fromTime": new Date(
                currentDate + 5 * 60 * 60 * 1000
            )?.toISOString(),
            "toTime": new Date(
                currentDate + (5 * 60 * 60 * 1000) + (24 * 60 * 60 * 1000)
            )?.toISOString(),
            "name": `${user?.firstName} ${user?.lastName}`,
            "email": user?.email
        };
        await createInstantMeeting(payload);
    }



    const onSubmit = async (data: any) => {
        const bodyData: ICrmActivityForm = {
            dealId: crmDeal._id,
            type: "MEETING",
            meta: {
                note: 'NotesDesp',
                from: data?.from,
                to: data?.to,
                subject: data?.subject,
            }
        }

        await addCrmDealActivity(bodyData).then(({ payload }) => {
            if (payload?.statusCode === "10000") {
                setScheduleMeetingModal(false)
                getCrmDealActivity(crmDeal._id)
                setEventDescription('')
                setValue('subject', '')
                setValue('from', '')
                setValue('to', '')
            }
        })
    }



    const onDelete = async (id: string) => {
        await deleteCrmDealActivity(id).then(({ payload }) => {
            if (payload?.statusCode === "10000") {
                getCrmDealActivity(crmDeal._id)
            }
        })
    }



    const onCancel = () => {
        setEventDescription('')
        setValue('subject', '')
        setValue('from', '')
        setValue('to', '')
        setScheduleMeetingModal(false)
    }


    return (
        <div>
            <div className='dflexCenter justify-content-between'>
                <p className='f20 graphik-medium mt-4 py-4'>Meetings</p>
                <div className="d-flex justify-content-end meetingDropDown">
                    <Dropdown placement="left">
                        <Dropdown.Toggle as={Button} id="dropdown-custom-components" variant="outlined" icon={<IoAdd />} color="hoverYellowBorder" label="Create" type="button" />
                        <Dropdown.Menu>
                            <Dropdown.Item onClick={() => setScheduleMeetingModal(true)}>Schedule Meeting</Dropdown.Item>
                            <Dropdown.Item onClick={() => createAnInstantMeetingForCurrentUser()}>Start Instant Meeting</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
            </div>
            {
                dealMeetings?.length ?
                    dealMeetings?.map((meeting: any) => {
                        return (
                            <div
                                className={`${globalStyles.cardboxshadowqa} mt-4`}
                                key={meeting?._id}
                                onClick={() => navigate(`/event/schedule-meeting/${meeting?._id}`)}
                            >
                                <Row>
                                    <Col md={8}>
                                        <div className='dflexCenter gap-3'>
                                            <RenderAvatar
                                                size="large"
                                                name={meeting?.data?.eventName} varaint="square"
                                            />
                                            <div>
                                                <Heading label={`${meeting?.data?.eventName}`} customClasses="p-0 text-capitalize oneline-text" />
                                                <div className="dflexCenter my-2">
                                                    <RenderAvatar
                                                        key={user._id}
                                                        size="x-small"
                                                        image={user?.profilePicUrl} name={`${user?.firstName} ${user?.lastName}`} varaint="round"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </Col>
                                    <Col md={4}>
                                        <div className='d-flex flex-column text-right justify-content-between gap-4'>
                                            <span className='f22 cursor-pointer' onClick={() => onDelete(meeting?._id)}> <MdDelete /> </span>
                                            <div className="text-right c-gray">
                                                <p className='f12'> {dateFormatQA(meeting?.fromTime)} </p>
                                                <p className='f12'> {getTimeFromDate(meeting?.fromTime)} </p>
                                            </div>
                                        </div>
                                    </Col>
                                </Row>
                            </div>
                        )
                    })
                    :
                    <p className='graphik-reg text-center'>No Meetings available</p>
            }


            <CommonModal
                show={ScheduleMeetingModal}
                setShow={(e) => setScheduleMeetingModal(e)}
                Component={
                    <>
                        <form onSubmit={handleSubmit(onSubmit)}>

                            <p className='f30'>Schedule Meeting</p>
                            <Row className='mt-3'>
                                <Col md={12}>
                                    <InputField control={control} name="subject" label="Title" placeholder='Enter name...' varaint='borderBottom' />
                                    <p className='mt-3'>Date and Time</p>
                                    <div className={`dflexCenter gap-3`}>
                                        <div className={'Styles.eventDate'}>
                                            <InputField control={control} type="datetime-local" name="from" varaint='borderLess' />
                                        </div>
                                        <p>To</p>
                                        <div className={'Styles.eventDate'}>
                                            <InputField control={control} type="datetime-local" name="to" varaint='borderLess' />
                                        </div>
                                    </div>
                                    <div className='my-3'>
                                        <p>Description</p>
                                        <QuillEditorComponent
                                            value={EventDescription}
                                            setValue={setEventDescription}
                                            placeholder="Enter description..."
                                            customClass='mt-1'
                                        />
                                    </div>
                                    <div className='mt-4 text-right'>
                                        <Button
                                            type='button'
                                            label='Cancel'
                                            variant='transparent'
                                            color='gray'
                                            disable={status === "pending"}
                                            onClick={onCancel}
                                        />
                                        <Button
                                            label='Schedule'
                                            type='submit' variant='primary'
                                            isLoading={status === "pending"}
                                            disable={status === "pending"}
                                        />
                                    </div>
                                </Col>
                            </Row>
                        </form>
                    </>
                }
                size="w-600"
            />
        </div>
    )
}

export default DealMeetingTab