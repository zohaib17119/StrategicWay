import { useAppSelector } from 'src/store';

// Join Meeting from admin side
export const createMeetingPayload = (
  currentInterviewInfo,
  meetingStatus,
  rating,
  ratingNotes
) => {
  let meetingHost = currentInterviewInfo?.data?.hosts?.map((host) => host?._id);
  let meetingCandidate = currentInterviewInfo?.data?.invitedCandidates?.map(
    (candidate) => candidate?._id
  );

  let payload = {
    _id: currentInterviewInfo?._id,
    jobId: currentInterviewInfo?.data?.jobId?._id,
    hosts: meetingHost,
    invitedCandidates: meetingCandidate,
    data: {
      ...currentInterviewInfo?.data,
      hosts: meetingHost,
      invitedCandidates: meetingCandidate,
      jobId: currentInterviewInfo?.data?.jobId?._id,
      meetingStatus: meetingStatus,
      rating:
        ratingNotes !== '' && rating !== 0
          ? { rate: rating, note: ratingNotes }
          : currentInterviewInfo?.data?.rating,
    },
  };

  return payload;
};

export const createMeetingRatingPayload = (
  rating,
  ratingNotes,
  interviewInfo,
  user
) => {
  // Use structuredClone for deep cloning (modern browsers support this)
  let currentInterviewInfo = structuredClone(interviewInfo);

  let payload = {
    id: currentInterviewInfo?._id,
    user: user?._id,
    rating: rating,
    message: ratingNotes,
  };

  return { payload, rating, ratingNotes };
};