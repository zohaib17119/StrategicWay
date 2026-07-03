// ** Third Party Imports
import * as yup from "yup";

export default {
  jobAdd: yup.object().shape({
    jobTitle: yup.string().required("Please enter job title").min(3).max(50),
    department: yup.string().required("Please select department"),
    skills: yup.array().required("Please select skills").min(1),
    location: yup.string().required("Please enter location"),
    startDate: yup.string().required("Please select start date"),
    jobType: yup.string().required("Please select job type"),
    salary: yup
      .number()
      .typeError("Please enter salary")
      .required("Please enter salary")
      .positive("Salary must be greater than zero")
      .default(0),
    salaryRate: yup.string().required("Please select salary rate"),
    openings: yup
      .number()
      .typeError("Please enter job opening")
      .required("Please enter job opening")
      .positive("Job opening must be greater than zero")
      .default(0),
    jobDescription: yup.string().required("Please enter job description"),
    Name: yup.string().required(),
    Email: yup.string().required(),
    PhoneNumber: yup.string().required("Phone number is required"),
    HomeAddress: yup.string().optional(),
    Resume: yup.string().required(),
    CoverLetter: yup.string().required("Cover letter is required"),
    PortfolioLink: yup.string().optional(),
    ApplicationSource: yup.string().optional(),
  }),
  jobEdit: yup.object().shape({
    jobTitle: yup.string().required("Please enter job title").min(3).max(50),
    department: yup.string().required("Please select department"),
    startDate: yup.string().required("Please select start date"),
    location: yup.string().required("Please enter location"),
    salary: yup
      .number()
      .required("Please enter salary")
      .default(0)
      .positive("Number must be greater than zero")
      .min(2),
    salaryRate: yup.string().required("Please select salary rate"),
    openings: yup
      .number()
      .required("Please enter job opening")
      .default(0)
      .positive("Number must be greater than zero")
      .min(1),
    jobType: yup.string().required("Please select job type"),
    jobDescription: yup.string().required("Please enter job description"),
  }),
  candidateAdd: yup.object().shape({
    applicantName: yup
      .string()
      .matches(
        /^[a-zA-Z]+(([',. -][a-zA-Z ])?[a-zA-Z]*)*$/,
        "Please enter a valid applicant name"
      )
      .required("Please enter applicant name")
      .min(3)
      .max(50),
    jobId: yup.string().required("Please select job"),
    email: yup.string().email().required("Please enter email address"),
    location: yup.string().required("Please enter location"),
    phoneNumber: yup
      .string()
      .required("Please enter phone number")
      .min(10)
      .max(15),
    coverLetter: yup.string().optional(),
  }),
  candidateEdit: yup.object().shape({
    applicantName: yup
      .string()
      .matches(
        /^[a-zA-Z]+(([',. -][a-zA-Z ])?[a-zA-Z]*)*$/,
        "Please enter a valid applicant name"
      )
      .required("Please enter applicant name")
      .min(3)
      .max(50),
    jobId: yup.string().required("Please select job"),
    email: yup.string().email().required("Please enter email address"),
    location: yup.string().required("Please enter location"),
    phoneNumber: yup
      .string()
      .required("Please enter phone number")
      .min(10)
      .max(15),
    coverLetter: yup.string().optional(),
  }),
  interviewAdd: yup.object().shape({
    jobId: yup.string().required("Please select job"),
    hosts: yup.array().optional(),
    invitedCandidates: yup.array().required("Please select invited candidates"),
    externalUserEmails: yup.array().of(yup.string().email("Enter Valid email")),
    startDate: yup.string().required("Please select start date"),
    startTime: yup.string().required("Please select start time"),
    endDate: yup.string().required("Please select end date"),
    endTime: yup.string().required("Please select end time"),
  }),
  offerLetterAdd: yup.object().shape({
    jobId: yup.string().required("Please select job"),
    applicantId: yup.string().required("Please select job applicant"),
    applicantEmail: yup
      .string()
      .email()
      .required("Please enter applicant email address"),
    startDate: yup.string().required("Please select start date"),
    salary: yup
      .number()
      .typeError("Please enter salary")
      .required("Please enter salary")
      .positive("Salary must be greater than zero")
      .default(0),
    salaryRateId: yup.string().required("Please select salary rate"),
    offerExpires: yup.string().required("Please select end date"),
  }),
  offerLetterEdit: yup.object().shape({
    startDate: yup.string().required("Please select start date"),
    offerExpires: yup.string().required("Please select end date"),
    applicantEmail: yup
      .string()
      .email()
      .required("Please enter applicant email address"),
    salary: yup.string().required("Please enter salary"),
    salaryRateId: yup.string().required("Please select salary rate"),
  }),


  addNewEventForm: yup.object().shape({
    startDate: yup.date().typeError('Invalid date').min(new Date(), 'start date must be a valid date'),
    endDate: yup.date().typeError('Invalid date').min(new Date(), 'end date must be a valid date'),
    title: yup.string().min(2).required("Please enter title")
  }),
};
