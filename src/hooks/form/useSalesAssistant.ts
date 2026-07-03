import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import {
    fetchAllSalesAssistantsAction,
    fetchSalesAssistantByIdAction,
    createSalesAssistantAction,
    updateSalesAssistantAction
} from '../../store/apps/SalesAssistant';
import { ICallDetail } from 'src/types/salesAssistant';
import { Pagination } from 'src/types/api';

export const useSalesAssistant = () => {
    const dispatch = useDispatch<AppDispatch>();
    const salesAssistantStore = useSelector((state: RootState) => state.salesAssistant);

    const getAllSalesAssistants = async (pagination: Pagination) => {
        dispatch(fetchAllSalesAssistantsAction(pagination));
    };

    const getSalesAssistantById = async (salesAssistantId: string) => {
        dispatch(fetchSalesAssistantByIdAction(salesAssistantId));
    };

    const createSalesAssistant = async (data: ICallDetail) => {
        dispatch(createSalesAssistantAction(data));
    };

    const updateSalesAssistant = async (salesAssistantId: string, data: ICallDetail) => {
        dispatch(updateSalesAssistantAction({ salesAssistantId, data }));
    };

    return {
        salesAssistantStore,
        getAllSalesAssistants,
        getSalesAssistantById,
        createSalesAssistant,
        updateSalesAssistant
    };
};
