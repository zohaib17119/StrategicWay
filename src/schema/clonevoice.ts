import * as yup from "yup";

export default {
    add: yup.object().shape({
        voice_name: yup.string().required('Voice name is required')
    })
}