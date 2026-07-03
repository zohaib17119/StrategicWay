import * as yup from 'yup'

export default {
    login: yup.object().shape({
        email: yup.string().email('Enter valid email').required('Email is required'),
        password: yup.string().required('Password is required'),
    })
}
