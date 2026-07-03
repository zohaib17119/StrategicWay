import * as yup from 'yup'

export default {
    add: yup.object().shape({
        type: yup.string().required(),
        title: yup.string().required("Description is required").min(3,"Description should be at least 3 characters").max(500),
        meta: yup.object().shape({
            attachment:yup.string().url().optional()
        }).optional()
    }),
}
