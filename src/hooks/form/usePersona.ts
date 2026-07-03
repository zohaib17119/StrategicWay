import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { addPersonaAction, deletePersonaAction, getPersonaDetailAction, updatePersonaAction } from "src/store/apps/persona";
import { useNavigate } from "react-router-dom";


export const usePersona = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.persona);

    const isSuccessStatus = (status?: number) => status >= 200 && status < 300;

    const getPersonaDetail = async (id) => {
        return dispatch(getPersonaDetailAction(id));
    };

    const savePersona = async (data: any, navigateurl?: any) => {
        return await dispatch(addPersonaAction(data)).then(async ({ payload }: any) => {
            if (isSuccessStatus(payload?.status)) {
                if (navigateurl) {
                    navigate(navigateurl)
                }
            } else {
                console.log("============API_ERROR===============");
            }
        });
    };
    const updatePersona = async (data: any, personaId: any, navigateurl?: any,) => {
        return await dispatch(updatePersonaAction({ data, personaId })).then(async ({ payload }: any) => {
            if (isSuccessStatus(payload?.status)) {
                if (navigateurl) {
                    navigate(navigateurl)
                }
            } else {
                console.log("============API_ERROR===============");
            }
        });
    };
    const deletePersona = async (data) => {
        return await dispatch(deletePersonaAction(data))
    }



    return {
        store,
        savePersona,
        deletePersona,
        getPersonaDetail,
        updatePersona
    };
};
