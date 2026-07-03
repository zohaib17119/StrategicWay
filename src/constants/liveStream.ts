import { LiveStreamType } from "src/schema/liveStream"


const liveStreamTypeObj = [
    {
        label: 'Go live now',
        value: LiveStreamType.GOLIVE
    },
    {
        label: 'Schedule',
        value: LiveStreamType.SCHEDULE
    }
]



export { liveStreamTypeObj }