import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
// ** Types import
import { RootState, AppDispatch } from 'src/store'

// ** Actions Imports
import {
  fetchOneAction, updateAction, postAction
} from 'src/store/apps/businessAnswers'




export const useBusinessAnswers = (id: string | null) => {
  // // ** Hook
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>()
  const store = useSelector((state: RootState) => state.businessAnswers)


  const getBusinessAnswers = async (id: string) => {
    dispatch(fetchOneAction(id))
      .then(({ payload }: any) => {
        if (payload.statusCode === "10000") {
        } else {
          console.log('============API_ERROR===============');
        }
      })
  }


  const postBusinessAnswers = async (data: any) => {
    dispatch(postAction({ data }))
      .then(({ payload }: any) => {
        if (payload.statusCode === "10000") {
          navigate('/brand-culture-strategy');
        } else {
          console.log('============API_ERROR===============');
        }
      })
  }

  const updateBusinessAnswers = async (id:string ,data: any) => {
    dispatch(updateAction({ id, data }))
      .then(({ payload }: any) => {
        if (payload.statusCode === "10000") {
        } else {
          console.log('============API_ERROR===============');
        }
      })
  }

  return {
    store,
    getBusinessAnswers,
    updateBusinessAnswers,
    postBusinessAnswers
  }
}
