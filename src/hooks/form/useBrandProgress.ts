import { useGetBrandProgressQuery } from "src/Services/RTK/BusinessService";

/**
 * Custom hook to get brand progress data using RTK Query
 * @returns Object containing progress percentage, loading state, error, and full data
 */
export const useBrandProgress = () => {
  const { 
    data: brandProgressResponse, 
    isLoading, 
    error,
    refetch,
    isFetching
  } = useGetBrandProgressQuery();

  const brandProgressData = brandProgressResponse?.data;
  const progressPercentage = brandProgressData?.totals?.progressPercentage || 0;

  return {
    // Main data
    brandProgressData,
    progressPercentage,
    
    // Status flags
    isLoading,
    isFetching,
    error,
    
    // Functions
    refetch,
    
    // Convenience data
    steps: brandProgressData?.steps,
    totals: brandProgressData?.totals,
    weights: brandProgressData?.weights,
    counts: brandProgressData?.counts,
    stepProgress: brandProgressData?.stepProgress,
    status: brandProgressData?.status,
  };
};