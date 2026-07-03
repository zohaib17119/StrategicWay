
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { getAllOrganizationnTaskAction } from "src/store/apps/engagement";


export const useEngagement = () => {
    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.engagement);

    const getAllOrganizationTask = async (data: any) => {
        return dispatch(getAllOrganizationnTaskAction(data));
    };

    return {
        store,
        getAllOrganizationTask,

    };
};
