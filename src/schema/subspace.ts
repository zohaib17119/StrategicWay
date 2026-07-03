// ** Third Party Imports
import * as yup from "yup";

export default {
  add: yup.object().shape({
    workspace: yup.string().required("Please select workspace"),
    subspaceName: yup
      .string()
      .required("Please enter subspace title")
      .min(3)
      .max(50),
    subspaceMembers: yup.string().required("Please select subspace members"),
  }),
  update: yup.object().shape({
    subspaceMembers: yup.string().required("Please select subspace members"),
  }),
};
