// Join Meeting from admin side
export const createMeetingPayload = (
  currentScheduleInfo,
  meetingStatus,
  rating,
  ratingNotes
) => {
  // Extract host IDs
  let meetingHost = currentScheduleInfo?.data?.hosts?.map((host) => host?._id);

  // Create payload object
  let payload = {
    _id: currentScheduleInfo?._id,
    hosts: meetingHost,
    data: {
      ...currentScheduleInfo?.data, // Spread existing data
      hosts: meetingHost,
      meetingStatus: meetingStatus,
      rating:
        ratingNotes !== '' && rating !== 0
          ? { rate: rating, note: ratingNotes } // Add new rating if provided
          : currentScheduleInfo?.data?.rating, // Keep existing rating if not
    },
  };

  return payload;
};