import { useEffect, useState } from "react";
import cookies from "src/utils/cookies";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store";

import {
  fetchAction,
  businessInformationAction,
  createUser,
  getUsers,
  resetPasswordByAdminAction,
  bulkPasswordResetAction,
  getScoreCardData,
  getAllMyFollowers,
  getUsersWithSurveyPermission,
} from "src/store/apps/auth";
import resetPassword from "src/schema/resetPassword";

export const useAuth = (data: string | null) => {
  const navigate = useNavigate();
  const [state, setState] = useState(false)
  const dispatch = useDispatch<AppDispatch>();

  const resetPasswordByAdminForm = useForm({
    mode: "onChange",
    resolver: yupResolver(resetPassword.updateByAdmin),
  });

  const bulkResetPasswordForm = useForm({
    mode: "onChange",
    resolver: yupResolver(resetPassword.updateByAdmin),
  });

  useEffect(() => {
    data && dispatch(fetchAction(data));
  }, [data]);

  const getFollewers = async () => {
    dispatch(getAllMyFollowers(null))
  }

  const userBusinessAdd = async (data: any) => {
    dispatch(businessInformationAction({ ...data })).then(
      ({ payload }: any) => {
        try {
          navigate("/");
        } catch (error) {
        }
      }
    );
  };

  const userScoreCard = async (query: string) => {
    dispatch(getScoreCardData(query))
  };

  const addUser = async (data: any) => {
    dispatch(createUser({ ...data })).then(({ payload }: any) => {
      try {
        cookies.remove("refreshToken");
        cookies.remove("accessToken");
        if (payload?.status === 200) {
          navigate("/setting/users");
        }
      } catch (error) {
        console.log("============API_ERROR===============");
      }
    });
  };

  const fetchAllUsers = async (pagination) => {
    dispatch(getUsers(pagination)).then(({ payload }: any) => {
      try {
      } catch (error) {
        console.log("============API_ERROR===============");
      }
    });
  };

  const resetPasswordByAdmin = async (id: string, data: any) => {
    dispatch(resetPasswordByAdminAction({ id, data })).then(({ payload }: any) => {
      try {
      } catch (error) {
        console.log("============API_ERROR===============");
      }
    });
  };

  const bulkPasswordReset = async (userIds: string[], password: string) => {
    return dispatch(bulkPasswordResetAction({ userIds, password }));
  };


  const getUsersWithHavingSurveyPermission = async (params: any) => {
    try {
      const { payload } = await dispatch(getUsersWithSurveyPermission({ params }));
      if (payload?.status !== 200) return [];
      return payload?.data?.result || [];
    } catch (error) {
      console.error('Error fetching users:', error);
      return [];
    }
  };


  return {
    userBusinessAdd,
    addUser,
    fetchAllUsers,
    userScoreCard,
    resetPasswordByAdminForm,
    resetPasswordByAdmin,
    bulkResetPasswordForm,
    bulkPasswordReset,
    getFollewers,
    setState,
    state,
    getUsersWithHavingSurveyPermission,
  };
};
