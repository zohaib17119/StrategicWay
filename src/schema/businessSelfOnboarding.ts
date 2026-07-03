import * as yup from "yup";
import { onboardingCompanyWebsiteField } from "./onboardingWebsiteUrl";

export default {
    step1: yup.object().shape({
        userData: yup.object().shape({
            firstName: yup.string().min(3, 'First name must be at least 3 characters').max(50, 'First name must be at most 50 characters').required('First name is required'),
            lastName: yup.string().min(3, 'Last name must be at least 3 characters').max(50, 'Last name must be at most 50 characters').required('Last name is required'),
            email: yup.string().email('Invalid email').required('Email is required'),
            position: yup.string().required('Job title is required'),
        }),
    }),
    step2: yup.object().shape({
        companyData: yup.object().shape({
            name: yup.string().min(3, 'Company name must be at least 3 characters').max(50, 'Company name must be at most 50 characters').required('Company name is required'),
            phone: yup.string().required('Phone number is required'),
            industryId: yup.string().required('Industry is required'),
            size: yup.string().required('Employee count is required'),
            country: yup.string().required('Country is required'),
            website: onboardingCompanyWebsiteField(),
            logo: yup.string().required('Company logo is required'),
        }),
    }),
    step3: yup.object().shape({
        addons: yup.array().min(1, 'Please select at least one module'),
    }),
    // Full validation for final submit
    onboarding: yup.object().shape({
        userData: yup.object().shape({
            firstName: yup.string().min(3, 'First name must be at least 3 characters').max(50, 'First name must be at most 50 characters').required('First name is required'),
            lastName: yup.string().min(3, 'Last name must be at least 3 characters').max(50, 'Last name must be at most 50 characters').required('Last name is required'),
            email: yup.string().email('Invalid email').required('Email is required'),
            position: yup.string().required('Job title is required'),
        }),
        companyData: yup.object().shape({
            name: yup.string().min(3, 'Company name must be at least 3 characters').max(50, 'Company name must be at most 50 characters').required('Company name is required'),
            phone: yup.string().required('Phone number is required'),
            industryId: yup.string().required('Industry is required'),
            size: yup.string().required('Employee count is required'),
            country: yup.string().required('Country is required'),
            website: onboardingCompanyWebsiteField(),
            logo: yup.string().required('Company logo is required'),
        }),
        addons: yup.array().min(1, 'Please select at least one module'),
    }),
};

