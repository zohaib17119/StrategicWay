import { getDomainConfig, DomainConfig } from 'src/config/domain.config';

// Calculate the config exactly once when the module loads since it never changes
export const domainConfig: DomainConfig = getDomainConfig();

export const useDomainConfig = (): DomainConfig => {
  return domainConfig;
};