// ** Third Party Imports
import * as yup from "yup";
enum EventType {
    PUBLIC = "PUBLIC",
    PRIVATE = "PRIVATE"
}
export default {
    scheduleEvent: yup.object().shape({
        eventName: yup.string()
            .required('Event name is required')
            .min(3, 'Event name must be at least 3 characters')
            .max(500, 'Event name must be maximun of 500 characters'),
        eventPrivacy: yup.string().oneOf([EventType.PRIVATE, EventType.PUBLIC], "Select event privacy"),
        eventInvitedPeoples: yup.array().required('Invited Peoples is required'),
        externalUserEmails: yup.array().of(yup.string().email("Enter Valid email")),
        fromTime: yup.date()
            .nullable()
            .transform((value, originalValue) => {
                if (typeof originalValue === "number") {
                    return new Date(originalValue);
                }
                return originalValue === "" ? null : value;
            })
            .typeError("Please select a valid start date and time")
            .required("Event start date and time is required")
            .min(new Date().setSeconds(0, 0), "Start date and time must be now or in the future"),
        toTime: yup.date()
            .nullable()
            .transform((value, originalValue) => originalValue === "" ? null : value)
            .typeError("Please select a valid end date and time")
            .required("Event end date and time is required")
            .min(yup.ref('fromTime'), "End date and time must be after the start date and time"),
        eventDescription: yup.string().required('Event description is required'),
    }),
    joinMeeting: yup.object().shape({
        password: yup.string().required('Password is required'),
    }),
};