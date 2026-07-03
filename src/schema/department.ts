import * as yup from 'yup'

export default {
    add: yup.object().shape({
        title: yup.string().required('department name is required')
        .min(3, 'department name must be at least 3 characters')
        .max(100, 'department name must be at most 100 characters'),
    })
}
