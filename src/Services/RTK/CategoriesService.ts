// CategoriesService.ts
import { uniqBy } from "lodash";
import { cfyCategoriesAPI } from "./cfyAPI";
import type { IExample } from "src/types/example";

export type Category = IExample[];
export type CategoryQuery = { facing?: string };

export type GetCategoriesArgs = {
  isAdmin: boolean;
  facing?: string;
};

export const CategoriesService = cfyCategoriesAPI.injectEndpoints({
  endpoints: (builder) => ({
    getAllCategories: builder.query<Category, CategoryQuery | void>({
      query: (params) => ({
        url: "/v1/categories",
        method: "GET",
        params: params ?? { facing: "EMPLOYEE" },
      }),
      transformResponse: (response: any) => response?.data ?? [],
      providesTags: ["Categories"],
    }),

    getAllUserCategories: builder.query<Category, void>({
      query: () => ({ url: "/v1/categories/user", method: "GET" }),
      transformResponse: (response: any) => response?.data ?? [],
      providesTags: ["Categories"],
    }),

    // Composed
    getCategories: builder.query<Category, GetCategoriesArgs>({
      async queryFn(arg, api) {
        const { isAdmin } = arg ?? {};
        const facing = (arg?.facing ?? "EMPLOYEE").toUpperCase(); // 🔒 normalize
        // refetch() sets forceRefetch on the thunk → api.forced is true; must not short-circuit on stale getAllCategories cache
        const forced = Boolean((api as { forced?: boolean }).forced);

        const state: any = api.getState?.();

        // 1) cache-first via selectors (skip when refetching so a real HTTP request runs)
        const adminSel = CategoriesService.endpoints.getAllCategories.select({ facing })(state);
        const userSel  = CategoriesService.endpoints.getAllUserCategories.select()(state);
        const cached   = (isAdmin ? adminSel?.data : userSel?.data) as Category | undefined;
        if (!forced && cached?.length) return { data: cached };

        // 2) cache miss or forced refetch -> use endpoint.initiate (NOT baseQuery) so dedupe works
        try {
          if (isAdmin) {
            const promise = api.dispatch(
              CategoriesService.endpoints.getAllCategories.initiate(
                { facing },
                { forceRefetch: forced, subscribe: false } // forced: true after Save → refetch categories from API
              )
            );
            const result = await promise.unwrap(); // Category
            promise.unsubscribe?.(); // clean up since we didn't subscribe
            const uniqueresult = uniqBy([...result], "_id")
            const uniqueresultdata = uniqueresult?.map((item)=>{
              return{
                ...item,
                subCategories : uniqBy([...item?.subCategories], "_id")
              }
            })
            return { data: uniqueresultdata ?? [] };
          } else {
            const promise = api.dispatch(
              CategoriesService.endpoints.getAllUserCategories.initiate(
                undefined,
                { forceRefetch: forced, subscribe: false }
              )
            );
            const result = await promise.unwrap(); // Category
            promise.unsubscribe?.();
            return { data: result ?? [] };
          }
        } catch (error) {
          return { error: error as any };
        }
      },
      providesTags: ["Categories"],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetAllCategoriesQuery,
  useLazyGetAllCategoriesQuery,
  useGetAllUserCategoriesQuery,
  useLazyGetAllUserCategoriesQuery,
  useGetCategoriesQuery,
} = CategoriesService;
