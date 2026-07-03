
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



export default {
    add: yup.object().shape({
        moduleTitle: yup.string().required("Module Title is required"),
        courseDescription: yup.string().required("Course Description is required").min(5,"Course Description must be at least 5 characters"),
        systemPrompt: yup.string().required("Prompt is required"),
        knowledgeBase: yup.string(),
    })
}
