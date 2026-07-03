// ** Third Party Imports
import { PhoneNumberRegex } from "src/regex/user";
import { calculateAge } from "src/utils/date";
import * as yup from "yup";
import { passwordValidator } from "./global";


//regex for alphabets and space only and space not allowed in start or end
const rgex1 = /^[a-zA-Z]+( [a-zA-Z]+)*$/

// space is not allowed in start or end
const regex2 = /^[^\s].*[^\s]$/


export default {
    add: yup.object().shape({
        firstName: yup.string()
            .required('First name is required')
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'First name can only contain alphabets')
            .min(3, 'First name must be at least 3 characters')
            .max(50, 'First name should be a maximum of 50 characters'),
        lastName: yup.string()
            .required('Last name is required')
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'Last name can only contain alphabets')
            .min(3, 'Last name must be at least 3 characters')
            .max(50, 'Last name should be a maximum of 50 characters'),
        email: yup.string().email().required('Email is required').trim(),
        dateOfBirth: yup.date().typeError('Invalid date')
            .optional()
            .test('dateOfBirth', 'Age should be minimum of 18 years', function (value, ctx) {
                if (!value) return true; // skip if empty
                const age = calculateAge(new Date(value))
                const valid = age >= 18;
                return !valid ? ctx.createError() : valid;
            })
            .test('dateOfBirth', 'Age should be maximum of 70 years', function (value, ctx) {
                if (!value) return true; // skip if empty
                const age = calculateAge(new Date(value))
                const valid = age <= 70;
                return !valid ? ctx.createError() : valid;
            }),
        phoneNumber: yup.string()
            .optional() // made opt for tuskegee onboarding changes
            .transform((value) => (value === null ? '' : value))
            .matches(PhoneNumberRegex, 'Phone number must be valid')
            .max(20, 'Phone number can be maximum of 20 numbers'),
        position: yup.string()
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'Title can only contain alphabets')
            .min(3, 'Title must be at least 3 characters')
            .max(50, 'Title should be a maximum of 50 characters')
            .required('Title is required'),
        website: yup.string().url('Website must be a valid URL').optional(),
        gender: yup.string().optional(),
        socialLinks: yup.object().shape({
            facebook: yup.string().url('Must be a valid URL').optional(),
            linkedin: yup.string().url('Must be a valid URL').optional(),
            instagram: yup.string().url('Must be a valid URL').optional(),
            twitter: yup.string().url('Must be a valid URL').optional(),
        }).optional(),
        tenure: yup.number().optional().nullable()
            .transform((originalValue) => {
                return isNaN(originalValue) || originalValue === '' ? null : originalValue;
            })
            .min(0, 'Tenure must be greater than or equal to 0')
            .max(100, 'Tenure must be valid'),
        salary: yup.number().optional().nullable()
            .transform((originalValue) => {
                return isNaN(originalValue) || originalValue === '' ? 0 : originalValue;
            }),
        satisfactionLevel: yup.number().optional().nullable()
            .transform((originalValue) => {
                return isNaN(originalValue) || originalValue === '' ? null : originalValue;
            })
            .min(0, 'Satisfaction Level must be greater than or equal to 0')
            .max(5, 'Satisfaction Level must be less than or equal to 5'),
        performanceLevel: yup.number().optional().nullable()
            .transform((originalValue) => {
                return isNaN(originalValue) || originalValue === '' ? null : originalValue;
            })
            .min(0, 'Performance Level must be greater than or equal to 0')
            .max(5, 'Performance Level must be less than or equal to 5'),
        enpsRating: yup.number().optional().nullable()
            .transform((originalValue) => {
                return isNaN(originalValue) || originalValue === '' ? null : originalValue;
            })
            .min(0, 'eNPS Rating must be greater than or equal to 0')
            .max(10, 'eNPS Rating must be less than or equal to 10'),
        disability: yup.string().optional().default("no"),
        hireDate: yup.date().optional().typeError('Invalid date').max(new Date(), 'hire Date must be a valid date'),
        supervisor: yup.string()
            .optional()
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'Supervisor name can only contain alphabets')
            .min(3, 'Supervisor name must be at least 3 characters')
            .max(50, 'Supervisor name should be a maximum of 50 characters'),
        employeeId: yup.string()
            .optional()
            .min(1, 'Employee Id should be a minimum of 1 character'),
        location: yup.string().matches(/^(?! )/, 'Cannot enter space in start')
    }),
    addByInvLink: yup.object().shape({
        firstName: yup.string()
            .required('First name is a required field')
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'First name can only contain alphabets')
            .min(3, 'First name must be at least 3 characters')
            .max(50, 'First name should be a maximum of 50 characters'),
        lastName: yup.string()
            .required('Last name is a required field')
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'Last name can only contain alphabets')
            .min(3, 'Last name must be at least 3 characters')
            .max(50, 'Last name should be a maximum of 50 characters'),
        email: yup.string().email().required('Email is a required field').trim(),
        password: passwordValidator,
        confirmPassword: yup
            .string()
            .required('Confirm Password is a required field')
            .oneOf([yup.ref("password"), null], "Passwords must match"),
        phoneNumber: yup.string()
            .transform((value) => (value === null ? '' : value))
            .required('Phone number is a required field')
            .transform((value) => (value === null ? '' : value))
            .matches(PhoneNumberRegex, 'Phone number must be valid')
            .max(20, 'Phone number can be maximum of 20 numbers'),
        position: yup.string()
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'Position can only contain alphabets')
            .min(3, 'Position must be at least 3 characters')
            .max(50, 'Position should be a maximum of 50 characters')
            .required('Position is a required field'),
        location: yup.string().matches(/^(?! )/, 'Cannot enter space in start').required('Location is required')
        
    }),
    update: yup.object().shape({
        firstName: yup.string()
            .required('First name is a required field')
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'First name can only contain alphabets')
            .min(3, 'First name must be at least 3 characters')
            .max(50, 'First name should be a maximum of 50 characters'),
        lastName: yup.string()
            .required('Last name is a required field')
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'Last name can only contain alphabets')
            .min(3, 'Last name must be at least 3 characters')
            .max(50, 'Last name should be a maximum of 50 characters'),
        dateOfBirth: yup.date().typeError('Invalid date')
            .required('Date of Birth is a required field')
            .test('dateOfBirth', 'Age should be minimum of 18 years', function (value, ctx) {
                const age = calculateAge(new Date(value))
                const valid = age >= 18;
                return !valid ? ctx.createError() : valid;
            })
            .test('dateOfBirth', 'Age should be maximum of 70 years', function (value, ctx) {
                const age = calculateAge(new Date(value))
                const valid = age <= 70;
                return !valid ? ctx.createError() : valid;
            }),
        phoneNumber: yup.string()
            .transform((value) => (value === null ? '' : value))
            .matches(PhoneNumberRegex, 'Phone number must be valid')
            .max(20, 'Phone number can be maximum of 20 numbers'),
        email: yup.string().email().required().trim(),
        position: yup.string()
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'Position can only contain alphabets')
            .min(3, 'Position must be at least 3 characters')
            .max(50, 'Position should be a maximum of 50 characters')
            .required('Position is a required field'),
        website: yup.string().url('Website must be a valid URL').optional(),
        gender: yup.string().optional(),
        socialLinks: yup
            .object()
            .shape({
                facebook: yup.string().url('Must be a valid URL').optional(),
                linkedin: yup.string().url('Must be a valid URL').optional(),
                instagram: yup.string().url('Must be a valid URL').optional(),
                twitter: yup.string().url('Must be a valid URL').optional(),
            })
            .required(),
        location: yup.string().matches(/^(?! )/, 'Cannot enter space in start')
    }),

    userPassform: yup.object().shape({
        password: passwordValidator,
        confirmPassword: yup.string()
            .required('Confirm Password is a required field')
            .oneOf([yup.ref('password'), null], 'Passwords must match'),
    }),

    editEmployee: yup.object().shape({
        phoneNumber: yup.string()
            .matches(PhoneNumberRegex, 'Phone number must be valid')
            .transform((value) => (value === null ? '' : value))
            .max(20, 'Phone number can be maximum of 20 numbers'),
        position: yup.string()
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'Position can only contain alphabets')
            .min(3, 'Position must be at least 3 characters')
            .max(50, 'Position should be a maximum of 50 characters')
            .required('Position is a required field'),
        tenure: yup.number().optional().nullable()
            .transform((originalValue) => {
                return isNaN(originalValue) || originalValue === '' ? null : originalValue;
            })
            .min(0, 'Tenure must be greater than or equal to 0')
            .max(100, 'Tenure must be valid'),
        salary: yup.number().optional().min(0),
        satisfactionLevel: yup.number().optional().nullable()
            .transform((originalValue) => {
                return isNaN(originalValue) || originalValue === '' ? null : originalValue;
            })
            .min(0, 'Satisfaction Level must be greater than or equal to 0')
            .max(5, 'Satisfaction Level must be less than or equal to 5'),
        performanceLevel: yup.number().optional().nullable()
            .transform((originalValue) => {
                return isNaN(originalValue) || originalValue === '' ? null : originalValue;
            })
            .min(0, 'Performance Level must be greater than or equal to 0')
            .max(5, 'Performance Level must be less than or equal to 5'),
        enpsRating: yup.number().optional().nullable()
            .transform((originalValue) => {
                return isNaN(originalValue) || originalValue === '' ? null : originalValue;
            })
            .min(0, 'eNPS Rating must be greater than or equal to 0')
            .max(10, 'eNPS Rating must be less than or equal to 10'),
        hireDate: yup.date().typeError('Invalid date').max(new Date(), 'hire Date must be a valid date'),
        supervisor: yup.string()
            .optional()
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'Supervisor name can only contain alphabets')
            .min(3, 'Supervisor name must be at least 3 characters')
            .max(50, 'Supervisor name should be a maximum of 50 characters'),
    }),

}
