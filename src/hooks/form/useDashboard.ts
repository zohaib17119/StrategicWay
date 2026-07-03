
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { getAlleNPSAction, getAllNPSAction, getAnalyzeResultsAction } from "src/store/apps/dashboard";
import { IDashboardAnalyzeDataPayload } from "src/types/dashboard";


export const useDashboard = () => {
    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.dashboard);

    const getAlleNPS = async (data?: any) => {
        dispatch(getAlleNPSAction(data));
    };
    const getAllNPS = async (data?: any) => {
        dispatch(getAllNPSAction(data));
    };

    const getAnalyzeResults = async ( data?: IDashboardAnalyzeDataPayload ) => {
       return dispatch(getAnalyzeResultsAction(data));;
    };


    return {
        store,
        getAlleNPS,
        getAllNPS,
        getAnalyzeResults,
    };
};
