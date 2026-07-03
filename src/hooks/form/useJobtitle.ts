import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { addNewJobTitleAction, getAllJobTitleAction } from "src/store/apps/jobTitle";


export const useJobTitle = () => {
    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.JobTitle);


    const getJobTitles = async () => {
        return dispatch(getAllJobTitleAction({}));
    };

    const addNewJobTitle = async (data: any,) => {
        return await dispatch(addNewJobTitleAction(data))
    };



    return {
        store,
        getJobTitles,
        addNewJobTitle,
    };
};
