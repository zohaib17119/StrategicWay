import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import AuthServices from "src/Services/auth.service";
import GlobalService from "src/Services/global.service";
import { setSessionToken } from "src/Services/http.service";
import cookies from "src/utils/cookies";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";
import { auth, forgetPassword } from "src/schema";
import CryptoJS from "crypto-js";
import { FirebaseServiceInstance } from "src/Services/firebase.service";
import resetPassword from "src/schema/resetPassword";
import { difference } from "lodash";
import { executeRecaptcha } from "src/utils/recaptcha";

type LoginForm = {
  email: string;
  password: string;
  rememberMe?: boolean;
  recaptchaToken?: string | null;
};

const defaultProvider = {
  VerifyToken: null,
  handleLogin: null,
  handleRegisterUser: null,
  handleLogout: null,
  handleForgetPassword: null,
  handleResetOwnPassword: null,
  AuthenticatedUserOTP: null,
  ResendOTP: null,
  ResetPassword: null,
  VerifyOTPToken: null,
  UpdateMfa: null,
  fetchAssociationsByIdsIfMissing: null,
  form: null,
  forgetPasswordForm: null,
  resetPasswordForm: null,
  user: null,
  refreshToken: null,
  accessToken: null,
  permission: null,
  configurations: null,
  lateNodeBusinessToken: null,
  OTPDetails: null,
  ThemeSettings: null,
  loginStatus: null,
  logoutStatus: null,
  ForgetPasswordStatus: null,
  OTPStatus: null,
  UpdateMFAStatus: null,
  Loading: null,
  userProfiles: null,
};

const AuthContext = createContext(defaultProvider);

const defaultValues = {
  email: "",
  password: "",
};

