// ** Third Party Imports
import * as yup from "yup";

export default {
  add: yup.object().shape({
    workspace: yup.string().required("Please select workspace"),
    folder: yup.string().required("Please select folder"),
    file: yup.mixed().required("Please upload file"),
  }),
};
