import { useNavigate } from "react-router-dom";
// ** Store Imports
import { useDispatch, useSelector } from "react-redux";

// ** Types import
import { RootState, AppDispatch } from "src/store";
// ** Actions Imports
import { updateScheduledCallAction, deleteScheduleCallAction } from "src/store/apps/salesAssistantCallSchedule";

export const useSalesAssistantCallSchedule = (data: string | null) => {
  const navigate = useNavigate();
  // ** Hook
  const store = useSelector(
    (state: RootState) => state.salesAssistantCallSchedule
  );

  const dispatch = useDispatch<AppDispatch>();

  //   update schedule call
  const updateScheduledCallForSalesPerson = async (
    data: any,
    isNavigateAllow?: boolean,
    showToast?: boolean,
    showLoader?: boolean
  ) => {
    dispatch(updateScheduledCallAction({ data, showToast, showLoader })).then(
      ({ payload }: any) => {
        try {
          if (payload?.statusCode == "10001") return;
          if (isNavigateAllow) navigate("/calendar");
        } catch (error) {
          console.log("============API_ERROR===============");
         
        }
      }
    );
  };
  //   delete schedule Interview
  const deleteScheduledCall = async (data: any) => {
    dispatch(deleteScheduleCallAction(data)).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        navigate("/calendar");
      } catch (error) {
        console.log("============API_ERROR===============");
      
      }
    });
  };
  return {
    store,
    dispatch,
    navigate,
    updateScheduledCallForSalesPerson,
    deleteScheduledCall,
  };
};
