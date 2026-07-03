import { AnyColor } from "react-colorful/dist/types";

export interface ILiveStream {
    title: string,
    description: string,
    type: 'GOLIVE' | 'SCHEDULE',
    invite: { userId: any; role: any; }[],
    startDate?: string,
    endDate?: string
}
