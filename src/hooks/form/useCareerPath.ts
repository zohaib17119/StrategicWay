
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { getAllCareerPathAiRecommendationAction, getAllChangeCareerPathAiRecommendationAction, getAllCareerPathAiTaskAction, addCareerJobLevelsAction, getAllCareerPathLevelsAction, updateCareerPathAction } from "src/store/apps/careerPath";


export const useCareerPath = () => {
    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.CareerPath);

    const getAllCareerPathAiRecommendation = async (data: any) => {
        return dispatch(getAllCareerPathAiRecommendationAction(data));
    };
    const getAllChangeCareerPathAiRecommendation = async (data: any) => {
        dispatch(getAllChangeCareerPathAiRecommendationAction(data));
    };

    const getAllCareerPathLevels = async () => {
        dispatch(getAllCareerPathLevelsAction({}));
    };

    const addCareerJobLevels = async (data: any) => {
        return dispatch(addCareerJobLevelsAction(data));
    };

    const getAllCareerPathAiTask = async (data: any) => {
        return dispatch(getAllCareerPathAiTaskAction(data));
    };

    const updateCareerPath = async (data: any, id: string,) => {
        return dispatch(updateCareerPathAction({ data, id }));
    };

    return {
        store,
        getAllCareerPathAiRecommendation,
        getAllChangeCareerPathAiRecommendation,
        addCareerJobLevels,
        getAllCareerPathAiTask,
        getAllCareerPathLevels,
        updateCareerPath
    };
};
