import instance from "src/Services/http.service";
import { ServerlessPresentation, ServerlessRecommendations } from "src/Services/httpServerless.service";

const postPresentation = async (
    url: string,
    params?: Record<string, string>
) => {
    try {
        const response = await instance.request({
            method: "post",
            maxBodyLength: 200000,
            url,
            params
        });
        return response.data;
    } catch (e) {
        console.log(e);
        return null;
    }
};

const postServerlessPresentation = async (path: string, body: Record<string, unknown> = {}) => {
    try {
        const response = await ServerlessPresentation.post(path, body);
        return response.data;
    } catch (e) {
        console.log(e);
        return null;
    }
};

export const makingPresentation = async (
    presentationName: 'go-to-market-strategy' | 'financial-performance-roi-analysis' = 'go-to-market-strategy',
    presentationType: 'update' | 'presentation' = 'update',
    topic: string
) => {
    return postPresentation("/presentation-disruption/make-presentation", {
        presentationName,
        type: presentationType,
        topic
    });
};

export const gotomarketStrategyPresentation = async (
    topic: string
) => {
    return postServerlessPresentation("/presentation/go-to-market-strategy", { companyName: topic });
};

export const operationsStrategyPresentation = async (topic: string) => {
    return postServerlessPresentation("/presentation/operation-strategy", { companyName: topic });
};

export const scoutingBriefPresentation = async (topic: string) => {
    return postPresentation("/presentation-disruption/sports-brief/presentation", {
        playerName: topic
    });
};

export const studentEngagementAndRetentionPresentation = async (topic: string) => {
    return postServerlessPresentation("/presentation/student-engagement", { companyName: topic });
};

export const feasibilityStudyPresentation = async (topic: string) => {
    return postServerlessPresentation("/presentation/feasibility-study", { topic });
};

export const financialPerformancePresentation = async (topic: string) => {
    return postServerlessPresentation("/presentation/financial-performance", { companyName: topic });
};

export const studentFutureReadinessPresentation = async (topic: string) => {
    return postServerlessPresentation("/presentation/student-future-readiness", { companyName: topic });
};

export const financialPulseCheckPresentation = async (topic: string) => {
    try {
        const response = await ServerlessPresentation.post("/presentation/financial-pulse", {
            topic
        });
        return response.data;
    } catch (e) {
        console.log(e);
        return null;
    }
};

export const makingPresentationForMeetingPrep = async (topic: string) => {
    return postServerlessPresentation("/presentation/meeting-prep-brief", { companyName: topic });
};

export const makingPresentationForSocialMediaStrategy = async (topic: string) => {
    return postServerlessPresentation("/presentation/social-media-strategy", { companyName: topic });
};

export const salesAndMarketingPresentation = async (topic: string) => {
    return postPresentation("/presentation-disruption/sales-and-marketing/presentation", {
        companyName: topic
    });
};

export const stretegicDemoPresentation = async () => {
    return postPresentation("/presentation-disruption/stretegic-demo/presentation");
};

export const strategicBusinessPlanPresentation = async (topic: string) => {
    return postServerlessPresentation("/presentation/strategic-business-plan", { companyName: topic });
};

export const marketAnalysisPresentation = async (topic: string) => {
    return postServerlessPresentation("/presentation/market-analysis", { companyName: topic });
};

export const graduationStatusPresentation = async (topic: string) => {
    return postServerlessPresentation("/presentation/graduation-status", { companyName: topic });
};

export const marketEntryAnalysisPresentation = async (topic: string) => {
    return postServerlessPresentation("/presentation/market-entry-analysis", { companyName: topic });
};

export const businessCasePresentation = async (topic: string) => {
    return postServerlessPresentation("/presentation/business-case", { companyName: topic });
};

export const peopleOrganizationStrategyPresentation = async (topic: string) => {
    return postServerlessPresentation("/presentation/people-organization-strategy", { companyName: topic });
};

export const aiBrandAuditPresentation = async (topic: string) => {
    return postServerlessPresentation("/presentation/ai-brand-audit", { companyName: topic });
};

export const getPresentationRecommendations = async (presentationId: string) => {
    try {
        const response = await ServerlessRecommendations.get(`/recommendation/presentation/${presentationId}`);
        return response.data;
    } catch (e) {
        console.log('Error fetching presentation recommendations:', e);
        return null;
    }
};