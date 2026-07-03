import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { addNewIndustriesAction, fetchAllForGuestAction, getAllIndustriesFetchAction, getAllIndustriesPubliclyAction } from "src/store/apps/industry";


export const useIndustry = () => {
    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.industry);


    const getIndustries = async () => {
        return dispatch(getAllIndustriesFetchAction({}));
    };

    const addNewIndustry = async (data: any,) => {
        return await dispatch(addNewIndustriesAction(data))
    };


    const getIndustryForGuest = async () => {
        dispatch(fetchAllForGuestAction());
      }
      const getAllIndustriesPublicly = async () => {
        dispatch(getAllIndustriesPubliclyAction());
      }
    return {
        store,
        getIndustries,
        addNewIndustry,
        getIndustryForGuest,
        getAllIndustriesPublicly
    };
};
