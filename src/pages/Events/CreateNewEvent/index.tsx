import { lazy, useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap';
const InputField = lazy(() => import("src/components/common/Form/InputField"));
import ControlledRadioGroup from 'src/components/common/Form/ControlledRadioGroup';
import Styles from './styles.module.scss'
import Button from 'src/components/common/Button'
import PageHeader from 'src/components/PageHeader';
import { headersAdmin } from 'src/config/navigation';
import { IoEarthOutline } from 'react-icons/io5';
import { HiOutlineLockClosed } from 'react-icons/hi';
import { useEvent } from 'src/hooks/form/useEvent';
import { IEvent, IEventTypeAPI, ISelectedInvitationUsers } from 'src/types/event';
import { eventMetaStatusOptions, EventRole, EventType, EventTypesEnums } from 'src/schema/event';
import { useAuth } from 'src/hooks/useAuth';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import "react-loading-skeleton/dist/skeleton.css";
import SelectCustom from 'src/components/common/Form/SelectCustom';
import { IUser } from 'src/types/auth';
import { Autocomplete, TextField } from '@mui/material';
import { useDispatch } from 'react-redux';
import { AppDispatch, RootState, useAppSelector } from 'src/store';
import { getUsers } from 'src/store/apps/auth';
import isEqual from 'lodash/isEqual';

const WebinarEventImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/WebinarEvent.png'
const OneOnOneEventImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/OneOnOneEvent.png'
const GroupEventImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/GroupEvent.png'
import moment from 'moment';
import QuillEditorComponent from 'src/components/QuillEditorComponent';

interface ICreateNewEvent {
    type?: "page" | "modal"
    onSuccess?: () => void;
    onCancel?: () => void;
}
const CreateNewEvent = ({ type = "page", onSuccess, onCancel }: ICreateNewEvent) => {
    const dispatch = useDispatch<AppDispatch>();
    const userList = useAppSelector((state: RootState) => state.auth.userList);
    const total = useAppSelector((state: RootState) => state.auth.total);

    const {
        eventForm: {
            control,
            handleSubmit,
            reset,
            setValue,
            watch
        },
        createEvent,
        updateEvent,
        getEventTypes,
        addEventType,
        getEventDetail,
        store: { eventTypes, event, status }
    } = useEvent(null)
    const { user: currentUser } = useAuth()

    const navigate = useNavigate();

    const [params] = useSearchParams();
    const id = params.get('id')

    const eventPrivacyType = watch('meta.type')

    const [selectedSpeakerUsers, setSelectedSpeakerUsers] = useState<IUser[]>([])
    const [selectedListenerUsers, setSelectedListenerUsers] = useState<IUser[]>([])
    const [selectedEventType, setSelectedEventType] = useState<IEventTypeAPI | null>(null)
    const [selectedEventLayout, setSelectedEventLayout] = useState(EventTypesEnums.GROUP)
    const [allUsers, setAllUsers] = useState<IUser[]>([]);
    const [currentPageForUserPaging, setCurrentPageForUserPaging] = useState(1);

    const [IsInpEventTypeVis, setIsInpEventTypeVis] = useState(false)
    const [EventDescription, setEventDescription] = useState('')

    const resetCreateEventForm = () => {
        reset();
        setSelectedSpeakerUsers([]);
        setSelectedListenerUsers([]);
        setSelectedEventType(null);
        setSelectedEventLayout(EventTypesEnums.GROUP);
        setIsInpEventTypeVis(false);
        setEventDescription('');
    };

    const handleCancel = () => {
        resetCreateEventForm();
        if (type === "modal") {
            onCancel?.();
            return;
        }
        navigate('/events');
    };

    const isSuccessfulResponse = (payload: unknown) => {
        const response = payload as { statusCode?: string; status?: number } | undefined;
        if (!response) return false;
        if (response.statusCode === "10000") return true;
        return typeof response.status === "number" && response.status >= 200 && response.status < 300;
    };



    const eventPrivacy = [
        {
            label: 'Open',
            value: EventType.PUBLIC,
            icon: <IoEarthOutline />
        },
        {
            label: 'Closed',
            value: EventType.PRIVATE,
            icon: <HiOutlineLockClosed />
        }
    ]


    const onSubmit = async (data: IEvent) => {
        data.meta.invite = []
        data.meta.attachment = []
        data.description = EventDescription

        const selectedSpeakerUserIds = selectedSpeakerUsers.map((user) => user?._id).filter(Boolean)
        const selectedListenerUserIds = selectedListenerUsers.map((user) => user?._id).filter(Boolean)
        const duplicatedInvites = selectedSpeakerUserIds.filter((id) => selectedListenerUserIds.includes(id))

        if (duplicatedInvites.length) {
            return toast.error("A user cannot be both Speaker and Listener")
        }

        if (data?.meta?.type === "PRIVATE" && !selectedSpeakerUsers.length && !selectedListenerUsers.length) {
            return toast.error("Select people to invite")
        }
        if (!selectedEventType?._id) {
            return toast.error("Select Event Type")
        }
        data.meta.host = {
            userId: currentUser?._id,
            role: EventRole.host
        }
        if (selectedEventType?._id) {
            data.meta.eventTypeId = selectedEventType?._id
        }
        if (selectedSpeakerUsers.length || selectedListenerUsers.length) {
            const selectedSpeakers: ISelectedInvitationUsers[] = selectedSpeakerUsers.map((user) => ({ userId: user._id, role: EventRole.speaker }))
            const selectedListeners: ISelectedInvitationUsers[] = selectedListenerUsers.map((user) => ({ userId: user._id, role: EventRole.listener }))
            data.meta.invite = [...selectedSpeakers, ...selectedListeners]
        }
        if (id) {
            await updateEvent(id, data).then((res) => {
                if (isSuccessfulResponse(res?.payload)) {
                    if (type === "modal") {
                        resetCreateEventForm();
                        onSuccess?.();
                    } else {
                        navigate('/events');
                    }
                }
            })
            return
        }
        else {
            await createEvent(data).then((res) => {
                if (isSuccessfulResponse(res?.payload)) {
                    if (type === "modal") {
                        resetCreateEventForm();
                        onSuccess?.();
                    } else {
                        navigate('/events');
                    }
                }
            })
        }
    }

    useEffect(() => {
        getEventTypes();
    }, [])

    const getMoreUsers = () => {
        dispatch(getUsers({ page: currentPageForUserPaging, limit: 10 }));
    };

    useEffect(() => {
        dispatch(getUsers({ page: 1, limit: 10 }));
    }, [dispatch]);

    useEffect(() => {
        setCurrentPageForUserPaging((prev) => prev + 1);
        if (allUsers?.length > 0 && !isEqual(allUsers, userList)) {
            setAllUsers((previousUsers) => [...previousUsers, ...(userList || [])]);
        } else {
            setAllUsers(userList || []);
        }
    }, [userList]);



    const onSaveOption = (option: string) => {
        if (!option.length) return
        const bodyData = {
            title: option,
            layoutType: selectedEventLayout
        }
        addEventType(bodyData)
    };



    useEffect(() => {
        if (!id) return
        getEventDetail(id)
    }, [id])


    useEffect(() => {
        if (!id || !event.title) return
        setValue('title', event?.title)
        setValue('meta.status', event?.meta?.status)
        setValue('meta.startDate', moment(event?.meta?.startDate).format("YYYY-MM-DDTHH:mm"))
        setValue('meta.endDate', moment(event?.meta?.endDate).format("YYYY-MM-DDTHH:mm"))
        setValue('meta.type', event?.meta?.type)
        setEventDescription(event?.description)
        if (event?.eventType) {
            setSelectedEventType(event?.eventType)
        }
        if (event?.eventType?._id) {
            setSelectedEventType(event?.eventType)
            setSelectedEventLayout(event?.eventType?.layoutType)
        }

        const allInvitedUsers: IUser[] = Array.isArray(event?.users) ? event.users : []
        const inviteMap = Array.isArray(event?.meta?.invite) ? event.meta.invite : []

        const speakerIds = new Set(
            inviteMap
                .filter((invite) => invite?.role === EventRole.speaker)
                .map((invite) => invite?.userId)
                .filter((userId): userId is string => Boolean(userId))
        )
        const listenerIds = new Set(
            inviteMap
                .filter((invite) => invite?.role === EventRole.listener)
                .map((invite) => invite?.userId)
                .filter((userId): userId is string => Boolean(userId))
        )

        const speakerUsers = allInvitedUsers.filter((user) => speakerIds.has(user?._id))
        const listenerUsers = allInvitedUsers.filter((user) => listenerIds.has(user?._id))

        setSelectedSpeakerUsers(speakerUsers)
        setSelectedListenerUsers(listenerUsers)
    }, [event, id, setValue])


    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>

                <Row className="d-flex align-items-center mb-4">
                    <Col md={12}>
                        <PageHeader headers={headersAdmin} label={id ? 'Edit Event' : 'New Event'} />
                    </Col>
                </Row >
                <Row>
                    <Col md={type === "page" ? 7 : 12}>
                        <InputField control={control} name="title" label="Event Name" placeholder='Enter name' varaint='borderBottom' />
                        {
                            <div className='my-3'>
                                <label htmlFor="">Event Type</label>
                                <SelectCustom
                                    value={selectedEventType}
                                    options={eventTypes}
                                    onChange={(eventType) => setSelectedEventType(eventType as IEventTypeAPI)}
                                    variant='squared'
                                    customClass='addJobSelectField'
                                    addable={true}
                                    saveOption={(eventTypeTitle) => onSaveOption(eventTypeTitle)}
                                    setIsAddableInpVisible={(e) => setIsInpEventTypeVis(e)}
                                />
                            </div>
                        }
                        {
                            IsInpEventTypeVis ?
                                <div className='my-4'>
                                    <p className='f16'>Layout</p>
                                    <ul className={`${Styles.layoutImgsList} mt-2 dflexCenter gap-2`}>
                                        <li>
                                            <img
                                                className={`${Styles.layoutImg} ${selectedEventLayout === EventTypesEnums.GROUP ? Styles.ActiveLayoutImg : ''}`}
                                                src={GroupEventImg} alt='layout'
                                                onClick={() => setSelectedEventLayout(EventTypesEnums.GROUP)}
                                            />
                                        </li>
                                        <li>
                                            <img
                                                className={`${Styles.layoutImg} ${selectedEventLayout === EventTypesEnums.WEBINAR ? Styles.ActiveLayoutImg : ''}`}
                                                src={WebinarEventImg} alt='layout'
                                                onClick={() => setSelectedEventLayout(EventTypesEnums.WEBINAR)}
                                            />
                                        </li>
                                        <li>
                                            <img
                                                className={`${Styles.layoutImg} ${selectedEventLayout === EventTypesEnums.ONEONONE ? Styles.ActiveLayoutImg : ''}`}
                                                src={OneOnOneEventImg} alt='layout'
                                                onClick={() => setSelectedEventLayout(EventTypesEnums.ONEONONE)} />
                                        </li>

                                    </ul>
                                </div>
                                :
                                ''
                        }
                        <div className='my-3'>
                            <ControlledRadioGroup
                                control={control}
                                name="meta.type"
                                label="Select Your Privacy"
                                options={eventPrivacy}
                                varient='showIconAndLabelOnly'
                            />
                            {
                                eventPrivacyType === "PRIVATE" ?
                                    <p className='graphik-reg f12'>Only invited people will see this Event on their calendar and will be able to join.  </p>
                                    :
                                    <p className='graphik-reg f12'>Anyone in the organization will see this Event on their calendar and will be able to join.  </p>
                            }
                        </div>
                        <div className='my-3'>
                            <p>Invite Speakers</p>
                            <Autocomplete
                                disablePortal
                                id="combo-box-invite-speakers"
                                multiple={true}
                                options={allUsers ?? []}
                                value={selectedSpeakerUsers}
                                onChange={(_event, values) => setSelectedSpeakerUsers(values)}
                                getOptionLabel={(option) =>
                                    `${option?.firstName ?? ""} ${option?.lastName ?? ""}`.trim()
                                }
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        variant="standard"
                                        placeholder="Search Names..."
                                    />
                                )}
                                renderOption={(props, option) => (
                                    <li {...props} key={option?._id}>
                                        {`${option?.firstName ?? ""} ${option?.lastName ?? ""}`.trim()}
                                    </li>
                                )}
                                disableListWrap
                                ListboxProps={{
                                    onScroll: (event) => {
                                        const listboxNode = event.currentTarget;
                                        if (
                                            listboxNode.scrollTop + listboxNode.clientHeight === listboxNode.scrollHeight &&
                                            total !== allUsers?.length - 1
                                        ) {
                                            getMoreUsers();
                                        }
                                    },
                                }}
                            />
                        </div>
                        <div className='my-3'>
                            <p>Invite Listeners</p>
                            <Autocomplete
                                disablePortal
                                id="combo-box-invite-listeners"
                                multiple={true}
                                options={allUsers ?? []}
                                value={selectedListenerUsers}
                                onChange={(_event, values) => setSelectedListenerUsers(values)}
                                getOptionLabel={(option) =>
                                    `${option?.firstName ?? ""} ${option?.lastName ?? ""}`.trim()
                                }
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        variant="standard"
                                        placeholder="Search Names..."
                                    />
                                )}
                                renderOption={(props, option) => (
                                    <li {...props} key={option?._id}>
                                        {`${option?.firstName ?? ""} ${option?.lastName ?? ""}`.trim()}
                                    </li>
                                )}
                                disableListWrap
                                ListboxProps={{
                                    onScroll: (event) => {
                                        const listboxNode = event.currentTarget;
                                        if (
                                            listboxNode.scrollTop + listboxNode.clientHeight === listboxNode.scrollHeight &&
                                            total !== allUsers?.length - 1
                                        ) {
                                            getMoreUsers();
                                        }
                                    },
                                }}
                            />
                        </div>
                        <p className='mt-3'>Event Date and Time</p>
                        <div className={`${Styles.eventDate_and_time} dflexCenter`}>
                            <div className={Styles.eventDate}>
                                <InputField control={control} type="datetime-local" name="meta.startDate" varaint='borderLess' />
                            </div>
                            <p>To</p>
                            <div className={Styles.eventDate}>
                                <InputField control={control} type="datetime-local" name="meta.endDate" varaint='borderLess' />
                            </div>
                        </div>
                        <div className='my-3'>
                            <p>Event Description</p>
                            <QuillEditorComponent
                                value={EventDescription}
                                setValue={setEventDescription}
                                placeholder="Event Description"
                                customClass='mt-1'
                            />
                        </div>
                        {
                            id ?
                                <ControlledRadioGroup
                                    control={control}
                                    name="meta.status"
                                    label="Status"
                                    options={eventMetaStatusOptions}
                                />
                                :
                                ''
                        }
                        <div className='mt-4 text-right'>
                            <Button type='button' label='cancel' variant='transparent' color='gray' onClick={handleCancel} />
                            <Button
                                label={id ? "Update" : "Schedule"}
                                type='submit' variant='primary'
                                isLoading={status === "pending" ? true : false}
                            />
                        </div>
                    </Col>
                </Row>
            </form>
        </>
    )
}

export default CreateNewEvent;
