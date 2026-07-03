import { IParticipants } from "src/types/task"

const filterAssignee = (participants: IParticipants[]) => {
    if (!participants?.length) return
    const assignee = participants ? participants.find(elem => elem.type === "Assignee") : null
    if (assignee) return assignee
}
const filterParticipants = (participants: IParticipants[]) => {
    if (!participants?.length) return
    const assignee = participants ? participants?.filter(elem => elem.type !== "Assignee") : null
    if (assignee) return assignee
}
export { filterAssignee, filterParticipants }