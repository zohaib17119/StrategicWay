import { getTodayDateWithOneHour } from "src/utils/date";

export const SequenceInitialTask = [
    {

        title: "Automatic Email",
        performanceGoal: { _id: null, value: null, label: null, title: null, description: null, },
        assignee: [],
        comments: [],
        description: "",
        dueDate: getTodayDateWithOneHour(),
        taskdueDate: getTodayDateWithOneHour(),
        participants: [],
        percentage: 0,
        workspace: [],
        isError: false,
        sequenceStepMeta: {
            callType: "",
            consultantName: "",
            consultantPhoneNumber: {
                id: "",
                number: "",
                orgId: "",
                provider: ""
            },
            consultantFirstMessage: "",
            consultantVoicemailMessage: "",
            systemPrompt: "",
            emailTemplate: "",
            subject: "",
            consultantVoice: {
                id: null,
                value: null,
                name: null
            },
            consultantLanguage: {
                id: null,
                value: null,
                name: null
            },
            site: {
                id: null,
                value: null,
                name: null
            }
        },
        SequenceStep: {
            id: 1,
            name: "Automatic Email",
            value: "AUTOMATIC_EMAIL",
            description: "Emails are sent automatically",
            icon: "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/small Email Icon.png"
        }
    },
    {
        title: "Phone Call",
        performanceGoal: { _id: null, value: null, label: null, title: null, description: null, },
        assignee: [],
        comments: [],
        description: "",
        dueDate: getTodayDateWithOneHour(),
        taskdueDate: getTodayDateWithOneHour(),
        participants: [],
        percentage: 0,
        workspace: [],
        isError: false,
        sequenceStepMeta: {
            callType: "",
            consultantName: "",
            consultantPhoneNumber: {
                id: "",
                number: "",
                orgId: "",
                provider: ""
            },
            consultantFirstMessage: "",
            consultantVoicemailMessage: "",
            systemPrompt: "",
            consultantVoice: {
                id: null,
                value: null,
                name: null
            },
            consultantLanguage: {
                id: null,
                value: null,
                name: null
            },
            site: {
                id: null,
                value: null,
                name: null
            }
        },
        SequenceStep: {
            id: 2,
            name: "Phone Call",
            value: "PHONE_CALL",
            description: "Task is created to call prospect.",
            icon: "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/small Phone Icon.png"
        },
    },
    {
        title: "LinkedIn - Send Connection Request",
        performanceGoal: { _id: null, value: null, label: null, title: null, description: null, },
        assignee: [],
        comments: [],
        description: "",
        dueDate: getTodayDateWithOneHour(),
        taskdueDate: getTodayDateWithOneHour(),
        participants: [],
        percentage: 0,
        workspace: [],
        isError: false,
        sequenceStepMeta: {
            callType: "",
            consultantName: "",
            consultantPhoneNumber: {
                id: "",
                number: "",
                orgId: "",
                provider: ""
            },
            consultantFirstMessage: "",
            consultantVoicemailMessage: "",
            systemPrompt: "",
            consultantVoice: {
                id: null,
                value: null,
                name: null
            },
            consultantLanguage: {
                id: null,
                value: null,
                name: null
            },
            site: {
                id: null,
                value: null,
                name: null
            }
        },
        SequenceStep: {
            id: 3,
            name: "LinkedIn - Send Connection Request",
            value: "LINKEDIN_CONNECTION_REQUEST",
            description: "Send personalized invitations to connect with contacts for a positive first impression.",
            icon: "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/small LinkedIn Icon.png"
        },
    },
]