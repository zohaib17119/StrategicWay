import { EventStatus, EventType } from "src/schema/event"


const eventStatusOptions = [
    {
        label: 'Go live now',
        value: EventStatus.ONGOING
    },
    {
        label: 'Schedule',
        value: EventStatus.UPCOMING
    }
]


const eventPrivacy = [
    {
        label: 'Open',
        value: EventType.PUBLIC
    },
    {
        label: 'Closed',
        value: EventType.PRIVATE
    }
]





export { eventStatusOptions, eventPrivacy }