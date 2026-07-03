/* eslint-disable @typescript-eslint/no-explicit-any */
// ** Redux Imports
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from 'react-toastify';

import Service from "src/Services/certificate.service";

// ** Types Imports
import { ICertificate, IQuiz } from "src/types/certificate";
import { Redux } from "src/store";

interface InitialState {
  certificates: ICertificate[] | [];
  certificate: ICertificate;
  certificate_quiz: IQuiz;
  fetched: object;
  total: number;
  params: object;
  selectedCourseId: string;
  status: "pending" | "error" | "success" | "idle";
}



// ADMIN SITE 
// ** Fetch
export const fetchAllAction = createAsyncThunk("certificates/fetchAll", async (id = null, { dispatch }: Redux) => {
  try {
    dispatch(slice.actions.handleStatus("pending"));
    const response = await Service.getAll();
    dispatch(slice.actions.handleStatus("success"));
    return response.data;
  } catch (error: any) {
    dispatch(slice.actions.handleStatus("error"));
  }
});



// ADMIN SITE 
// // ** Add
export const sendCertificateAction = createAsyncThunk(
  "certificates/send",
  async ({ id, data }: { id: string; data: ICertificate }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.sendCertificate(id, data);
      dispatch(fetchAllAction());
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);



// USER SITE 
export const userCertificatesFetchAllAction = createAsyncThunk(
  "user_certificates/fetchAll",
  async (id = null, { dispatch }: Redux) => {
    try {
      dispatch(slice.actions.handleStatus("pending"));
      const response = await Service.userCertificateGetAll();
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  });

export const userCertificatesFetchOneAction = createAsyncThunk(
  "user_certificates/fetchOne",
  async (id:string, { dispatch }: Redux) => {
    try {
      dispatch(slice.actions.handleStatus("pending"));
      const response = await Service.userCertificateGetById(id);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  });


export const quizFetchOneAction = createAsyncThunk('certificate_test/fetchOne', async (id: string) => {
  const response = await Service.getTestById(id)
  return response.data
})


export const addQuizAnsAction = createAsyncThunk(
  "certificate_quiz/add",
  async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.addQuizAnswer(data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);




export const slice = createSlice({
  name: "certificates",
  initialState: {
    certificates: [],
    certificate: {},
    certificate_quiz: {},
    fetched: {},
    total: 0,
    params: {},
    selectedCourseId: '',
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
  },
  extraReducers: (builder) => {
    // ADMIN SITE — backend: data.entities; serverless: data.items, data.count
    builder.addCase(fetchAllAction.fulfilled, (state, action) => {
      const data = action.payload?.data;
      const list = data?.entities ?? data?.items ?? [];
      state.certificates = Array.isArray(list) ? list : [];
      state.total = data?.count ?? state.certificates.length;
    });

    // USER SITE — backend: data.entities; serverless: data is array
    builder.addCase(userCertificatesFetchAllAction.fulfilled, (state, action) => {
      const data = action.payload?.data;
      const list = data?.entities ?? data?.items ?? (Array.isArray(data) ? data : []);
      state.certificates = Array.isArray(list) ? list : [];
      state.total = data?.count ?? state.certificates.length;
    });

    // backend: data.entities (single); serverless: data is object
    builder.addCase(userCertificatesFetchOneAction.fulfilled, (state, action) => {
      const data = action.payload?.data;
      state.certificate = data?.entities?.[0] ?? data ?? {};
    });

    // backend: data.entities (single); serverless: data is object
    builder.addCase(quizFetchOneAction.fulfilled, (state, action) => {
      const data = action.payload?.data;
      state.certificate_quiz = data?.entities?.[0] ?? data ?? {};
    });
  },
});


export default slice.reducer;
