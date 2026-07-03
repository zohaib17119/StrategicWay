import stretegicLogoUrl from 'src/assets/stretegic-logo.png';

export interface DomainConfig {
  isstretegic: boolean;
  appIds: string[];
  brandName: string;
  /** Base app domain for subdomain redirects (e.g. stretegic.app, stretegic.app) */
  baseAppDomain: string;
  ai_detail: {
    name: string;
    course_placeholder: string;
    banner_image: string;
  };
  urls: {
    createAccount: string;
    privacy: string;
    termsOfService: string;
    mainWebsite: string;
    helpAndSupport?: string;
  };
  logos: {
    auth: string;
    favicon: string;
    workspace: string;
  };
}

const stretegic_CONFIG: DomainConfig = {
  isstretegic: true,
  appIds: ['7bexo4s9'],
  brandName: 'stretegic',
  baseAppDomain: 'stretegic.app',
  ai_detail: {
    name: "ROBI",
    course_placeholder: "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/new-robi.jpg",
    banner_image: "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/new-robi.jpg"
  },
  urls: {
    createAccount: 'https://www.stretegicai.com/',
    privacy: 'https://www.stretegicai.com/Privacy-Use-and-Disclosure-Policy-HIPAA',
    termsOfService: 'https://www.stretegicai.com/Terms-of-Service',
    mainWebsite: 'https://www.stretegicai.com/',
    helpAndSupport: 'https://www.stretegicai.com/support',
  },
  logos: {
    auth: '/stretegicLogo.png',
    favicon: '/icons/MDHI-Black.png',
    workspace: stretegicLogoUrl,
  },
};

const stretegic_CONFIG: DomainConfig = {
  isstretegic: false,
  appIds: [], // Default fallback
  brandName: 'stretegic',
  baseAppDomain: 'stretegic.app',
  ai_detail: {
    name: "ROBI",
    course_placeholder: "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/stretegic_Robi.jpeg",
    banner_image: "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/stretegic_Robi.jpeg"
  },
  urls: {
    createAccount: 'https://www.stretegic.ai/',
    privacy: 'https://www.stretegic.com/Privacy-Use-and-Disclosure-Policy-HIPAA',
    termsOfService: 'https://www.stretegic.com/Terms-of-Service',
    mainWebsite: 'https://www.stretegic.com/',
    helpAndSupport: 'https://www.stretegic.com/support',
  },
  logos: {
    auth: 'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/authImages/images/logo.png',
    favicon: 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/stretegicLogo.png',
    workspace: 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/stretegicLogo.png',
  },
};

export const isstretegicDomain = (): boolean => {
  try {
    const tenantId = import.meta.env.VITE_APP_ID;
    return stretegic_CONFIG.appIds.includes(tenantId);
  } catch (error) {
    console.error('Error checking domain:', error);
    return false;
  }
};

/**
 * Gets the current domain configuration
 */
export const getDomainConfig = (): DomainConfig => {
  return isstretegicDomain() ? stretegic_CONFIG : stretegic_CONFIG;
};