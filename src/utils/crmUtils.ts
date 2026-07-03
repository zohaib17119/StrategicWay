import { CrmLifeCycleStages } from "src/constants/crm"

const getCrmStageColor = (
    stage:
        CrmLifeCycleStages.Approach |
        CrmLifeCycleStages.Close |
        CrmLifeCycleStages.Discovery |
        CrmLifeCycleStages.Lost |
        CrmLifeCycleStages.Pending |
        CrmLifeCycleStages.ValueProposition
) => {
    if (stage === CrmLifeCycleStages.Approach) {
        return '#929292'
    }
    else if (stage === CrmLifeCycleStages.Discovery) {
        return '#233849'
    }
    else if (stage === CrmLifeCycleStages.ValueProposition) {
        return '#1E70A0'
    }
    else if (stage === CrmLifeCycleStages.Close) {
        return '#2394AE'
    }
    else if (stage === CrmLifeCycleStages.Pending) {
        return '#F5A41D'
    }
    else if (stage === CrmLifeCycleStages.Lost) {
        return '#BF161F'
    }
    else {
        return '#929292'
    }
}


const getUserSpecificPromptForCrmCall = (
    scriptTemplate: string,
    contactName: string,
    agentName: string,
    companyName: string
): string => {
    return scriptTemplate
        .replace('[Contact Name]', contactName)
        .replace('[Your Name]', agentName)
        .replace('[Company Name]', companyName)
}



const getUserSpecificFirstMessage = (
    scriptTemplate: string,
    contactName: string
): string => {
    return scriptTemplate
        .replace('{{name}}', contactName)
}


export {
    getCrmStageColor,
    getUserSpecificPromptForCrmCall,
    getUserSpecificFirstMessage
}