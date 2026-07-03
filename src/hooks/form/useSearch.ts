import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import {
    resetSearchResultAction, searchAction, searchDepartmentAction, 
    searchRoleAction, globalSearchAction
    // @ts-ignore
} from "src/store/apps/Search";


export const useSearch = () => {

    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.search);


    const searchInTypesense = async ({ endPoint, body }: { endPoint: string, body: any }) => {
        return dispatch(searchAction({ endPoint, body }));
    };

    const searchDepartments = async (body: { departmentName: string }) => {
        dispatch(searchDepartmentAction(body));
    };
    const searchRoles = async (body: { roleName: string }) => {
        dispatch(searchRoleAction(body));
    };

    const globalSearch = async (params: { search: string; type?: string; page?: number; perPage?: number; sortBy?: string; filterType?: string }) => {
        return dispatch(globalSearchAction(params));
    };

    const resetSearchResult = () => {
        dispatch(resetSearchResultAction('a'));
    };


    return {
        store,
        searchInTypesense,
        resetSearchResult,
        searchDepartments,
        searchRoles,
        globalSearch
    };
};
