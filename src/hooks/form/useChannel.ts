import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { addNewChannelAction, getAllChannelAction } from "src/store/apps/channel";


export const useChannel = () => {
    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.channel);


    const getChannels = async () => {
        return dispatch(getAllChannelAction({}));
    };

    const addNewChannel = async (data: any,) => {
        return await dispatch(addNewChannelAction(data))
    };



    return {
        store,
        getChannels,
        addNewChannel,
    };
};
