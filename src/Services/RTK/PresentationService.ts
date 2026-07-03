// src/Services/RTK/PresentationService.ts
import { cfyAPI } from "./cfyAPI";
import { ServerlessPresentation } from "src/Services/httpServerless.service";

/* =========================
   Types
   ========================= */
export type Presentation = {
  _id: string;
  presentationTitle?: string;
  presentationDescription?: string;
  thumbnailData?: { thumbnail?: string } | any;
  collection_name?: string;
  knowledgeBasePrompt?: string;
  // ...extend with your real fields
};

export type PresentationQuery = {
  page?: number | string;
  limit?: number | string;
  searchText?: string;
  sort?: string;
};

type PresentationPage = {
  presentations: Presentation[];
  page: number;
  hasMore: boolean;
  total?: number;
};

export type PresentationStatus =
  | "PENDING"
  | "QUEUED"
  | "COLLECTING_DATA"
  | "GENERATING_SLIDES"
  | "VALIDATING_CONTENT"
  | "PREPARING_MEDIA"
  | "ADDING_AUDIO"
  | "FINALIZING"
  | "COMPLETE"
  | "FAILED"
  | string;

export type PresentationVideoSlide = {
  _id: string;
  slideIndex: number;
  id?: string;
  videoObj?: {
    audioUrl?: string;
    videoUrl?: string;
  };
  // ...extend as needed
};

export type PresentationStatusResponse = {
  status: PresentationStatus;
  progressPercent?: number;
  slidesProgress?: {
    total?: number;
    completed?: number;
    phase?: string;
  };
  errorStatus?: string;
  lastError?: any;
  errorMessage?: string;
};

/* =========================
   Helpers
   ========================= */
const clean = <T extends Record<string, any>>(obj: T): T =>
  Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== "")
  ) as T;

const stableKey = (
  endpointName: string,
  entries: Array<[string, string | number | undefined]>
) => {
  const sorted = entries
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([k, v]) => `${k}=${String(v)}`)
    .join("&");
  return `${endpointName}|${sorted}`;
};

/* =========================
   Service
   ========================= */
export const PresentationService = cfyAPI.injectEndpoints({
  endpoints: (builder) => ({
    /* ---- Presentations list (infinite/paged) ---- */
    getPresentationsInfinite: builder.query<PresentationPage, PresentationQuery>({
      serializeQueryArgs: ({ endpointName, queryArgs }) => {
        const qa = queryArgs ?? ({} as PresentationQuery);
        return stableKey(endpointName, [
          ["searchText", qa.searchText],
          ["sort", qa.sort],
          ["page", qa.page ?? 1],
          ["limit", qa.limit ?? 24],
        ]);
      },

      merge: (currentCache, newData) => {
        if (!currentCache?.presentations?.length || newData.page === 1) {
          currentCache.presentations = [...newData.presentations];
        } else {
          currentCache.presentations = [
            ...currentCache.presentations,
            ...newData.presentations,
          ];
        }
        currentCache.page = newData.page;
        currentCache.hasMore = newData.hasMore;
        currentCache.total = newData.total;
      },

      forceRefetch: ({ currentArg, previousArg }) => {
        if (!previousArg) return true;
        if (JSON.stringify(currentArg) !== JSON.stringify(previousArg)) {
          if (
            JSON.stringify(currentArg?.searchText) !== JSON.stringify(previousArg?.searchText) ||
            JSON.stringify(currentArg?.sort) !== JSON.stringify(previousArg?.sort) ||
            JSON.stringify(currentArg?.limit) !== JSON.stringify(previousArg?.limit) ||
            Number(currentArg?.page ?? 1) > Number(previousArg?.page ?? 1)
          ) return true;
        }
      },

      async queryFn(arg, _api, _extra, _baseQuery) {
        const qa = arg ?? ({} as PresentationQuery);
        const pageNum = Number(qa.page ?? 1);
        const limitNum = Number(qa.limit ?? 24);

        try {
          const response = await ServerlessPresentation.get('/presentation', {
            params: clean({
              page: pageNum,
              limit: limitNum,
              search: qa.searchText || undefined,
              sort: qa.sort || undefined,
            }),
          });

          const payload = response.data;
          const presentationsData: Presentation[] = payload?.data?.presentations ?? payload?.data ?? [];
          const total = payload?.data?.total ?? presentationsData.length;
          const hasMore = presentationsData.length >= limitNum;

          return {
            data: {
              presentations: presentationsData,
              page: pageNum,
              hasMore,
              total,
            } as PresentationPage,
          };
        } catch (error: any) {
          return { error: error?.response?.data ?? { message: error?.message ?? 'Unknown error' } };
        }
      },

      providesTags: ["Presentations"],
    }),


  }),
});

export const {
  useGetPresentationsInfiniteQuery,
} = PresentationService;