import { useSelector } from "react-redux";
import { RootState } from "src/store";


const handleFindConfiguration = (store: RootState, identifier: string) => {
    let authstore = store.auth
    let configuration = authstore.configurations.find((configuration) => configuration.identifier === identifier) || { meta: null, _id: null }
    return configuration
}


export const useConfiguration = (identifier: string) => {
    const configuration = useSelector((store: RootState) => handleFindConfiguration(store, identifier));
    return configuration;
};

