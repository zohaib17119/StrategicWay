import * as yup from "yup";

export default {
  create: yup.object().shape({
    name: yup.string().required("Workspace name is required."),
    description: yup.string().required("Workspace description is required."),
    performanceGoalId: yup.string().required("Please select any goal."),
    hosts: yup.array().nullable().notRequired(),
    team: yup.array().nullable().notRequired(),
    startDate: yup.date().nullable().notRequired().transform((curr, orig) => (orig === "" ? null : curr)),
    startTime: yup.string().nullable().notRequired().transform((curr, orig) => (orig === "" ? null : curr)),
    endDate: yup.date().nullable().notRequired().transform((curr, orig) => (orig === "" ? null : curr))
      .min(
        yup.ref('startDate'),
        "End date must be later than or equal to start date"
      ),
    endTime: yup.string()
      .nullable()
      .notRequired()
      .transform((curr, orig) => (orig === "" ? null : curr))
      .test(
        'is-end-time-after-start-time',
        'End time must be after start time if the date is the same',
        function (value) {
          const { startDate, endDate, startTime } = this.parent;
          if (startDate && endDate && startDate.getTime() === endDate.getTime() && startTime && value) {
            return value > startTime;
          }
          return true; 
        }
      ),
  }),
};
