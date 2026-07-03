// ** Third Party Imports
import * as yup from 'yup'
import { passwordValidator } from './global'



//regex for alphabets and space only and space not allowed in start or end
const rgex1 = /^[a-zA-Z]+( [a-zA-Z]+)*$/

// space is not allowed in start or end
const regex2 = /^[^\s].*[^\s]$/

const CompanySize = ["Small", "Medium", "Large"]
const Focus = [
    { value: 'Talent management', label: 'Talent management' },
    { value: 'Employee Engagement', label: 'Employee Engagement' },
    { value: 'Leadership Learning', label: 'Leadership Learning' },
    { value: 'Diversity Equity Inclusion', label: 'Diversity Equity Inclusion' },
    { value: 'Brand Alignment', label: 'Brand Alignment' },
    { value: 'Digital Media and Advertising', label: 'Digital Media and Advertising' },
    { value: 'Search and Conversion Optimization', label: 'Search and Conversion Optimization' },
    { value: 'Employee and Customer Engagement', label: 'Employee and Customer Engagement' },
]

export default {
    updateInfo: yup.object().shape({
        name: yup.string().min(3).max(50).required(),
        location: yup.string().matches(/^(?! )/, 'Cannot enter space in start')
    }),

    addInfo: yup.object().shape({
        userData: yup
            .object()
            .shape({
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
                email: yup.string().email().required("Email is a required field").trim(),
                position: yup.string()
                    .matches(regex2, 'Empty space is not allowed at start or end')
                    .matches(rgex1, 'Position can only contain alphabets')
                    .min(3, 'Position must be at least 3 characters')
                    .max(50, 'Position should be a maximum of 50 characters')
                    .required('Position is a required field'),

            })
            .required(),

        businessData: yup
            .object()
            .shape({
                name: yup.string()
                    .min(3, 'Company name must be at least 3 characters')
                    .max(50, 'Company name should be a maximum of 50 characters')
                    .required('Company name cannot be empty'),
                industryId: yup.string().optional(),
                size: yup.string()
                    .oneOf(CompanySize, 'Invalid company size')
                    .required('Company size cannot be empty')
                    .default('Small'),
                primaryContact: yup.object().shape({
                    name: yup.string()
                        .trim()
                        .matches(/^[a-zA-Z]+(?:\s[a-zA-Z]+)*(?:\s\d*\.?\d+)?$/, 'Primary contact name must start with an alphabet')
                        .min(3, 'Primary contact name must be at least 3 characters')
                        .max(50, 'Primary contact name should be a maximum of 50 characters')
                        .trim()
                        .required('Primary contact name cannot be empty'),
                    email: yup.string()
                        .email('Invalid email format')
                        .required('Email cannot be empty'),
                    phone: yup.string()
                        .trim()
                        .required('Phone number cannot be empty')
                        .matches(/^(?:\+|0{2})?[0-9]+(?:\s[0-9]+|\s\(\d+\))*$/, 'Enter a valid phone number with optional spaces. The number may start with a plus sign or two zeros.')
                        .min(11, 'Phone number must be at least 11 numbers')
                        .max(20, 'Phone number should be a maximum of 20 numbers'),
                }).required('Primary contact details cannot be empty'),
                info: yup.object({
                    focus: yup.array().of(yup.string()
                        .test({
                            test: value => Focus.some(item => item.value === value),
                            message: 'Invalid focus selected',
                        })),
                }).required('Information details cannot be empty'),
                // location 

            })
            .required(),

        websiteUrl: yup.string().optional(),
        domain: yup.string().optional(),


    }),

    addUserDataGuest: yup.object().shape({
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
        email: yup.string().email().required("Email is a required field").trim(),
        position: yup.string()
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'Position can only contain alphabets')
            .min(3, 'Position must be at least 3 characters')
            .max(50, 'Position should be a maximum of 50 characters')
            .required('Position is a required field'),
    }),
    addCompanyDataGuest: yup.object().shape({
        name: yup.string()
            .min(3, 'Company name must be at least 3 characters')
            .max(50, 'Company name should be a maximum of 50 characters')
            .required('Company name cannot be empty'),
        phone: yup.string()
            .trim()
            .required('Phone number cannot be empty')
            .matches(/^(?:\+|0{2})?[0-9]+(?:\s[0-9]+|\s\(\d+\))*$/, 'Enter a valid phone number with optional spaces. The number may start with a plus sign or two zeros.')
            .min(11, 'Phone number must be at least 11 numbers')
            .max(20, 'Phone number should be a maximum of 20 numbers'),
    }),
    addWebDataGuest: yup.object().shape({
        websiteUrl: yup.string().url().required(),
    }),

    addDomainAndPassGuest: yup.object().shape({
        domain: yup.string().required(),
        password: passwordValidator,
    }),


}
