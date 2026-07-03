import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";
// ** Store Imports
import { useDispatch, useSelector } from "react-redux";

// ** Types import
import { RootState, AppDispatch } from "../../store";

import { campaignSchema } from "src/schema";

// ** Actions Imports
import {
  getAllGraphInfo,
  getUserAllTransactionPoints,
  campaignTransactionPoints,
  getUserAllCampaigns,
  getUserCampaignsByStatus,
  getUserCampaignDetail,
  postACampaignAction,
  updateACampaignAction,
  changeCampaignStatusAction,
  deleteUserCampaign,
  getAllWorkspaceCampaigns,
  getUserCampaignGoals,
} from "src/store/apps/campaign";
import { Pagination } from "src/types/api";

const campaignAddDefaultValues = {
  plan: {
    campaignName: "",
    campaignGoal: "",
    workspace: "",
    audienceTargeting: {
      interestSegmentIds: [],
      demoSegmentIds: [],
    },
    budget: 0,
    schedule: {
      startDate: "",
      endDate: "",
    },
  },
  position: {
    designCampaign: {
      info: {
        jobTitle: "",
        jobDescription: "",
        jobLocation: "",
        employmentType: "",
        jobFunction: [],
        jobLevel: "",
        companyIndustry: [],
        addRequiredSkills: [],
      },
      call: {
        consultantName: "",
        phoneNumber: "",
        voice: {},
        language: "",
        type: "",
        recipientList: "",
      },
      native: {
        adTitle: "",
        adDescription: "",
        url: "",
        country: "",
        zipCodes: [],
        budget: "",
        filePath: "",
        bidType: "",
        bidAmount: "",
      },
      display: {
        adTitle: "",
        adDescription: "",
        url: "",
        country: "",
        zipCodes: [],
        budget: "",
        filePath: "",
        bidType: "",
        bidAmount: "",
      },
      video: {
        videoTitle: "",
        videoDescription: "",
        url: "",
        country: "",
        zipCodes: [],
        budget: "",
        filePath: "",
        bidType: "",
        bidAmount: "",
      },
      audio: {
        adTitle: "",
        adDescription: "",
        url: "",
        country: "",
        zipCodes: [],
        budget: "",
        filePath: "",
        bidType: "",
        bidAmount: "",
      },
      dooh: {
        adTitle: "",
        adDescription: "",
        url: "",
        country: "",
        zipCodes: [],
        budget: "",
        filePath: "",
        bidType: "",
        bidAmount: "",
        subType: ""

      },
      ctv: {
        adTitle: "",
        adDescription: "",
        url: "",
        country: "",
        zipCodes: [],
        budget: "",
        filePath: "",
        bidType: "",
        bidAmount: "",
        subType: ""

      },
    },
  },
};

export const useCampaign = (data: string | null) => {
  const navigate = useNavigate();
  // ** Hook
  const dispatch = useDispatch<AppDispatch>();
  const store = useSelector((state: RootState) => state.campaign);

  const campaignAdd = useForm({
    defaultValues:
      store?.campaignInfo !== null
        ? store?.campaignInfo?.campaignDetail
        : campaignAddDefaultValues,
    mode: "onChange",
    resolver: yupResolver(campaignSchema.campaignAdd),
  });
  const campaignEdit = useForm({
    defaultValues:
      store?.campaignInfo !== null
        ? store?.campaignInfo?.campaignDetail
        : campaignAddDefaultValues,
    mode: "onChange",
    resolver: yupResolver(campaignSchema.campaignEdit),
  });

  // Fetch Transaction Points
  const fetchAllGraphInfo = async (params) => {
    dispatch(getAllGraphInfo(params));
  };
  // Fetch Transaction Points
  const fetchAllTransactionPoints = async () => {
    dispatch(getUserAllTransactionPoints(null));
  };
  // Campaign Transaction Points
  const campaignUserTransactionPoints = async (amount) => {
    dispatch(campaignTransactionPoints({ amount }));
  };
  // Fetch All Campaigns
  const fetchAllCampaigns = async (pagination: Pagination) => {
    dispatch(getUserAllCampaigns(pagination));
  };
  // Fetch All Workspace Campaigns
  const fetchAllWorkspaceCampaigns = async (workspaceId: string) => {
    dispatch(getAllWorkspaceCampaigns(workspaceId));
  };
  // Fetch Campaigns Detail
  const fetchCampaignDetail = async (id: any) => {
    dispatch(getUserCampaignDetail({ id }));
  };
  // Fetch Campaigns By Status
  const fetchCampaignsByStatus = async (
    status: any,
    pagination: Pagination
  ) => {
    dispatch(getUserCampaignsByStatus({ status, pagination }));
  };
  //   fetch new campaign
  const fetchCampaignGoals = async () => {
    dispatch(getUserCampaignGoals(null));
  };
  //   add new campaign
  const addNewCampaign = async (data: any) => {
    dispatch(postACampaignAction({ ...data })).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        navigate("/campaign/view");
      } catch (error) {
        console.log("============API_ERROR===============");
        }
    });
  };
  //   update campaign
  const updateCampaign = async (payload: any) => {
    dispatch(updateACampaignAction({ ...payload })).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        navigate("/campaign/view");
      } catch (error) {
        console.log("============API_ERROR===============");
       }
    });
  };
  //   change status of campaign
  const changeStatusOfCampaign = async (
    params: any,
    pagination?: any,
    campaignId?: any
  ) => {
    dispatch(changeCampaignStatusAction({ ...params })).then(
      ({ payload }: any) => {
        try {
          if (payload?.statusCode == "10001") return;
          if (pagination) {
            dispatch(getUserAllCampaigns(pagination));
          }
          if (campaignId) {
            fetchCampaignDetail(campaignId);
          }
          return payload?.data;
        } catch (error) {
          console.log("============API_ERROR===============");
        }
      }
    );
  };
  // Delete Campaign
  const deleteCampaign = async (id: any) => {
    dispatch(deleteUserCampaign({ id })).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        navigate("/campaign/view");
      } catch (error) {
        console.log("============API_ERROR===============");
      }
    });
  };
  return {
    campaignAdd,
    campaignEdit,
    store,
    fetchAllGraphInfo,
    fetchAllTransactionPoints,
    campaignUserTransactionPoints,
    fetchAllCampaigns,
    fetchAllWorkspaceCampaigns,
    fetchCampaignsByStatus,
    addNewCampaign,
    updateCampaign,
    changeStatusOfCampaign,
    fetchCampaignDetail,
    deleteCampaign,
    fetchCampaignGoals,
  };
};
