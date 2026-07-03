// ** Third Party Imports
import * as yup from "yup";

export default {
  forgetPassword: yup.object().shape({
    email: yup.string().email().required(),
  }),
};