const AuthProvider = ({ children }) => {
  const form = useForm({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(auth.login),
  });

  const forgetPasswordForm = useForm({
    defaultValues: {
      password: "",
    },
    mode: "onChange",
    resolver: yupResolver(forgetPassword.forgetPassword),
  });
  const resetPasswordForm = useForm({
    mode: "onChange",
    resolver: yupResolver(resetPassword.resetPasswordByOtp),
  });
  const [Loading, setLoading] = useState("idle");
  const [loginStatus, setLoginStatus] = useState("idle");
  const [logoutStatus, setLogoutStatus] = useState("idle");
  const [ForgetPasswordStatus, setForgetPasswordStatus] = useState("idle");
  const [OTPStatus, setOTPStatus] = useState("idle");
  const [user, setUser] = useState(null);
  const [refreshToken, setRefreshToken] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [permission, setPermission] = useState({});
  const [configurations, setConfigurations] = useState([]);
  const [lateNodeBusinessToken, setLateNodeBusinessToken] = useState(null);
  const [OTPDetails, setOTPDetails] = useState(null);
  const [ThemeSettings, setThemeSettings] = useState(null);
  const [UpdateMFAStatus, setUpdateMFAStatus] = useState("idle");
  const [userProfiles, setUserProfiles] = useState(null);
  const getAssociatedUsers = (response: any) => {
    const isSuccess =
      response?.data?.statusCode === "10000" ||
      response?.data?.status === 200 ||
      response?.status === 200;

    return isSuccess ? response?.data?.data?.associatedUserIds || [] : null;
  };
  const applyThemeAndConfigurations = (configurationsData: any[] = [], useWelcomeBanner = false) => {
    const themeSettings =
      configurationsData?.find((el) => el?.identifier === "business.theme.settings")?.meta || null;

    if (themeSettings) {
      Object.entries(themeSettings.colors).forEach(
        ([key, value]: [string, string]) => {
          document.documentElement.style.setProperty(`--${key}`, value);
        }
      );
      document.documentElement.style.setProperty(
        `--banner_image`,
        `url(${themeSettings?.ai_detail?.banner_image})`
      );

      if (useWelcomeBanner) {
        document.documentElement.style.setProperty(
          `--welcome-banner-image`,
          `url(${themeSettings?.ai_detail?.welcome_banner})`
        );
      }
    }

    setThemeSettings(themeSettings);
    setConfigurations(configurationsData || []);
  };
  const getRecaptchaToken = async (action: string) => {
    try {
      return await executeRecaptcha(action);
    } catch (err) {
      console.error("Failed to run reCAPTCHA", err);
      const msg =
        err instanceof Error && err.message.includes("site key")
          ? "reCAPTCHA is not configured. Please set VITE_RECAPTCHA_SITE_KEY."
          : "Couldn't verify reCAPTCHA. Please try again.";
      toast.error(msg);
      return null;
    }
  };
  const VerifyToken = async () => {
    setLoginStatus("pending");

    try {
      const [guestConfigResponse, verifyResponse] = await Promise.all([
        GlobalService.getAllConfigForGuest(),
        AuthServices.verify(),
      ]);

      applyThemeAndConfigurations(guestConfigResponse?.data?.data || []);

      if (verifyResponse?.data?.data?.user) {
        const basicUserData = verifyResponse?.data?.data?.user;

        const [userWithPermissions, UserAssociationResponse] = await Promise.all([
          AuthServices.userWithPermissions(),
          AuthServices.GetAllAssociateUsers(),
        ]);
        
        if (userWithPermissions?.status === 200) {
          const userData = userWithPermissions?.data?.data;

          setUser({
            ...userData,
            role_code: userData?.role?.code || userData?.roleId?.code,
          });

          applyThemeAndConfigurations(userData?.configurations || [], true);
          setLateNodeBusinessToken(
            userData?.lateNodeBusinessToken || null
          );
          buildPermissions(userData);
          setUserProfiles(getAssociatedUsers(UserAssociationResponse));
          
          setLoginStatus("success");
        } else {
          setUser({
            ...basicUserData,
            role_code: basicUserData?.role?.code || basicUserData?.roleId?.code,
          });
          setLoginStatus("success");
        }
      } else {
        setUser(null);
        setAccessToken(null);
        setRefreshToken(null);
        setConfigurations([]);
        setLateNodeBusinessToken(null);
        setPermission({});
        setUserProfiles(null);
        setLoginStatus("success");
      }
    } catch (error) {
      setUser(null);
      setAccessToken(null);
      setRefreshToken(null);
      setConfigurations([]);
      setLateNodeBusinessToken(null);
      setPermission({});
      setUserProfiles(null);
      setLoginStatus("success");
    }
  };

  const handleLogin = async (data: LoginForm) => {
    setLoginStatus("pending");
    try {
      if (data?.rememberMe) {
        const makeId = () =>
          crypto?.randomUUID
            ? crypto.randomUUID()
            : Math.random().toString(36).slice(2);

        let securityKey = localStorage.getItem("securityKey");
        if (!securityKey) {
          securityKey = makeId();
          localStorage.setItem("securityKey", securityKey);
          localStorage.removeItem("sessionStory");

          const toSave = JSON.stringify({
            email: data.email,
            password: data.password,
          });
          const encrypted = CryptoJS.AES.encrypt(
            toSave,
            securityKey
          ).toString();
          localStorage.setItem("sessionStory", encrypted);
        } else {
          const sessionStory = localStorage.getItem("sessionStory") || "";
          let prev: any = {};
          try {
            const decrypted = sessionStory
              ? CryptoJS.AES.decrypt(sessionStory, securityKey).toString(
                CryptoJS.enc.Utf8
              )
              : "{}";
            prev = JSON.parse(decrypted || "{}");
          } catch {
            prev = {};
          }
          if (
            prev?.email !== data?.email ||
            prev?.password !== data?.password
          ) {
            securityKey = makeId();
            localStorage.setItem("securityKey", securityKey);
            const updated = CryptoJS.AES.encrypt(
              JSON.stringify({ email: data.email, password: data.password }),
              securityKey
            ).toString();
            localStorage.setItem("sessionStory", updated);
          }
        }
      } else {
        localStorage.removeItem("securityKey");
        localStorage.removeItem("sessionStory");
      }
    } catch (e) {
      console.log("RememberMe error (non-blocking):", e);
    }

    // Use explicit action so backend expectedAction can match
    const recaptchaToken = await getRecaptchaToken("LOGIN");
    if (!recaptchaToken) {
      setLoginStatus("error");
      return;
    }

    const payload = { email: data.email, password: data.password, recaptchaToken };
    try {
      const response = await AuthServices.login(payload);
      if (response?.data?.statusCode === "10000") {
        const mappingId = response?.data?.data?.mappingId;
        // Save session to localStorage for Node API (cookie not readable on live)
        if (mappingId) setSessionToken(mappingId);
        const [userWithPermissions, userAssociation] = await Promise.all([
          AuthServices.userWithPermissions(),
          AuthServices.GetAllAssociateUsers(),
        ]);

        if (userWithPermissions?.status === 200) {
          const userData = userWithPermissions?.data?.data;

          setUser({
            mappingId,
            ...userData,
            role_code: userData?.role?.code || userData?.roleId?.code,
          });

          const themeSettings = userData?.configurations?.find((el) => el?.identifier === "business.theme.settings")?.meta || null;

          if (themeSettings) {
            Object.entries(themeSettings.colors).forEach(
              ([key, value]: [string, string]) => {
                document.documentElement.style.setProperty(`--${key}`, value);
              }
            );
            document.documentElement.style.setProperty(
              `--banner_image`,
              `url(${themeSettings?.ai_detail?.banner_image})`
            );
            document.documentElement.style.setProperty(
              `--welcome-banner-image`,
              `url(${themeSettings?.ai_detail?.welcome_banner})`
            );
          }

          setThemeSettings(themeSettings);
          setConfigurations(userData?.configurations || []);
          setLateNodeBusinessToken(userData?.lateNodeBusinessToken || null);
          buildPermissions(userData);
          setUserProfiles(getAssociatedUsers(userAssociation));

          toast.success(response?.data?.message || "Logged in successfully");
          form.reset();
          setLoginStatus("success");
          return response?.data;
        } else {
          toast.error(userWithPermissions?.data?.message || "Failed to fetch user permissions");
          setLoginStatus("error");
          return;
        }
      } else {
        setLoginStatus("error");
        toast.error(response?.data?.message || "Login failed");
        return;
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong!");
      setLoginStatus("error");
      return error?.response?.data;
    }
  };

  const handleRegisterUser = async (data) => {
    setLoginStatus("pending");

    try {
      const response = await AuthServices.signup(data);
      if (response?.data?.statusCode === "10000") {
        const userData = response?.data?.data?.user;
        const tokens = response?.data?.data?.tokens;
        if (tokens?.accessToken)
          cookies.set("accessToken", tokens.accessToken, { path: "/" });

        const themeSettings =
          userData?.configurations?.find(
            (el) => el?.identifier === "business.theme.settings"
          )?.meta || null;
        if (themeSettings) {
          Object.entries(themeSettings.colors).forEach(
            ([key, value]: [string, string]) => {
              console.log({ key, value });
              document.documentElement.style.setProperty(`--${key}`, value);
            }
          );
          document.documentElement.style.setProperty(
            `--banner_image`,
            `url(${themeSettings?.ai_detail?.banner_image})`
          );
        }
        const UserAssociationResponse =
          await AuthServices.GetAllAssociateUsers();
        setThemeSettings(themeSettings);
        setUser({
          ...userData,
          role_code: userData?.role?.code || userData?.roleId?.code,
        });
        setAccessToken(tokens?.accessToken ?? null);
        setRefreshToken(tokens?.refreshToken ?? null);
        setConfigurations(userData?.configurations || []);
        setLateNodeBusinessToken(
          response?.data?.data?.lateNodeBusinessToken || null
        );
        buildPermissions(userData);
        setUserProfiles(getAssociatedUsers(UserAssociationResponse));
        toast.success(response?.data?.message || "Logged in successfully");
        setLoginStatus("success");
        return response?.data;
      } else {
        setLoginStatus("error");
        toast.error(response?.data?.message || "Login failed");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong!");
      setLoginStatus("error");
      return error?.response?.data;
    }
  };

  const handleLogout = async () => {
    setLogoutStatus("pending");

    try {
      // Serverless API for logout start
      const body = {
        userId: user?._id,
        businessId: user?.businessId
      }
      await AuthServices.logoutServerless().catch(() => null);
      // Serverless API for logout end

      // const response = await AuthServices.logout().catch(() => null);
      await FirebaseServiceInstance.logoutFromFirebase().catch(() => { });

      // Clear all local state
      setUser(null);
      setAccessToken(null);
      setRefreshToken(null);
      setConfigurations([]);
      setLateNodeBusinessToken(null);
      setPermission({});
      setUserProfiles(null);
      setThemeSettings(null);
      setOTPDetails(null);

      // Clear localStorage items
      localStorage.removeItem("workspaceRoom");
      localStorage.removeItem("stretegic_first_login_shown");
      localStorage.removeItem("securityKey");
      localStorage.removeItem("sessionStory");

      // Clear cookies
      cookies.remove("accessToken", { path: "/" });
      cookies.remove("accessRoute", { path: "/" });

      const userDeviceIdentifier = cookies.get("userDeviceIdentifier");
      if (userDeviceIdentifier) {
        cookies.remove("userDeviceIdentifier", { path: "/" });
      }

      // if (response?.data?.message) {
      //   toast.success(response.data.message);
      // } else {
      //   toast.success("Signed out");
      // }

      setLogoutStatus("success");
      setLoginStatus("success"); // guest-ready after logout
    } catch (err: any) {
      // Handle errors - still clear state even if API call fails
      const isCanceled =
        err?.code === "ERR_CANCELED" || err?.name === "CanceledError";
      
      // Clear state regardless of error
      setUser(null);
      setAccessToken(null);
      setRefreshToken(null);
      setConfigurations([]);
      setLateNodeBusinessToken(null);
      setPermission({});
      setUserProfiles(null);
      setThemeSettings(null);
      setOTPDetails(null);
      localStorage.removeItem("workspaceRoom");
      localStorage.removeItem("stretegic_first_login_shown");
      localStorage.removeItem("securityKey");
      localStorage.removeItem("sessionStory");
      cookies.remove("accessToken", { path: "/" });
      cookies.remove("accessRoute", { path: "/" });

      if (!isCanceled) {
        const msg =
          err?.response?.data?.message ||
          err?.message ||
          "Something went wrong!";
        toast.error(msg);
      }

      setLogoutStatus("error");
      setLoginStatus("success");
      return err?.response?.data;
    }
  };

  const handleForgetPassword = async (data) => {
    setForgetPasswordStatus("pending");
    try {
      const recaptchaToken = await getRecaptchaToken("FORGOT_PASSWORD");
      if (!recaptchaToken) {
        setForgetPasswordStatus("error");
        return;
      }

      let response = await AuthServices.forgetPassword({
        ...data,
        recaptchaToken,
      });
      if (response?.data?.statusCode === "10000") {
        setOTPDetails(response?.data?.data);
        toast.success(response.data.message);
      }
      setForgetPasswordStatus("success");
      return response?.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong!");
      setForgetPasswordStatus("error");
      return error?.response?.data;
    }
  };

  const handleResetOwnPassword = async (data) => {
    setLoading("pending");
    try {
      let response = await AuthServices.resetPasswordInSetting(data);
      if (response?.data?.statusCode === "10000") {
        toast.success(response.data.message);
      }
      setLoading("success");
      return response?.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong!");
      setLoading("error");
      return error?.response?.data;
    }
  };


  const AuthenticatedUserOTP = async (data) => {
    setOTPStatus("pending");
    try {
      let response = await AuthServices.verifyOTP(data);
      if (response?.data?.statusCode === "10000") {
        if (data.otp_type === "LOGIN") {
          const userData = response?.data?.data?.user;
          const tokens = response?.data?.data?.tokens;
          if (tokens?.accessToken)
            cookies.set("accessToken", tokens.accessToken, { path: "/" });

          const themeSettings =
            userData?.configurations?.find(
              (el) => el?.identifier === "business.theme.settings"
            )?.meta || null;
          if (themeSettings) {
            Object.entries(themeSettings.colors).forEach(
              ([key, value]: [string, string]) => {
                console.log({ key, value });
                document.documentElement.style.setProperty(`--${key}`, value);
              }
            );
            document.documentElement.style.setProperty(
              `--banner_image`,
              `url(${themeSettings?.ai_detail?.banner_image})`
            );
          }
          toast.success(response.data.message);
          const UserAssociationResponse =
            await AuthServices.GetAllAssociateUsers();
          setOTPDetails(null);
          setThemeSettings(themeSettings);
          setUser({
            ...userData,
            role_code: userData?.role?.code || userData?.roleId?.code,
          });
          setAccessToken(tokens?.accessToken ?? null);
          setRefreshToken(tokens?.refreshToken ?? null);
          setConfigurations(userData?.configurations || []);
          setLateNodeBusinessToken(
            response?.data?.data?.lateNodeBusinessToken || null
          );
          buildPermissions(userData);
          setUserProfiles(getAssociatedUsers(UserAssociationResponse));
        } else if (data.otp_type === "FORGET_PASSWORD") {
          toast.success(response.data.message);
          setOTPDetails({ ...OTPDetails, token: response?.data?.data?.token });
        }
      }
      setOTPStatus("success");
      return response?.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong!");
      setOTPStatus("error");
      return error?.response?.data;
    }
  };
  const ResendOTP = async (data) => {
    try {
      let response = await AuthServices.resendOTP(data);
      if (response?.data?.statusCode === "10000") {
        setOTPDetails(response?.data?.data);
        toast.success(response.data.message);
      }
      setOTPStatus("success");
      return response?.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong!");
      return error?.response?.data;
    }
  };

  const ResetPassword = async (data) => {
    setOTPStatus("pending");
    try {
      let response = await AuthServices.resetPassword(data);
      if (response?.data?.statusCode === "10000") {
        setOTPDetails(null);
        toast.success(response.data.message);
      }
      setOTPStatus("success");
      return response?.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong!");
      setOTPStatus("error");
      return error?.response?.data;
    }
  };
  const VerifyOTPToken = async (data) => {
    try {
      let response = await AuthServices.verifyOTPToken(data);
      return response?.data;
    } catch (error) {
      setOTPDetails(null);
      return error?.response?.data;
    }
  };

  const UpdateMfa = async (data) => {
    setUpdateMFAStatus("pending");
    try {
      const response = await AuthServices.updateMFA(data);
      if (response?.data?.statusCode === "10000") {
        toast.success(response?.data?.message);
        VerifyToken();
      }
      setUpdateMFAStatus("success");
      return response?.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      setUpdateMFAStatus("error");
      return error?.response?.data;
    }
  };

  const buildPermissions = (userData: any) => {
    if (userData?.roleId?.features) {
      const obj: Record<string, boolean> = {};
      userData.roleId.features.forEach((item: any) => {
        obj[item.modifier] = true;
      });
      setPermission((prev) => ({ ...prev, ...obj }));
    } else {
      setPermission({});
    }
  };

  const fetchAssociationsByIdsIfMissing = async (userIds: string[]) => {
    try {
      const existingIds = (userProfiles || [])?.map((u) => u._id);
      const missing = difference((userIds || []).filter(Boolean), existingIds);
      if (!missing.length) return;
      await AuthServices.AddNewUsersAssociateUsers({ userIds: missing });
      const UserAssociationResponse = await AuthServices.GetAllAssociateUsers();
      setUserProfiles(getAssociatedUsers(UserAssociationResponse));
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      return error?.response?.data;
    }
  };

  useEffect(() => {
    VerifyToken();
  }, []);

  const values = {
    VerifyToken,
    handleLogin,
    handleRegisterUser,
    handleLogout,
    handleForgetPassword,
    handleResetOwnPassword,
    AuthenticatedUserOTP,
    ResendOTP,
    ResetPassword,
    VerifyOTPToken,
    UpdateMfa,
    fetchAssociationsByIdsIfMissing,
    form,
    forgetPasswordForm,
    resetPasswordForm,
    user,
    refreshToken,
    accessToken,
    permission,
    configurations,
    lateNodeBusinessToken,
    OTPDetails,
    ThemeSettings,
    loginStatus,
    logoutStatus,
    ForgetPasswordStatus,
    OTPStatus,
    UpdateMFAStatus,
    Loading,
    userProfiles,
  };

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};

export { AuthContext, AuthProvider };
