
// ** Third Party Imports

import * as yup from 'yup'

const showErrors = (field: string, valueLen: number, min: number) => {
    if (valueLen === 0) {
        return `${field} field is required`
    } else if (valueLen > 0 && valueLen < min) {
        return `${field} must be at least ${min} characters`
    } else {
        return ''
    }
}
export enum LiveStreamType {
    GOLIVE = "GOLIVE",
    SCHEDULE = "SCHEDULE"
}

export const LiveStreamSchema = {
    create: yup.object().shape({
        title: yup.string().required(),
        description: yup.string().required(),
        type: yup.string().oneOf([LiveStreamType.GOLIVE, LiveStreamType.SCHEDULE]).default(LiveStreamType.GOLIVE),
        invite: yup.array().of(yup.string()),
        startDate: yup.date().when('type', {
            is: LiveStreamType.SCHEDULE,
            then: yup.date().required('Start date is required for upcoming events'),
            otherwise: yup.date().optional().default(new Date()),
        }),
        endDate: yup.date().when('status', {
            is: LiveStreamType.SCHEDULE,
            then: yup.date()
                .required('End date is required for upcoming events')
                .min(yup.ref('startDate'), 'End date must be greater than start date'),
            otherwise: yup.date().optional(),
        }),
    })
}
