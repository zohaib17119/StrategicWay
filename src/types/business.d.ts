
import { Pagination, IApiPayload } from 'src/types/api'
import { ILocation } from './global'

export interface IBusiness {
    invitedAdminUser: {
        email: string;
        firstName: string;
        lastName: string;
    };
    location: ILocation;
    name: string;
    notes: string;
    industryId: string;
    info: {
        merge: {
            type: string;
            integration: string;
            accountToken: string;
        }[]
        HRIS: string;
        PMS: string;
        background: string;
        challenges: string;
        dataPrivacyRequirement: string;
        desiredModules: string[];
        employeeFocusPriority: string;
        focus: string[];
        leadershipRoles: string[];
        neededCofiguration: string;
        neededIntegrations: string;
        onboardingETA: string;
        otherComplianceNeeded: string;
        securityComplainceStandard: string[];
    };
    name: string;
    primaryContact: {
        email: string;
        name: string;
        phone: string;
    };
    domain: string;
    size: string;
    logo?: string;
    status : string
    phone: {
        id: string,
        orgId: string,
        provider: string,
        number: string,
    }
    assistantId: string
}

export interface IBusinessAPI extends IBusiness {
    _id: string,
    createdAt: Date
    updatedAt: Date
}

export interface IBusinessForm extends Omit<IBusiness, ['id', 'createdAt', 'updatedAt']> { }

export type IBusinessKeys = keyof IBusinessForm;

export interface IPayload {
    pagination: Pagination;
    entities: IBusinessAPI[];
}

interface IGetAll extends IApiPayload<IPayload> { }