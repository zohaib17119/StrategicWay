import { AxiosResponse } from "axios";
import { ServerlessSharedPerformanceReview } from "./httpServerless.service";

export interface CreatePerformanceReviewBody {
  templateIdentifier: string;
  reviewPeriodFrom: string;
  reviewPeriodTo: string;
  selfAssessmentDueDate: string;
  userId: string;
}

const base = "/performance-review";

const PerformanceReviewServices = {
  create(body: CreatePerformanceReviewBody): Promise<AxiosResponse> {
    return ServerlessSharedPerformanceReview.post(base, body);
  },

  update(performanceReviewId: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedPerformanceReview.put(`${base}/${performanceReviewId}`, body);
  },

  getByUserId(userId: string, status: string = "ACTIVE"): Promise<AxiosResponse> {
    return ServerlessSharedPerformanceReview.get(
      `${base}/user/${userId}?status=${encodeURIComponent(status)}`
    );
  },

  getById(performanceReviewId: string): Promise<AxiosResponse> {
    return ServerlessSharedPerformanceReview.get(`${base}/${performanceReviewId}`);
  },

  getPastPerformanceReviewsByUserId(
    userId: string,
    params?: { status?: string }
  ): Promise<AxiosResponse> {
    const query = new URLSearchParams();
    if (params?.status) query.set("status", String(params.status));
    const qs = query.toString();
    return ServerlessSharedPerformanceReview.get(`${base}/user/completed/${userId}${qs ? `?${qs}` : ""}`);
  },

  getUserDashboardPending(): Promise<AxiosResponse> {
    return ServerlessSharedPerformanceReview.get(`${base}/user/pending`);
  },

  getAdminDashboardCompletedSelfAssessments(): Promise<AxiosResponse> {
    return ServerlessSharedPerformanceReview.get(`${base}/admin/completed-self-assessments`);
  },

  getAdminPendingReviews(params?: { page?: number; limit?: number; status?: string }): Promise<AxiosResponse> {
    const query = new URLSearchParams();
    if (params?.page) query.set("page", String(params.page));
    if (params?.limit) query.set("limit", String(params.limit));
    if (params?.status) query.set("status", String(params.status));
    const qs = query.toString();
    return ServerlessSharedPerformanceReview.get(`${base}${qs ? `?${qs}` : ""}`);
  },
};

export default PerformanceReviewServices;
