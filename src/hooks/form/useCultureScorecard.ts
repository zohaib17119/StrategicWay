import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { fetchAllScorecardKpis } from "src/store/apps/cultureScorecard";
import { useNavigate } from "react-router-dom";
export const useCultureScorecard = () => {
    
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.cultureScorecard);

    const getAllScorecardKpis = async (data) => {
        dispatch(fetchAllScorecardKpis(data));
    };

  
    return {
        navigate,
        store,
        getAllScorecardKpis,
      
    };
}
