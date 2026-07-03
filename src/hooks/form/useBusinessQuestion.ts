import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
// ** Types import
import { RootState, AppDispatch } from 'src/store'

// ** Actions Imports
import {
  fetchOneAction
} from 'src/store/apps/businessQuestions'




export const useBusinessQuestions = (id: string | null) => {
  // // ** Hook
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>()
  const store = useSelector((state: RootState) => state.businessQuestions)

  const getBusinessQuestions = async (id: string | string[]) => {
    dispatch(fetchOneAction(id))
      .then(({ payload }: any) => {
        if (payload.statusCode === "10000") {
        } else {
          console.log('============API_ERROR===============');
        }
      })
  }



  return {
    store,
    getBusinessQuestions,
  }
}
