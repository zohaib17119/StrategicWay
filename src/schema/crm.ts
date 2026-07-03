import { PhoneNumberRegex } from 'src/regex/user';
import * as yup from 'yup'

//regex for alphabets and space only and space not allowed in start or end
const rgex1 = /^[a-zA-Z]+( [a-zA-Z]+)*$/

// space is not allowed in start or end
const regex2 = /^[^\s].*[^\s]$/

export default {
    add: yup.object().shape({
        name: yup.string()
            .required('Name is a required field')
            .min(3, 'Name must be at least 3 characters')
            .max(50, 'Name should be a maximum of 50 characters')
            .matches(regex2, 'Empty space is not allowed at start or end')
            .matches(rgex1, 'Name can only contain alphabets'),
        email: yup.string().email().required(),
        phoneNumber: yup.string()
            .transform((value) => (value === null ? '' : value))
            .required('Phone Number is required')
            .matches(PhoneNumberRegex, 'Phone number must be valid')
            .max(20, 'Phone number can be maximum of 20 numbers'),
        linkedinUrl: yup.string()
            .transform((value) => {
                if (!value) return value;
                let v = value.trim();
                if (v.startsWith('http')) return v;
                v = v.replace(/^in\//, '');
                if (v.includes('linkedin.com')) return `https://${v}`;
                return `https://www.linkedin.com/in/${v}`;
            })
            .matches(
                /^https:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9-_%]+\/?$/,
                'Enter a valid LinkedIn profile'
            )
            .optional(),
    }),


    crmMeetAdd: yup.object().shape({
        subject: yup.string()
            .required('Title is required')
            .min(3, 'Title must be at least 3 characters')
            .max(500, 'Title must be maximun of 500 characters'),
        from: yup.date().min(new Date, 'Start date cannot be old date'),
        to: yup.date().min(yup.ref('from'), 'End date must be greater than start date'),
    }),

    crmListForm: yup.object().shape({
        title: yup.string()
            .required('Name is required')
            .min(3, 'Name must be at least 3 characters')
            .max(500, 'Name must be maximun of 500 characters'),
    }),


    crmDealForm: yup.object().shape({
        name: yup.string()
            .required('Name is required')
            .min(3, 'Name must be at least 3 characters')
            .max(500, 'Name must be maximun of 500 characters'),
        description: yup.string()
            .required('Description is required')
            .min(3, 'Description must be at least 3 characters')
            .max(500, 'Description must be maximun of 500 characters'),
        value: yup.number().typeError('Value is required').max(10000000000000, 'Enter a valid value').min(1, 'Deal value should be grater than 1 ')
            .required('Value is required'),
        closeDate: yup.date().typeError('Invalid date')
            .required('Close Date is required'),
        winProbablity: yup.number().required('Win Probablity is required').nullable()
            .transform((originalValue) => {
                return isNaN(originalValue) || originalValue === '' ? null : originalValue;
            })
            .integer('Win Probablity cannot be in decimal format')
            .min(1, 'Win Probablity must be at least 1')
            .max(100, 'Win Probablity should be a maximum of 100'),

    }),


    kbForm: yup.object().shape({
        name: yup.string()
            .required('Name is required')
            .min(3, 'Name must be at least 3 characters')
            .max(500, 'Name must be maximun of 500 characters'),
        description: yup.string()
            .required('Description is required')
            .min(3, 'Description must be at least 3 characters')
            .max(500, 'Description must be maximun of 500 characters'),
    })
}
