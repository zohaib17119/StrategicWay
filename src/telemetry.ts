import { ApplicationInsights } from "@microsoft/applicationinsights-web";
import { ReactPlugin } from "@microsoft/applicationinsights-react-js";

export const reactPlugin = new ReactPlugin();
export const appInsights = new ApplicationInsights({
  config: {
    connectionString:
      "InstrumentationKey=db741ff3-57cf-4bf6-8d8b-67810b8aa41c;IngestionEndpoint=https://eastus-8.in.applicationinsights.azure.com/;LiveEndpoint=https://eastus.livediagnostics.monitor.azure.com/;ApplicationId=018160df-13b5-48da-a9b0-8a2d7ccdb8e5",
    enableAutoRouteTracking: true,
    autoTrackPageVisitTime: true,
    disableFetchTracking: false, // track fetch timings
    distributedTracingMode: 2, // AI_AND_W3C
    samplingPercentage: Number(50),
  },
});

appInsights.loadAppInsights();

// helper
export function logUiEvent(name: string, props?: Record<string, any>) {
  appInsights.trackEvent({ name }, props);
}

export function logUiError(error: Error, props?: Record<string, any>) {
  appInsights.trackException({ exception: error, severityLevel: 3 }, props);
}
