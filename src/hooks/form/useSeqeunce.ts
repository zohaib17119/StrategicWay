import { useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useRobiAi } from "src/hooks/useRobiAi";
import {
    useGetAllSequenceQuery,
    useGetSequenceByIdQuery,
    useUpdateSequenceStatusMutation,
    useDeleteSequenceMutation,
    useCreateSequenceMutation,
} from "src/Services/RTK/SequenceService";

import type { SequenceQuery } from "src/Services/RTK/SequenceService";

const apiErrorMessage = (e: any) => e?.data?.message ?? e?.error ?? e?.data ?? "Request failed";

type UseSequenceArgs = {
    listParams?: SequenceQuery;
    detailId?: string;
};

export const useSeqeunce = ({ listParams, detailId }: UseSequenceArgs = {}) => {
    const navigate = useNavigate();
    const { SelectedPeoplesForSequence, setSelectedPeoplesForSequence } = useRobiAi();
    const shouldFetchList = !!listParams && !detailId;
    const shouldFetchDetail = !!detailId && !listParams;;
    const { data: listData, isLoading, isFetching, isError, error, refetch: refetchList, } = useGetAllSequenceQuery(listParams, { skip: !shouldFetchList, });
    const { data: detailData, isLoading: isDetailLoading, isFetching: isDetailFetching, isError: isDetailError, error: detailError, refetch: refetchDetail, } = useGetSequenceByIdQuery(detailId as string, { skip: !shouldFetchDetail, });


    const [createSequenceMutation, createState] = useCreateSequenceMutation();
    const [deleteSequenceMutation, deleteState] = useDeleteSequenceMutation();
    const [updateSequenceMutation, updateState] = useUpdateSequenceStatusMutation();

    const createSequence = useCallback(async (body: Record<string, any>, navigateUrl?: string) => {
        try {
            const res = await createSequenceMutation(body).unwrap();
            toast.success(res?.message ?? "Created successfully");
            if (navigateUrl) {
                setSelectedPeoplesForSequence([]);
                navigate(navigateUrl);
            }
            return res;
        } catch (e: any) {
            toast.error(apiErrorMessage(e));
            throw e;
        }
    }, [createSequenceMutation, navigate, setSelectedPeoplesForSequence]);

    const updateSequence = useCallback(async (body: any, id: string, navigateurl?: any) => {
        try {
            const res = await updateSequenceMutation({ id, body }).unwrap();
            toast.success(res?.message ?? "Updated successfully");
            if (navigateurl) {
                setSelectedPeoplesForSequence([])
                navigate(navigateurl)
            }
            return res;
        } catch (e: any) {
            toast.error(apiErrorMessage(e));
            throw e;
        }
    }, [updateSequenceMutation,]);

    const deleteSequence = useCallback(async (id: string) => {
        try {
            const res = await deleteSequenceMutation({ id }).unwrap();
            toast.success(res?.message ?? "Deleted successfully");
            return res;
        } catch (e: any) {
            toast.error(apiErrorMessage(e));
            throw e;
        }
    }, [deleteSequenceMutation,]);

    useEffect(() => {
        if (isError) toast.error(apiErrorMessage(error));
    }, [isError, error]);

    useEffect(() => {
        if (isDetailError) toast.error(apiErrorMessage(detailError));
    }, [isDetailError, detailError]);

    return {
        sequences: listData?.result ?? [],
        count: listData?.count ?? 0,
        isLoading,
        isFetching,
        sequence: detailData ?? null,
        isDetailLoading,
        isDetailFetching,
        createSequence,
        updateSequence,
        deleteSequence,
        isCreating: createState.isLoading,
        isUpdating: updateState.isLoading,
        isDeleting: deleteState.isLoading,
        refetchList,
        refetchDetail,
        navigate,
        SelectedPeoplesForSequence,
        setSelectedPeoplesForSequence,
    };
};
