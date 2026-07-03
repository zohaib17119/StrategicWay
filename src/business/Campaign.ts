import cloneDeep from 'lodash/cloneDeep';
import values from 'lodash/values';
import every from 'lodash/every';
import isEmpty from 'lodash/isEmpty';


export const interestSegments = [
  { _id: '1103', title: 'Business' },
  { _id: '1120', title: 'Casino Games' },
  { _id: '1118', title: 'Dating' },
  { _id: '1081', title: 'Entertainment' },
  { _id: '1108', title: 'Finance' },
  { _id: '2825', title: 'Find Apps' },
  { _id: '1091', title: 'Fitness' },
  { _id: '1096', title: 'Food and Drink' },
  { _id: '1375', title: 'Games' },
  { _id: '1117', title: 'Media and Video' },
  { _id: '1092', title: 'Music and Audio' },
  { _id: '1107', title: 'Personal Finance' },
  { _id: '1093', title: 'Photography' },
  { _id: '1115', title: 'Shopping' },
  { _id: '1090', title: 'Social' },
  { _id: '1082', title: 'Sports' },
  { _id: '1121', title: 'Tools' },
  { _id: '1116', title: 'Transportation and Navigation' },
  { _id: '1110', title: 'Travel' },
  { _id: '1094', title: 'Weather' },
];

export const demoSegments = [
  { _id: '11398', title: '18-24' },
  { _id: '11399', title: '25-34' },
  { _id: '11400', title: '35-44' },
  { _id: '11401', title: '45-54' },
  { _id: '11402', title: '55-64' },
  { _id: '11403', title: '65+' },
  { _id: '12492', title: '21+' },
  { _id: '14031', title: '25+' },
  { _id: '11396', title: 'Female' },
  { _id: '11395', title: 'Male' },
  { _id: '11427', title: '0-25k' },
  { _id: '11421', title: '100k+' },
  { _id: '11425', title: '150k-250k' },
  { _id: '11426', title: '250k+' },
  { _id: '11422', title: '25k-60k' },
  { _id: '11423', title: '50k-75k' },
  { _id: '11424', title: '75k-100k' },
];

const allocateDataForInterestAndDemographicSegments = async (
  currentSelectedInterests,
  interestByNameInfo
) => {
  if (currentSelectedInterests?.length > 0) {
    let selectedInterestSegments = [];
    let result = await interestByNameInfo?.map((interest, index) => {
      let findInterest = currentSelectedInterests?.filter(
        (selectedInterest) => selectedInterest == interest?._id
      );
      if (findInterest?.length > 0) {
        selectedInterestSegments?.push(interest);
      }
    });
    await Promise.all(result);
    if (selectedInterestSegments?.length > 0) {
      return selectedInterestSegments;
    } else {
      return [];
    }
  }
};

export const createPayloadForCampaignEdit = async (campaignDetail) => {
  const currentCampaignInfo = cloneDeep(campaignDetail); // cloneDeep ka use karein

  const nativeAd = every(values(currentCampaignInfo?.position?.designCampaign?.native), isEmpty); // values aur every ka use karein
  const displayAd = every(values(currentCampaignInfo?.position?.designCampaign?.display), isEmpty);
  const videoAd = every(values(currentCampaignInfo?.position?.designCampaign?.video), isEmpty);
  const audioAd = every(values(currentCampaignInfo?.position?.designCampaign?.audio), isEmpty);

  const newCampaignInfo = currentCampaignInfo;

  const getCurrentInterestSegments = await allocateDataForInterestAndDemographicSegments(
    newCampaignInfo?.plan?.audienceTargeting?.interestSegmentIds,
    interestSegments
  );
  const getCurrentDemoInterestSegments = await allocateDataForInterestAndDemographicSegments(
    newCampaignInfo?.plan?.audienceTargeting?.demoSegmentIds,
    demoSegments
  );

  newCampaignInfo['plan']['audienceTargeting']['interestSegmentIds'] = getCurrentInterestSegments;
  newCampaignInfo['plan']['audienceTargeting']['demoSegmentIds'] = getCurrentDemoInterestSegments;

  newCampaignInfo['plan']['schedule']['startDate'] = new Date(
    currentCampaignInfo?.plan?.schedule?.startDate
  )
    .toISOString()
    .split('T')[0];
  newCampaignInfo['plan']['schedule']['endDate'] = new Date(
    currentCampaignInfo?.plan?.schedule?.endDate
  )
    .toISOString()
    .split('T')[0];

  newCampaignInfo['position']['designCampaign']['info']['jobFunction'] =
    typeof currentCampaignInfo?.position?.designCampaign?.info?.jobFunction == 'string'
      ? currentCampaignInfo?.position?.designCampaign?.info?.jobFunction?.split(',')
      : [];
  newCampaignInfo['position']['designCampaign']['info']['companyIndustry'] =
    typeof currentCampaignInfo?.position?.designCampaign?.info?.companyIndustry == 'string'
      ? currentCampaignInfo?.position?.designCampaign?.info?.companyIndustry?.split(',')
      : [];
  newCampaignInfo['position']['designCampaign']['info']['addRequiredSkills'] =
    typeof currentCampaignInfo?.position?.designCampaign?.info?.addRequiredSkills == 'string'
      ? currentCampaignInfo?.position?.designCampaign?.info?.addRequiredSkills?.split(',')
      : [];

  if (nativeAd) {
    delete newCampaignInfo?.position?.designCampaign?.native;
  }
  if (displayAd) {
    delete newCampaignInfo?.position?.designCampaign?.display;
  }
  if (videoAd) {
    delete newCampaignInfo?.position?.designCampaign?.video;
  }
  if (audioAd) {
    delete newCampaignInfo?.position?.designCampaign?.audio;
  }

  delete newCampaignInfo?.businessId;
  delete newCampaignInfo?.campaignGroupId;
  delete newCampaignInfo?.click;
  delete newCampaignInfo?.createdAt;
  delete newCampaignInfo?.impression;
  delete newCampaignInfo?.progress;
  delete newCampaignInfo?.isDeleted;
  delete newCampaignInfo?.reach;
  delete newCampaignInfo?.status;
  delete newCampaignInfo?.updatedAt;
  delete newCampaignInfo?.userId;
  delete newCampaignInfo?._id;

  return newCampaignInfo;
};

export const formatDateToUtcISOString = (dateString) => {
  const date = new Date(dateString);
  const utcISOString = new Date(Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate(),
    date.getUTCHours(),
    date.getUTCMinutes(),
    date.getUTCSeconds(),
    date.getUTCMilliseconds()
  ));
  return utcISOString
};