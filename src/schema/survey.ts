
// ** Third Party Imports
import * as yup from 'yup'

export default {
    add: yup.object().shape({
        name: yup.string().required("Name field is required"),
        description: yup.string().required("Description field is required"),
        sendserveyto: yup.string().required("Send To Survey field is required"),
    })
}
