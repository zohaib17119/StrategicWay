/* eslint-disable @typescript-eslint/no-explicit-any */
// ** Store Imports
import { useDispatch, useSelector } from "react-redux";

// ** Types import
import { RootState, AppDispatch } from "../../store";

// ** Actions Imports
import {
  fetchAllAction,
  sendCertificateAction,
  userCertificatesFetchAllAction,
  quizFetchOneAction,
  addQuizAnsAction,
  userCertificatesFetchOneAction,
} from "../../store/apps/certificate";

import { isSuccessResponse } from "src/constants/apiResponses";


export const useCertificates = (serviceId: string | null) => {
  // ** Hook
  const dispatch = useDispatch<AppDispatch>();
  const store = useSelector((state: RootState) => state.certificates);
  

  const getCertificates = async () => {
    dispatch(fetchAllAction());
  };

  // userCertificatesFetchAllAction
  const getCertificatesOfUser = async () => {
    dispatch(userCertificatesFetchAllAction());
  };

  const getOneCertificateOfUser = async (id: string) => {
    dispatch(userCertificatesFetchOneAction(id))
  };


  const sendCertificate = async (id: string, data: any) => {
    dispatch(sendCertificateAction({ id, data }))
  };



// userFetchQuizAction
const getCertificateQuiz = async (id:string) => {
  dispatch(quizFetchOneAction(id));
};

  const addQuizAns = async (data: any) => {
    dispatch(addQuizAnsAction({ ...data })).then(({ payload }: any) => {
      if (!isSuccessResponse(payload)) {
        console.log("============API_ERROR===============");
      }
    });
  };

  

  return {
    store,
    getCertificates,
    sendCertificate,
    getCertificatesOfUser,
    getCertificateQuiz,
    addQuizAns,
    getOneCertificateOfUser,
  };
};
