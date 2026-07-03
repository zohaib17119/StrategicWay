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
import { useNavigate } from 'react-router-dom';
import Styles from './styles.module.scss';
import { useAuth } from 'src/hooks/useAuth';

const MeetingTab = () => {

  const { user } = useAuth();


    const {
        crmMeetForm: {
            control,
            handleSubmit,
            setValue
        },
        addCrmActivity,
        deleteCrmActivty,
        getCrmActivity,
        store: { contact, contactMeetings, status }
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
            contactId: contact._id,
            type: "MEETING",
            meta: {
                note: EventDescription,
                from: data?.from,
                to: data?.to,
                subject: data?.subject,
            }
        }

        await addCrmActivity(bodyData).then(({ payload }) => {
            if (payload?.status === 201) {
                setScheduleMeetingModal(false)
                getCrmActivity(contact._id)
                setEventDescription('')
                setValue('subject', '')
                setValue('from', '')
                setValue('to', '')
            }
        })
    }



    const onDelete = async (id: string) => {
        await deleteCrmActivty(id, 'MEETING').then(({ payload }) => {
            console.log("payload ", payload)
            if (payload?.status === 200 || payload?.status === 201) {
                getCrmActivity(contact._id)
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
                contactMeetings?.length ?
                    contactMeetings?.map((meeting: any) => {
                        return (
                            <div
                                className={`${globalStyles.cardboxshadowqa} cursor-pointer mt-4`}
                                key={meeting?._id}
                            >
                                <Row>
                                    <Col md={8} onClick={() => navigate(`/event/schedule-meeting/${meeting?._id}`)}>
                                        <div className='dflexCenter gap-3'>
                                            <div>
                                                <p className={`p-0 text-capitalize graphik-reg ${new Date(meeting?.fromTime) > new Date() ? 'c-primary' : 'c-red'} f16`}>
                                                    {
                                                        new Date(meeting?.fromTime) > new Date() ? "Upcoming" : "Archived"
                                                    }
                                                </p>
                                                <Heading label={`${meeting?.data?.eventName}`} customClasses="p-0 text-capitalize oneline-text mt-1" />
                                                <div
                                                    className='c-gray my-2 graphik-reg'
                                                    dangerouslySetInnerHTML={{ __html: meeting?.data?.eventDescription }}
                                                />
                                                <div className="dflexCenter">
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
                                        <div className={`d-flex flex-column text-right justify-content-between gap-4 `}>
                                            <Dropdown className={Styles.meetingListDropdown}>
                                                <Dropdown.Toggle variant="link" className="text-dark p-0">
                                                    <span className={`f22 cursor-pointer `}>...</span>
                                                </Dropdown.Toggle>
                                                <Dropdown.Menu align="end">
                                                    <Dropdown.Item onClick={() => onDelete(meeting?._id)} className={`${Styles.deleteBtn} c-red gap-2 graphik-reg f16`}>
                                                        <span>Delete Meeting</span>
                                                    </Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                            <div className="text-right c-gray">
                                                <p className='f12 graphik-reg'> {dateFormatQA(meeting?.fromTime)} </p>
                                                <p className='f12 graphik-reg'> {getTimeFromDate(meeting?.fromTime)} </p>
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
                                    <div className={`d-flex align-items-center  gap-3`}>
                                        <div>
                                            <InputField control={control} type="datetime-local" name="from" varaint='borderLess' />
                                        </div>
                                        <p>To</p>
                                        <div>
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

export default MeetingTab