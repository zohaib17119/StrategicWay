import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { fetchCategories, fetchUserCategories, saveCultureStrategyAction, saveUserCultureStrategyAction, clearRecommendationAffectingDirty } from "src/store/apps/categories";
import { cfyCategoriesAPI, cfyRecommendationsAPI } from "src/Services/RTK/cfyAPI";
import { patchCategoriesCacheAfterBulkSave } from "src/Services/RTK/patchCategoriesFromBulkSave";
import { toast } from "react-toastify";
import { uniqBy } from "lodash";


export const useBCS = () => {

    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.category);


    const getAdminCategories = async (body) => {
        return dispatch(fetchCategories(body));
    };

    const getUserCategories = async (body) => {
        return dispatch(fetchUserCategories(body));
    };

    const saveCultureStrategy = async (data: any, showToast = true) => {
        const cultureStrategy = uniqBy([...data?.cultureStrategy], "question");
        const uniqueData = { ...data, cultureStrategy: [...cultureStrategy] }
        if (store?.status == "pending") return
        const recommendationDirty = store.recommendationAffectingDirty;
        let { payload } = await dispatch(saveCultureStrategyAction(uniqueData));
        if (payload) {
            if (showToast) toast.success(payload.message);
            const entities = payload?.data?.entity;
            if (Array.isArray(entities) && entities.length > 0) {
                patchCategoriesCacheAfterBulkSave(dispatch, {
                    isAdmin: true,
                    facing: uniqueData?.facing,
                    entities,
                });
            } else {
                dispatch(cfyCategoriesAPI.util.invalidateTags(["Categories"]));
            }
            if (recommendationDirty) {
                dispatch(cfyRecommendationsAPI.util.invalidateTags(["Recommendations"]));
                dispatch(clearRecommendationAffectingDirty());
            }
        }
    };

    const saveUserCultureStrategy = async (data: any) => {
        const recommendationDirty = store.recommendationAffectingDirty;
        const result = await dispatch(saveUserCultureStrategyAction(data));
        if (result?.payload) {
            const entities = result.payload?.data?.entity;
            if (Array.isArray(entities) && entities.length > 0) {
                patchCategoriesCacheAfterBulkSave(dispatch, { isAdmin: false, entities });
            } else {
                dispatch(cfyCategoriesAPI.util.invalidateTags(["Categories"]));
            }
            if (recommendationDirty) {
                dispatch(cfyRecommendationsAPI.util.invalidateTags(["Recommendations"]));
                dispatch(clearRecommendationAffectingDirty());
            }
        }
        return result;
    };


    return {
        store,
        getAdminCategories,
        getUserCategories,
        saveCultureStrategy,
        saveUserCultureStrategy
    };
};
