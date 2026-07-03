/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";
import { AxiosResponse } from 'axios'

// Apollo Documentation: https://apolloio.github.io/apollo-api-docs/?python#introduction

const apolloInstance = axios.create({
  baseURL: `https://api.apollo.io/v1`,
  headers: {
    'Cache-Control': 'no-cache',
    'Content-Type': 'application/json',
  }
});
// Add a request interceptor
apolloInstance.interceptors.request.use(function (config: any) {
  return {
    ...config,
    headers: {
      'X-Api-Key': import.meta.env.VITE_APP_APOLLO_KEY
    },
  };
});

const Services = {
  GetAllOrganizations(domains: any): Promise<AxiosResponse> {
    return apolloInstance.post(`/organizations/bulk_enrich`, domains);
  },
  GetOrganizationsEmployees(domain: any): Promise<AxiosResponse> {
    return apolloInstance.post(`/people/bulk_match`, domain);
  },
  searchPeople(body: any): Promise<AxiosResponse> {
    return apolloInstance.post(`/mixed_people/search`, body);
  },
  searchOrganizations(body: any): Promise<AxiosResponse> {
    return apolloInstance.get(`/mixed_companies/search`, body);
  },
  organizationEnrich(domain: string): Promise<AxiosResponse> {
    return apolloInstance.get(`/organizations/enrich?domain=${domain}`);
  },
  peopleEnrich(body: any): Promise<AxiosResponse> {
    return apolloInstance.get(`/people/match`, body);
  },
  bulkOrganizationEnrich(domains: any): Promise<AxiosResponse> {
    return apolloInstance.post(`/organizations/bulk_enrich`, domains);
  }
};

export default Services;
