import {useMemo } from "react";

// ** Third Party Imports
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";
import { useNavigate } from "react-router-dom";

// ** Store Imports
import { useDispatch, useSelector } from "react-redux";

// ** Types import
import { RootState, AppDispatch } from "../../store";

// ** Actions Imports
import {
  addProfileAction,
  addProfileBYAdminAction,
  backupUsersByAdminAction,
  deleteUsersByAdminAction,
  editUsersInBulkAction,
  fetchBusinessByHash,
  fetchOneAction,
  fetchProfileByHashAction,
  profileAction,
  sendEmailInvitationtoUsersAction,
  setPasswordAction,
  updateProfileAction,
  updateProfilePicAction,
  updateUserByAdminAction,
} from "../../store/apps/profile";
import { profileSchema } from "../../schema";
import {
  IPatchHashUserPasswordForm,
  IUpdateBulkUsers,
  IUpdateProfilePic,
} from "src/types/profile";
import { dateInputFormat } from "src/utils/date";
import { useAuth } from "../useAuth";

type IPage = "editProfile" | "editEmployee" | "twoFactorAuthentication" | "others";

export const useProfile = (
  serviceId: string | null,
  page: IPage = "others"
) => {
  // ** Hook
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const store = useSelector((state: RootState) => state.profile);
  const { user, VerifyToken } = useAuth();


  const addForm = useForm({
    mode: "onChange",
    resolver: yupResolver(profileSchema.add),
  });

  const form = useForm({
    mode: "onChange",
    resolver: yupResolver(profileSchema.update),
  });

  const accAddByInvLink_form = useForm({
    mode: "onChange",
    resolver: yupResolver(profileSchema.addByInvLink),
  });

  const userPassSetupform = useForm({
    mode: "onChange",
    resolver: yupResolver(profileSchema.userPassform),
  });

  /// Form fro EditEmployee Page by Admin
  const editEmployee_form = useForm({
    mode: "onChange",
    resolver: yupResolver(profileSchema.editEmployee),
  });

  useMemo(() => {
    if (page === "editProfile" && user._id) {
      form.setValue("firstName", user?.firstName);
      form.setValue("lastName", user?.lastName);
      form.setValue("email", user?.email);
      form.setValue("dateOfBirth", dateInputFormat(user?.dateOfBirth));
      form.setValue("phoneNumber", user?.phoneNumber);
      form.setValue("position", user?.position);
      form.setValue("website", user?.website);
      form.setValue("gender", user?.gender);
      form.setValue("socialLinks.facebook", user?.socialLinks?.facebook);
      form.setValue("socialLinks.instagram", user?.socialLinks?.instagram);
      form.setValue("socialLinks.linkedin", user?.socialLinks?.linkedin);
      form.setValue("socialLinks.twitter", user?.socialLinks?.twitter);
    }

    // Populate user data on edit employee page by admin
    else if (page === "editEmployee" && store?.profile?._id) {
      editEmployee_form.setValue("position", store?.profile?.position);
      editEmployee_form.setValue("email", store?.profile?.email);
      editEmployee_form.setValue("employeeId", store?.profile?.employeeId);
      editEmployee_form.setValue("phoneNumber", store?.profile?.phoneNumber);
      editEmployee_form.setValue("tenure", store?.profile?.tenure);
      editEmployee_form.setValue("salary", store?.profile?.salary);
      editEmployee_form.setValue("satisfactionLevel", store?.profile?.satisfactionLevel);
      editEmployee_form.setValue("performanceLevel", store?.profile?.performanceLevel);
      editEmployee_form.setValue("enpsRating", store?.profile?.enpsRating);
      editEmployee_form.setValue("hireDate", dateInputFormat(store?.profile?.hireDate));
      editEmployee_form.setValue("supervisor", store?.profile?.supervisor);

    } else {
      return;
    }
  }, [store, serviceId, page]);

  // Populate Fields at Account Setup Page
  useMemo(() => {
    if (store.profileByHash) {
      accAddByInvLink_form.setValue("email", store?.profileByHash?.email);
      accAddByInvLink_form.setValue(
        "firstName",
        store?.profileByHash?.firstName
      );
      accAddByInvLink_form.setValue("lastName", store?.profileByHash?.lastName);
    }
  }, [store, serviceId]);

  const addProfile = async (data: any) => {
    dispatch(addProfileAction({ ...data })).then(({ payload }: any) => {
      try {
        if (payload?.status === 200) {
          accAddByInvLink_form.reset();
          navigate("/auth/login");
        }
      } catch (error) {
        console.log("============profile API_ERROR===============");
      }
    });
  };

  const addProfileByAdmin = async (data: any) => {
    dispatch(addProfileBYAdminAction({ ...data })).then(({ payload }: any) => {
      try {
        if (payload?.status === 201) {
          navigate("/setting/manage-users");
        }
      } catch (error) {
        console.log("============profile API_ERROR===============");
      }
    });
  };

  const updateProfile = async (data: any) => {
    return dispatch(updateProfileAction({ ...data })).then(({ payload }: any) => {
      try {
        VerifyToken()
      } catch (error) {
        console.log("============profile API_ERROR===============");
      }
    });
  };

  const updateUserByAdmin = async (id: string, data: any) => {
    dispatch(updateUserByAdminAction({ id, data })).then(({ payload }: any) => {
      try {
        if (payload?.status === 200) {
          dispatch(fetchOneAction(id));
        }
      } catch (error) {
        console.log("============profile API_ERROR===============");
      }
    });
  };

  const userProfile = async (data: any) => {
    dispatch(profileAction({ ...data })).then(({ payload }: any) => {
      try {
        navigate("/community");
      } catch (error) {
        console.log("============profile API_ERROR===============");

      }
    });
  };

  const getUserById = async (userId: string, retrieveData: boolean = false) => {
    if (retrieveData) {
      const { payload } = await dispatch(fetchOneAction(userId));
      return payload?.data;
    } else {
      dispatch(fetchOneAction(userId));
    }
  };

  const getBusinessByHash = async (hash: string) => {
    dispatch(fetchBusinessByHash(hash)).then(({ payload }: any) => {
      if (payload?.status === 200) {
      } else {
        console.log("============API_ERROR===============");
        navigate("/auth/login");
      }
    });
  };

  const getUserByInvitationHash = async (hash: string) => {
    dispatch(fetchProfileByHashAction(hash)).then(({ payload }: any) => {
      if (payload?.status === 200) {
      } else {
        console.log("============API_ERROR===============");
        navigate("/auth/login");
      }
    });
  };
  const setPasswordforHashUser = async (
    id: string,
    body: IPatchHashUserPasswordForm
  ) => {
    dispatch(setPasswordAction({ id, body })).then(({ payload }: any) => {
      try {
        navigate("/auth/login");
      } catch (error) {
        console.log("============profile API_ERROR===============");
      }
    });
  };

  const deleteUsersByAdmin = async (usersIds: string[]) => {
    return dispatch(deleteUsersByAdminAction(usersIds))
  };

  const updateProfilePic = async (data: IUpdateProfilePic) => {
    dispatch(updateProfilePicAction({ ...data })).then(({ payload }: any) => {
      try {
        VerifyToken()
      } catch (error) {
        console.log("============profile API_ERROR===============");

      }
    });
  };

  const backupUsersByAdmin = async (usersIds: string[]) => {
    return dispatch(backupUsersByAdminAction(usersIds))
  };


  const sendEmailInvitationtoUsers = async (usersIds: string[]) => {
    return dispatch(sendEmailInvitationtoUsersAction(usersIds))
  };


  const editUsersInBulk = async (data: IUpdateBulkUsers) => {
    return dispatch(editUsersInBulkAction(data))
  };

  return {
    form,
    accAddByInvLink_form,
    userPassSetupform,
    addForm,
    store,
    addProfile,
    userProfile,
    getUserById,
    getBusinessByHash,
    getUserByInvitationHash,
    setPasswordforHashUser,
    updateProfile,
    addProfileByAdmin,
    deleteUsersByAdmin,
    editEmployee_form,
    updateUserByAdmin,
    updateProfilePic,
    backupUsersByAdmin,
    sendEmailInvitationtoUsers,
    editUsersInBulk
  };
};
