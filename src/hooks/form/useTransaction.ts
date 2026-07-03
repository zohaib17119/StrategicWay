
// ** Third Party Imports
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";
// ** Store Imports
import { useDispatch, useSelector } from "react-redux";
// ** Types import
import { RootState, AppDispatch } from "../../store";
// ** Actions Imports
import {fetchAllAction} from "../../store/apps/transaction";
import { surveySchema } from "../../schema";

const defaultValues = {
    name: "",
};

export const useTransaction = () => {
    // ** Hook
    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.transaction);
    const form = useForm({
        defaultValues,
        mode: "onChange",
        resolver: yupResolver(surveySchema.add),
    });

    const getPoints = async () => {
        return await dispatch(fetchAllAction());
    };

    return {
        form,
        store,
        getPoints,
    };
};
