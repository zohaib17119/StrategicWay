import { ISequence } from "src/types/sequence";
import { cfySequenceAPI } from "./cfyAPI";

export type Sequence = ISequence
export type SequenceQuery = {
  status?: string;
};

export type SequenceResponse = {
  result: Sequence[];
  count: number;
};

export const SequenceService = cfySequenceAPI.injectEndpoints({
  endpoints: (builder) => ({

    getAllSequence: builder.query<SequenceResponse, SequenceQuery | void>({
      query: (params) => ({ url: "/sequence", method: "GET", params: params ?? {} }),
      transformResponse: (response: any) => {
        const data = response?.data ?? response;
        return {
          result: data?.result ?? [],
          count: data?.count ?? 0,
        };
      },
      providesTags: ["Sequence"],
    }),

    getSequenceById: builder.query<Sequence, string>({
      query: (id) => ({ url: `/sequence/${id}`, method: "GET" }),
      transformResponse: (response: any) => {
        const data = response?.data ?? response;
        return data ?? {}; 
      },
      providesTags: (result, _err, id) =>
        result ? [{ type: "Sequence", id }, "Sequence"] : ["Sequence"],
    }),

    createSequence: builder.mutation<{ result: Sequence; message?: string }, Partial<Sequence>>({
      query: (body) => ({ url: "/sequence", method: "POST", data: body }),
      transformResponse: (response: any) => {
        const data = response?.data ?? response;
        return { result: data?.result ?? data, message: data?.message };
      },
      invalidatesTags: ["Sequence"],
    }),

    updateSequenceStatus: builder.mutation<any, { id: string; body: Partial<Sequence> }>({
      query: ({ id, body }) => ({ url: `/sequence/${id}`, method: "PUT", data: body }),
      transformResponse: (response: any) => {
        const data = response?.data ?? response;
        return {
          result: data?.result ?? data,
          message: data?.message,
        };
      },
      invalidatesTags: (_res, _err, arg) => [{ type: "Sequence", id: arg.id }, "Sequence"],
    }),

    deleteSequence: builder.mutation<{ success: boolean; id: string } | any, { id: string }>({
      query: ({ id }) => ({ url: `/sequence/${id}`, method: "DELETE" }),
      invalidatesTags: ["Sequence"],
    } ),
  }),
  overrideExisting: false,
});

export const {
  useGetAllSequenceQuery,
  useDeleteSequenceMutation,
  useCreateSequenceMutation,
  useGetSequenceByIdQuery,
  useUpdateSequenceStatusMutation,
} = SequenceService;
