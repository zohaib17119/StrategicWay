// ** Third Party Imports
import * as yup from "yup";

interface Campaign {
  adTitle: string;
  adDescription: string;
  url: string;
  zipCodes: string[];
  budget: string;
  filePath: string;
  bidType: string;
  bidAmount: string;
}
interface VideoCampaign {
  videoTitle: string;
  videoDescription: string;
  url: string;
  zipCodes: string[];
  budget: string;
  filePath: string;
  bidType: string;
  bidAmount: string;
}

interface DesignCampaign {
  info: {
    jobTitle: string;
    jobDescription: string;
    jobLocation: string;
    employmentType: string;
    jobFunction: string[];
    jobLevel: string;
    companyIndustry: string[];
    addRequiredSkills: string[];
  };
  audio: Campaign;
  video: VideoCampaign;
  display: Campaign;
  native: Campaign;
}

export default {
  campaignAdd: yup.object().shape({
    plan: yup.object().shape({
      campaignName: yup
        .string()
        .required("Please enter campaign name")
        .min(3)
        .max(50),
      campaignGoal: yup.string().required("Please select campaign goal"),
      workspace: yup.string().required("Please select workspace"),
      audienceTargeting: yup.object().shape({
        interestSegmentIds: yup
          .array()
          .required("Please select interest segments")
          .min(1),
        demoSegmentIds: yup
          .array()
          .required("Please select demographic segments")
          .min(1),
      }),
      budget: yup.number(),
      schedule: yup.object().shape({
        startDate: yup.string().required("Please select campaign start date"),
        endDate: yup.string().required("Please select campaign end date"),
      }),
    }),
    position: yup.object().shape({
      designCampaign: yup.object().shape({
        info: yup.object().shape({
          jobTitle: yup.string().required("Please enter job title"),
          jobDescription: yup.string().required("Please enter job description"),
          jobLocation: yup.string().required("Please enter job location"),
          employmentType: yup.string().required("Please enter employment type"),
          jobFunction: yup.array().required("Please enter job function").min(1),
          jobLevel: yup.string().required("Please enter job level"),
          companyIndustry: yup
            .array()
            .required("Please enter company industry")
            .min(1),
          addRequiredSkills: yup.array().required("Please enter skill").min(1),
        }),
        native: yup.object().shape({
          adTitle: yup.string(),
          adDescription: yup.string(),
          bidType: yup.string(),
          bidAmount: yup.string(),
          budget: yup.string(),
          zipCodes: yup.array(),
          filePath: yup.mixed(),
          url: yup.string(),
          country: yup.string(),
        }),
        call: yup.object().shape({
          consultantName: yup.string(),
          phoneNumber: yup.string(),
          voice: yup.mixed(),
          language: yup.string(),
          type: yup.string(),
          recipientList: yup.string(),
        }),
        display: yup.object().shape({
          adTitle: yup.string(),
          adDescription: yup.string(),
          bidType: yup.string(),
          bidAmount: yup.string(),
          budget: yup.string(),
          zipCodes: yup.array(),
          filePath: yup.mixed(),
          url: yup.string(),
          country: yup.string(),
        }),
        video: yup.object().shape({
          videoTitle: yup.string(),
          videoDescription: yup.string(),
          bidType: yup.string(),
          bidAmount: yup.string(),
          budget: yup.string(),
          zipCodes: yup.array(),
          filePath: yup.mixed(),
          url: yup.string(),
          country: yup.string(),
        }),
        audio: yup.object().shape({
          adTitle: yup.string(),
          adDescription: yup.string(),
          bidType: yup.string(),
          bidAmount: yup.string(),
          budget: yup.string(),
          zipCodes: yup.array(),
          filePath: yup.mixed(),
          url: yup.string(),
          country: yup.string(),
        }),
      }),
    }),
  }),
  campaignEdit: yup.object().shape({
    plan: yup.object().shape({
      campaignName: yup
        .string()
        .required("Please enter campaign name")
        .min(3)
        .max(50),
      campaignGoal: yup.string().required("Please select campaign goal"),
      workspace: yup.string().required("Please select workspace"),
      audienceTargeting: yup.object().shape({
        interestSegmentIds: yup
          .array()
          .required("Please select interest segments")
          .min(1),
        demoSegmentIds: yup
          .array()
          .required("Please select demographic segments")
          .min(1),
      }),
      budget: yup.number(),
      schedule: yup.object().shape({
        startDate: yup.string().required("Please select campaign start date"),
        endDate: yup.string().required("Please select campaign end date"),
      }),
    }),
    position: yup.object().shape({
      designCampaign: yup.object().shape({
        info: yup.object().shape({
          jobTitle: yup.string().required("Please enter job title"),
          jobDescription: yup.string().required("Please enter job description"),
          jobLocation: yup.string().required("Please enter job location"),
          employmentType: yup.string().required("Please enter employment type"),
          jobFunction: yup.array().required("Please enter job function").min(1),
          jobLevel: yup.string().required("Please enter job level"),
          companyIndustry: yup
            .array()
            .required("Please enter company industry")
            .min(1),
          addRequiredSkills: yup.array().required("Please enter skill").min(1),
        }),
        call: yup.object().shape({
          consultantName: yup.string(),
          phoneNumber: yup.string(),
          voice: yup.mixed(),
          language: yup.string(),
          type: yup.string(),
          recipientList: yup.array(),
        }),
        native: yup.object().shape({
          adTitle: yup.string(),
          adDescription: yup.string(),
          bidType: yup.string(),
          bidAmount: yup.string(),
          budget: yup.string(),
          zipCodes: yup.array(),
          filePath: yup.mixed(),
          url: yup.string(),
          country: yup.string(),
        }),
        display: yup.object().shape({
          adTitle: yup.string(),
          adDescription: yup.string(),
          bidType: yup.string(),
          bidAmount: yup.string(),
          budget: yup.string(),
          zipCodes: yup.array(),
          filePath: yup.mixed(),
          url: yup.string(),
          country: yup.string(),
        }),
        video: yup.object().shape({
          videoTitle: yup.string(),
          videoDescription: yup.string(),
          bidType: yup.string(),
          bidAmount: yup.string(),
          budget: yup.string(),
          zipCodes: yup.array(),
          filePath: yup.mixed(),
          url: yup.string(),
          country: yup.string(),
        }),
        audio: yup.object().shape({
          adTitle: yup.string(),
          adDescription: yup.string(),
          bidType: yup.string(),
          bidAmount: yup.string(),
          budget: yup.string(),
          zipCodes: yup.array(),
          filePath: yup.mixed(),
          url: yup.string(),
          country: yup.string(),
        }),
      }),
    }),
  }),
};

const checkEmptyKeyValueFromObject = (obj) => {
  // Check if any key in the object is non-empty
  return Object.values(obj).some(
    (val) => val !== "" && val !== null && val !== undefined
  );
};
