import { cfyRecommendationsAPI } from "./cfyAPI";
import type { IExample } from "src/types/example";

/** ---------- Types ---------- */
export type Category = IExample[];
export type RecItem = IExample;

export type GetRecommendationsArgs = {
  isAdmin: boolean;
  facing?: string;               // admin only (normalized to UPPERCASE)
  page?: number | string;
  limit?: number | string;
  searchText?: string;
  goalId?: string;
  module?: string;               // e.g. CSV string (already encoded by caller)
};

type AdminParams = Omit<GetRecommendationsArgs, "isAdmin"> & { facing: string };
type UserParams = Omit<GetRecommendationsArgs, "isAdmin" | "facing">;

type RecPage = {
  recommendations: RecItem[];
  page: number;
  hasMore: boolean;
  total?: number;
};

/** ---------- Utils ---------- */
const clean = <T extends Record<string, any>>(obj: T): T =>
  Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== "")
  ) as T;

const stableKey = (endpointName: string, entries: Array<[string, string | number | undefined]>) => {
  const sorted = entries
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([k, v]) => `${k}=${String(v)}`)
    .join("&");
  return `${endpointName}|${sorted}`;
};

/** ---------- Service ---------- */
export const RecommendationsService = cfyRecommendationsAPI.injectEndpoints({
  endpoints: (builder) => ({
    /** ADMIN: GET /admin/recommendation */
    getAllAdminRecommendations: builder.query<Category, AdminParams | undefined>({
      serializeQueryArgs: ({ endpointName, queryArgs }) => {
        const p = (queryArgs ?? ({ facing: "EMPLOYEE" } as AdminParams)) as AdminParams;
        const facing = (p.facing ?? "EMPLOYEE").toUpperCase();
        const page = p.page != null ? String(p.page) : undefined;
        const limit = p.limit != null ? String(p.limit) : undefined;
        return stableKey(endpointName, [
          ["facing", facing],
          ["page", page],
          ["limit", limit],
          ["searchText", p.searchText],
          ["goalId", p.goalId],
          ["module", p.module],
        ]);
      },
      query: (params) => ({
        url: "/v1/admin/recommendation",
        method: "GET",
        params: params ?? { facing: "EMPLOYEE" },
      }),
      transformResponse: (r: { data?: Category } | any) => (r?.data as Category) ?? [],
      providesTags: ["Recommendations"],
      keepUnusedDataFor: 300,
    }),

    /** USER: GET /user/recommendation */
    getAllUserRecommendations: builder.query<Category, UserParams | undefined>({
      serializeQueryArgs: ({ endpointName, queryArgs }) => {
        const p = (queryArgs ?? ({} as UserParams)) as UserParams;
        const page = p.page != null ? String(p.page) : undefined;
        const limit = p.limit != null ? String(p.limit) : undefined;
        return stableKey(endpointName, [
          ["page", page],
          ["limit", limit],
          ["searchText", p.searchText],
          ["goalId", p.goalId],
          ["module", p.module],
        ]);
      },
      query: (params) => ({
        url: "/v1/user/recommendation",
        method: "GET",
        params: params ?? {},
      }),
      transformResponse: (r: { data?: Category } | any) => (r?.data as Category) ?? [],
      providesTags: ["Recommendations"],
      keepUnusedDataFor: 300,
    }),

    /**
     * INFINITE: page-by-page fetch + merge
     * - cache key ignores `page` (filters-only) so merged list ek hi entry me rahe
     * - admin => facing + rest | user => rest only
     * - uses queryFn (no transformResponse here!)
     */
    getRecommendationsInfinite: builder.query<RecPage, GetRecommendationsArgs>({
      serializeQueryArgs: ({ endpointName, queryArgs }) => {
        const qa = (queryArgs ?? ({} as GetRecommendationsArgs)) as GetRecommendationsArgs;
        const facing = (qa.facing ?? "EMPLOYEE").toUpperCase();
        return stableKey(endpointName, [
          ["isAdmin", qa.isAdmin ? 1 : 0],
          ["facing", qa.isAdmin ? facing : undefined],
          ["limit", qa.limit != null ? String(qa.limit) : undefined],
          ["searchText", qa.searchText],
          ["goalId", qa.goalId],
          ["module", qa.module],
          ["page", qa.page],
        ]);
      },

      // 👇 NO transformResponse here; we normalize inside queryFn and return RecPage
      merge: (currentCache, newData) => {
        if (!currentCache?.recommendations?.length || newData.page === 1) {
          currentCache.recommendations = [...newData.recommendations];
        } else {
          currentCache.recommendations = [ ...newData.recommendations];
        }
        currentCache.page = newData.page;
        currentCache.hasMore = newData.hasMore;
        currentCache.total = newData.total;
      },

      forceRefetch: ({ currentArg, previousArg }) => {
        if (!previousArg) return true;
        if (currentArg?.page !== previousArg?.page) return true;

        const curFacing = (currentArg?.facing ?? "EMPLOYEE").toUpperCase();
        const prevFacing = (previousArg?.facing ?? "EMPLOYEE").toUpperCase();

        return (
          currentArg?.isAdmin !== previousArg?.isAdmin ||
          curFacing !== prevFacing ||
          currentArg?.limit !== previousArg?.limit ||
          currentArg?.searchText !== previousArg?.searchText ||
          currentArg?.goalId !== previousArg?.goalId ||
          currentArg?.module !== previousArg?.module ||
          currentArg?.page !== previousArg?.page 

        );
      },

      async queryFn(arg, _api, _extra, baseQuery) {
        const qa = (arg ?? ({} as GetRecommendationsArgs)) as GetRecommendationsArgs;

        const isAdmin = !!qa.isAdmin;
        const facing = (qa.facing ?? "EMPLOYEE").toUpperCase();
        const pageNum = Number(qa.page ?? 1);
        const limitNum = Number(qa.limit ?? 20);

        const page = String(pageNum);
        const limit = String(limitNum);

        const adminParams = clean({
          facing,
          page,
          limit,
          searchText: qa.searchText,
          goalId: qa.goalId,
          module: qa.module,
        });

        const userParams = clean({
          page,
          limit,
          searchText: qa.searchText,
          goalId: qa.goalId,
          module: qa.module,
        });

        const url = isAdmin ? "/v1/admin/recommendation" : "/v1/user/recommendation";
        const params = isAdmin ? adminParams : userParams;

        const res: any = await (baseQuery as any)({
          url,
          method: "GET",
          params,
        });

        if (res?.error) return { error: res.error as any };

        // normalize response -> RecPage
        const payload = res?.data ?? res;
        const records: RecItem[] =
          payload?.data?.records ?? payload?.data ?? payload?.records ?? [];
        const total = payload?.data?.total ?? payload?.total;

        const hasMore = records.length >= limitNum;

        const pageData: RecPage = {
          recommendations: records,
          page: pageNum,
          hasMore,
          total,
        };

        return { data: pageData };
      },

      providesTags: ["Recommendations"],
      keepUnusedDataFor: 300,
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetAllAdminRecommendationsQuery,
  useLazyGetAllAdminRecommendationsQuery,
  useGetAllUserRecommendationsQuery,
  useLazyGetAllUserRecommendationsQuery,
  useGetRecommendationsInfiniteQuery,
} = RecommendationsService;
