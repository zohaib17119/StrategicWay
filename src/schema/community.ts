import * as yup from 'yup'

export default {
    addResourceGroup: yup.object().shape({
        name: yup.string().required().min(3).max(100),
        description: yup.string().required().min(3).max(1000),
    }),
}
