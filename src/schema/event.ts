import * as yup from 'yup'
export enum EventRole {
  host = "host",
  speaker = "speaker",
  listener = "listener",
}

export enum EventStatus {
  ARCHIVED = "ARCHIVED",
  ONGOING = "ONGOING",
  UPCOMING = "UPCOMING"
}

export const eventMetaStatusOptions = [
  {
    value: EventStatus.ARCHIVED,
    label: "Archive",
  },
  {
    value: EventStatus.UPCOMING,
    label: "Unarchive",
  }
]

export enum EventType {
  PUBLIC = "PUBLIC",
  PRIVATE = "PRIVATE"
}



export enum EventTypesEnums {
  GROUP = "GROUP",
  ONEONONE = "ONEONONE",
  WEBINAR = "WEBINAR"
}

export const eventSchema = {
  create: yup.object().shape({
    type: yup.string().required().default("EVENT"),
    title: yup.string()
      .required('Event Name is required')
      .min(3, 'Event Name must be at least 3 characters')
      .max(500, 'Event Name must be maximun of 500 characters'),
    meta: yup.object().shape({
      status: yup.string().oneOf([EventStatus.ARCHIVED, EventStatus.ONGOING, EventStatus.UPCOMING]).default(EventStatus.ONGOING),
      startDate: yup.date().min(new Date, 'Start date cannot be old date').when('status', {
        is: EventStatus.UPCOMING,
        then: yup.date().required('Start date is required for upcoming events'),
        otherwise: yup.date().optional(),
      }),
      endDate: yup.date().when('status', {
        is: EventStatus.UPCOMING,
        then: yup.date()
          .required('End date is required for upcoming events')
          .min(yup.ref('startDate'), 'End date must be greater than start date'),
        otherwise: yup.date().optional(),
      }),
      type: yup.string().oneOf([EventType.PRIVATE, EventType.PUBLIC]),
    }).required(),
  }),



  eventTypeForm: yup.object().shape({
    title: yup.string().required().min(3).max(500),
  }),
}
