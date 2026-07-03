// ** Third Party Imports
import * as yup from "yup";
import { passwordValidator } from "./global";

export default {
  add: yup.object().shape({
    currentPassword: yup.string().required('Current Password is a required field'),
    password: yup.string()
      .required('Password is a required field')
      .test('not-same-as-current', 'New Password must be different from Current Password', function (value) {
        const currentPassword = this.parent.currentPassword;
        return value !== currentPassword;
      })
      .concat(passwordValidator),
    confirmPassword: yup.string()
      .required('Confirm Password is a required field')
      .oneOf([yup.ref('password'), null], 'Password and Confirm Password must match')
  }),

  updateByAdmin: yup.object().shape({
    password: passwordValidator,
    confirmPassword: yup.string()
      .required('Confirm Password is a required field')
      .oneOf([yup.ref('password'), null], 'Password and Confirm Password must match')
  }),

  resetPasswordByOtp: yup.object().shape({
    password: passwordValidator,
    confirmPassword: yup.string()
      .required('Confirm Password is a required field')
      .oneOf([yup.ref('password'), null], 'Password and Confirm Password must match')
  }),
};
